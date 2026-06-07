-- ============================================================================
-- LaunchLift First Customer OS — initial schema
-- Entities from the product spec: Users, Products, ICPs, LeadSources,
-- Prospects, Campaigns, Messages, PipelineStages, Tasks, Referrals,
-- ActivityLogs. Postgres / Supabase with Row Level Security.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type app_plan as enum ('free', 'starter', 'pro');
create type app_role as enum ('founder', 'admin');

create type pricing_model as enum ('free', 'one_time', 'subscription', 'usage_based');

create type discovery_channel as enum (
  'linkedin', 'reddit', 'twitter', 'facebook', 'discord', 'slack', 'producthunt'
);

create type prospect_status as enum (
  'new', 'contacted', 'replied', 'interested', 'meeting_scheduled', 'customer', 'lost'
);

create type campaign_type as enum (
  'cold_email', 'linkedin_message', 'twitter_dm', 'reddit_message', 'community_intro'
);

create type message_kind as enum (
  'first', 'follow_up_1', 'follow_up_2', 'follow_up_3'
);

create type task_status as enum ('todo', 'in_progress', 'done');

create type referral_reward as enum ('free_month', 'credits', 'cash_commission');
create type referral_status as enum ('pending', 'active', 'rewarded', 'expired');

-- ---------------------------------------------------------------------------
-- Helper: updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- profiles — application user, 1:1 with auth.users
-- ---------------------------------------------------------------------------
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  plan app_plan not null default 'free',
  role app_role not null default 'founder',
  referral_code text unique default encode(gen_random_bytes(6), 'hex'),
  referred_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger trg_profiles_updated before update on profiles
  for each row execute function set_updated_at();

-- Auto-create a profile row when a new auth user signs up.
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ---------------------------------------------------------------------------
-- products — the user's product profile
-- ---------------------------------------------------------------------------
create table products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  website_url text,
  description text,
  industry text,
  pricing_model pricing_model,
  monthly_price numeric(10,2),
  target_market text,
  competitors text[],
  launch_date date,
  summary text,                 -- generated product summary
  acquisition_plan text,        -- generated customer acquisition plan
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on products (user_id);
create trigger trg_products_updated before update on products
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- icps — Ideal Customer Profiles
-- ---------------------------------------------------------------------------
create table icps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  product_id uuid references products(id) on delete cascade,
  persona text,
  industry text,
  job_titles text[],
  company_sizes text[],
  geographies text[],
  pain_points text[],
  desired_outcomes text[],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on icps (user_id);
create index on icps (product_id);
create trigger trg_icps_updated before update on icps
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- lead_sources — where customers gather (discovery output)
-- ---------------------------------------------------------------------------
create table lead_sources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  icp_id uuid references icps(id) on delete cascade,
  channel discovery_channel not null,
  label text not null,            -- e.g. community / group / title name
  url text,
  keywords text[],
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on lead_sources (user_id);
create trigger trg_lead_sources_updated before update on lead_sources
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- prospects — individual leads
-- ---------------------------------------------------------------------------
create table prospects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  company text,
  position text,
  email text,
  linkedin_url text,
  source text,
  status prospect_status not null default 'new',
  notes text,
  tags text[],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on prospects (user_id);
create index on prospects (status);
create trigger trg_prospects_updated before update on prospects
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- campaigns + messages — outreach generator output
-- ---------------------------------------------------------------------------
create table campaigns (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  name text not null,
  type campaign_type not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on campaigns (user_id);
create trigger trg_campaigns_updated before update on campaigns
  for each row execute function set_updated_at();

create table messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  campaign_id uuid not null references campaigns(id) on delete cascade,
  kind message_kind not null,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (campaign_id, kind)
);
create index on messages (campaign_id);
create trigger trg_messages_updated before update on messages
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- pipeline_stages — CRM columns (per user, ordered)
-- ---------------------------------------------------------------------------
create table pipeline_stages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  position int not null default 0,
  created_at timestamptz not null default now()
);
create index on pipeline_stages (user_id);

-- prospects reference a pipeline stage (nullable; status enum is the simple view)
alter table prospects
  add column pipeline_stage_id uuid references pipeline_stages(id) on delete set null;

-- ---------------------------------------------------------------------------
-- tasks — founder + internal team to-dos
-- ---------------------------------------------------------------------------
create table tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  title text not null,
  description text,
  status task_status not null default 'todo',
  due_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on tasks (user_id);
create trigger trg_tasks_updated before update on tasks
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- referrals
-- ---------------------------------------------------------------------------
create table referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references profiles(id) on delete cascade,
  referee_id uuid references profiles(id) on delete set null,
  referee_email text,
  status referral_status not null default 'pending',
  reward_type referral_reward,
  reward_amount numeric(10,2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on referrals (referrer_id);
create trigger trg_referrals_updated before update on referrals
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- activity_logs — dashboard activity feed
-- ---------------------------------------------------------------------------
create table activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  type text not null,
  payload jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now()
);
create index on activity_logs (user_id);
create index on activity_logs (occurred_at desc);

-- ============================================================================
-- Row Level Security — every table is scoped to the owning user.
-- ============================================================================
alter table profiles        enable row level security;
alter table products        enable row level security;
alter table icps            enable row level security;
alter table lead_sources    enable row level security;
alter table prospects       enable row level security;
alter table campaigns       enable row level security;
alter table messages        enable row level security;
alter table pipeline_stages enable row level security;
alter table tasks           enable row level security;
alter table referrals       enable row level security;
alter table activity_logs   enable row level security;

-- profiles: a user can see/update their own row.
create policy "own profile - select" on profiles for select using (auth.uid() = id);
create policy "own profile - update" on profiles for update using (auth.uid() = id);

-- Generic owner policy for user_id-scoped tables.
do $$
declare t text;
begin
  foreach t in array array[
    'products','icps','lead_sources','prospects','campaigns','messages',
    'pipeline_stages','tasks','activity_logs'
  ]
  loop
    execute format(
      'create policy %I on %I for all using (auth.uid() = user_id) with check (auth.uid() = user_id);',
      t || '_owner', t
    );
  end loop;
end $$;

-- referrals: referrer owns the row.
create policy referrals_owner on referrals
  for all using (auth.uid() = referrer_id) with check (auth.uid() = referrer_id);
