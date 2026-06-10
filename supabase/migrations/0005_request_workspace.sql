-- ============================================================================
-- Request workspace: the team works each client request step-by-step with an
-- AI agent scoped to that request.
--   plan_steps.notes  — the team's work/output per step (internal; client sees
--                       only the step status, never the notes)
--   agent_messages    — per-request AI chat history
-- ============================================================================

-- Per-step working notes / deliverable text (admin-only via existing RLS).
alter table plan_steps add column if not exists notes text;

-- ---------------------------------------------------------------------------
-- agent_messages — chat between an admin and the AI agent, scoped to a request
-- ---------------------------------------------------------------------------
create table if not exists agent_messages (
  id uuid primary key default gen_random_uuid(),
  intake_id uuid not null references client_intakes(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);
create index if not exists agent_messages_intake_idx
  on agent_messages (intake_id, created_at);

alter table agent_messages enable row level security;

-- Admins only — this is internal team tooling, never exposed to clients.
create policy "agent_messages: admin all" on agent_messages
  for all using (public.is_admin()) with check (public.is_admin());
