# Supabase Setup

The database schema, RLS policies, and client helpers are in place. Follow these steps to
stand up the backend.

## What's already in the repo

```
supabase/
  config.toml                         # CLI config (local stack + auth)
  migrations/
    0001_initial_schema.sql           # all tables, enums, RLS, triggers
    0002_default_pipeline_stages.sql  # seeds 8 CRM stages per new user
src/lib/supabase/
  client.ts                           # browser client (Client Components)
  server.ts                           # server client (RSC / actions / route handlers)
  types.ts                            # row types matching the schema
```

The schema covers every spec entity: `profiles` (1:1 with `auth.users`), `products`, `icps`,
`lead_sources`, `prospects`, `campaigns`, `messages`, `pipeline_stages`, `tasks`, `referrals`,
`activity_logs`. A trigger auto-creates a profile + default pipeline stages on signup, and
**Row Level Security** scopes every table to the owning user.

## Option A — Hosted Supabase project

1. Create a project at [supabase.com](https://supabase.com).
2. Copy the keys into `.env.local` (see `.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only)
3. Apply the migrations. Either:
   - **CLI:** `npx supabase link --project-ref <ref>` then `npx supabase db push`, or
   - **Dashboard:** paste each file in `supabase/migrations/` into the SQL editor in order.

## Option B — Local stack (Docker)

```bash
npx supabase start        # boots Postgres + Auth + Studio locally
npx supabase db reset     # applies all migrations + seeds
```

Studio runs at http://localhost:54323. Use the printed local anon/service keys in `.env.local`.

## Generate fresh TypeScript types (optional)

`src/lib/supabase/types.ts` is hand-written to match the schema. To regenerate from the live DB:

```bash
npx supabase gen types typescript --linked > src/lib/supabase/types.ts
```

## Wiring the dashboard to real data

Each module currently renders from `src/lib/demo-data.ts`. To go live, replace the demo import
in a module with a Supabase query. Example (Server Component):

```tsx
import { createClient } from "@/lib/supabase/server";

export default async function Page() {
  const supabase = await createClient();
  const { data: prospects } = await supabase
    .from("prospects")
    .select("*")
    .order("created_at", { ascending: false });
  // …render prospects
}
```

For writes (forms, drag-and-drop), use a Server Action with the same `createClient()` and call
`.insert()` / `.update()`. RLS guarantees users only touch their own rows. Search the codebase
for `TODO:` comments — they mark each wiring seam.

## Next step: auth

Not yet built. Add Supabase Auth UI (or your own) plus a `middleware.ts` that refreshes the
session and protects `/dashboard`. The server/browser clients already integrate with Next.js
cookies, so sessions will work once auth pages exist.
