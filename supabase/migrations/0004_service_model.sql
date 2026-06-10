-- ============================================================================
-- Done-for-you service model.
--
-- Adds the client-intake → AI-drafted plan → team-execution → client-tracker
-- workflow on top of the existing schema:
--   client_intakes · plan_steps · notifications · admin_invites
-- Plus role defaults, a legacy-role migration, and an is_admin() RLS helper.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type intake_status as enum ('new', 'drafting', 'in_progress', 'delivered');
create type plan_step_status as enum ('pending', 'in_progress', 'done');

-- ---------------------------------------------------------------------------
-- Role defaults + legacy migration
--   New signups are clients by default. The original sole 'founder' account
--   (the operator) becomes an admin.
-- ---------------------------------------------------------------------------
alter table profiles alter column role set default 'client';
update profiles set role = 'admin' where role = 'founder';

-- ---------------------------------------------------------------------------
-- is_admin() — SECURITY DEFINER avoids RLS recursion on profiles.
-- Reused by every admin policy below.
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------------
-- client_intakes — one per client (the request that kicks off the service)
-- ---------------------------------------------------------------------------
create table client_intakes (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references profiles(id) on delete cascade,
  product_name text not null,
  website text,
  description text,
  goals text,
  budget text,
  status intake_status not null default 'new',
  assigned_admin_id uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (client_id)
);
create index on client_intakes (status);
create index on client_intakes (assigned_admin_id);
create trigger trg_client_intakes_updated before update on client_intakes
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- plan_steps — the ordered steps the client tracker reads
-- ---------------------------------------------------------------------------
create table plan_steps (
  id uuid primary key default gen_random_uuid(),
  intake_id uuid not null references client_intakes(id) on delete cascade,
  position int not null default 0,
  title text not null,
  description text,
  status plan_step_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on plan_steps (intake_id);
create index on plan_steps (intake_id, position);
create trigger trg_plan_steps_updated before update on plan_steps
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- notifications — admin in-app inbox alerts
-- ---------------------------------------------------------------------------
create table notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references profiles(id) on delete cascade,
  type text not null,
  payload jsonb not null default '{}'::jsonb,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index on notifications (recipient_id, read_at);

-- ---------------------------------------------------------------------------
-- admin_invites — invite teammates to become admins
-- ---------------------------------------------------------------------------
create table admin_invites (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  token text not null unique default encode(gen_random_bytes(16), 'hex'),
  invited_by uuid references profiles(id) on delete set null,
  accepted_at timestamptz,
  expires_at timestamptz not null default now() + interval '7 days',
  created_at timestamptz not null default now()
);
create index on admin_invites (token);
create index on admin_invites (email);

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table client_intakes enable row level security;
alter table plan_steps     enable row level security;
alter table notifications  enable row level security;
alter table admin_invites  enable row level security;

-- client_intakes: client reads/creates own; admins manage all. No client edits.
create policy "intakes: client read own" on client_intakes
  for select using (auth.uid() = client_id);
create policy "intakes: client create own" on client_intakes
  for insert with check (auth.uid() = client_id);
create policy "intakes: admin all" on client_intakes
  for all using (public.is_admin()) with check (public.is_admin());

-- plan_steps: client read-only on their own intake's steps; admins manage all.
create policy "steps: client read own" on plan_steps
  for select using (
    exists (
      select 1 from client_intakes i
      where i.id = plan_steps.intake_id and i.client_id = auth.uid()
    )
  );
create policy "steps: admin all" on plan_steps
  for all using (public.is_admin()) with check (public.is_admin());

-- notifications: recipient reads + marks own read. Inserts happen via service-role.
create policy "notifications: recipient read" on notifications
  for select using (auth.uid() = recipient_id);
create policy "notifications: recipient update" on notifications
  for update using (auth.uid() = recipient_id);

-- admin_invites: only admins manage. Token lookup at accept-time uses service-role.
create policy "invites: admin all" on admin_invites
  for all using (public.is_admin()) with check (public.is_admin());
