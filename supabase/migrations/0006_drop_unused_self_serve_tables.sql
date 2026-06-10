-- ============================================================================
-- Cleanup: drop the original "build-it-yourself" tables from migration 0001.
--
-- The app pivoted to a done-for-you service. These tables are never read or
-- written by the current code (the admin tool pages render demo data, not
-- these). Keeping only: profiles, client_intakes, plan_steps, notifications,
-- admin_invites, agent_messages.
--
-- Safe to re-run: every drop uses IF EXISTS.
-- ============================================================================

-- The signup trigger + function that seeded pipeline_stages (from 0002).
drop trigger if exists on_profile_created_seed_pipeline on profiles;
drop function if exists seed_default_pipeline_stages();

-- Tables — CASCADE clears their indexes, triggers, policies, and FKs.
drop table if exists messages cascade;
drop table if exists campaigns cascade;
drop table if exists lead_sources cascade;
drop table if exists prospects cascade;
drop table if exists pipeline_stages cascade;
drop table if exists icps cascade;
drop table if exists products cascade;
drop table if exists referrals cascade;
drop table if exists tasks cascade;
drop table if exists activity_logs cascade;

-- Enums that were only used by the dropped tables.
drop type if exists pricing_model;
drop type if exists discovery_channel;
drop type if exists prospect_status;
drop type if exists campaign_type;
drop type if exists message_kind;
drop type if exists task_status;
drop type if exists referral_reward;
drop type if exists referral_status;

-- Kept: app_plan and app_role (still used by profiles).
