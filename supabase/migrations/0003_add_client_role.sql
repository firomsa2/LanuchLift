-- ============================================================================
-- Add the 'client' role to app_role.
--
-- MUST be its own migration: Postgres cannot ADD VALUE to an enum and then use
-- that new value within the same transaction. Keeping this isolated lets the
-- next migration (0004) reference 'client' safely.
-- ============================================================================

alter type app_role add value if not exists 'client';
