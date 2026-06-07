-- ============================================================================
-- Seed default CRM pipeline stages for each new user.
-- Columns from the product spec:
--   New Lead, Contacted, Responded, Qualified, Meeting, Proposal, Customer, Lost
-- ============================================================================

create or replace function seed_default_pipeline_stages()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.pipeline_stages (user_id, name, position) values
    (new.id, 'New Lead',   0),
    (new.id, 'Contacted',  1),
    (new.id, 'Responded',  2),
    (new.id, 'Qualified',  3),
    (new.id, 'Meeting',    4),
    (new.id, 'Proposal',   5),
    (new.id, 'Customer',   6),
    (new.id, 'Lost',       7);
  return new;
end;
$$;

create trigger on_profile_created_seed_pipeline
  after insert on profiles
  for each row execute function seed_default_pipeline_stages();
