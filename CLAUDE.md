# CLAUDE.md

Guidance for AI assistants (Claude Code) working in this repository.

## Project

**LaunchLift — First Customer OS.** Tagline: _"From Launch Day to First Paying Customer."_
We help founders, indie hackers, SaaS creators, agencies, and consultants land their
**first paying customer** after launch. We are **not** a marketing-tool product — we help
users *discover, contact, and convert* their first customers.

The product spec is the source of truth: [`docs/product-spec.md`](./docs/product-spec.md)
(extracted from the original `.docx`). When in doubt about scope or naming, follow it.

## Tech stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript** (strict).
- **Tailwind CSS** with a **shadcn-style** component layer (`src/components/ui`).
- **lucide-react** for icons.
- Planned integrations (env-stubbed, not yet wired): **Supabase** (Auth + Postgres),
  **OpenAI**, **Resend**, **Stripe**. Host on **Vercel**.

## Commands

```bash
npm run dev         # dev server (http://localhost:3000)
npm run build       # production build — run before declaring a feature done
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
```

## Brand & design rules (important)

Brand colors — defined ONCE as CSS variables in [`src/app/globals.css`](./src/app/globals.css):

| Role      | Name          | Hex       | Semantic token  |
| --------- | ------------- | --------- | --------------- |
| Primary   | Deep Navy     | `#0F172A` | `primary`       |
| Secondary | Emerald Green | `#10B981` | `secondary`     |
| Accent    | Sky Blue      | `#38BDF8` | `accent`        |

- **Always use semantic Tailwind tokens** (`bg-primary`, `text-secondary`, `border-accent`,
  `bg-muted`, `text-muted-foreground`, …). **Never hard-code hex values** in components.
  The only place raw hex lives is `globals.css`, `tailwind.config.ts` (`brand.*`), and
  `src/lib/brand.ts`.
- Primary CTA = `variant="brand"` (Emerald). Secondary/marketing accents use Sky Blue.
- Dark surfaces (hero, footer, CTA banner) use `bg-brand-gradient` (Navy → Emerald) with
  the `bg-brand-radial` Sky-blue glow.
- Respect light/dark: both themes are defined via CSS variables; tokens resolve automatically.
- Use the `cn()` helper from `@/lib/utils` for every `className` that composes conditionals.
- Border radius and spacing follow the existing primitives; match the surrounding code's
  comment density and naming.

See [`docs/design-system.md`](./docs/design-system.md) for the full convention guide. There
are also two reusable skills under `.claude/skills/` — **design-system** and
**dashboard-component** — invoke them when adding UI.

## Conventions

- Path alias: import from `@/…` (maps to `src/…`).
- Brand strings (name, tagline, promise) come from `src/lib/brand.ts` — don't retype copy.
- Dashboard navigation lives in `src/lib/nav.ts` and mirrors the spec's module list; add new
  modules there so the sidebar + mobile nav stay in sync.
- New dashboard modules: create `src/app/dashboard/<module>/page.tsx`. While unbuilt, use the
  `ModulePlaceholder` component and list the spec capabilities.
- Keep `'use client'` only where interactivity (hooks, event handlers) is required; default to
  Server Components.

## Scope guardrails (v1)

**Build:** Product Profile, ICP Builder, Customer Discovery, Outreach Generator, Lead
Management, CRM Pipeline, Referrals, Admin Dashboard.

**Do NOT build (out of scope for v1):** SEO/blog/ads automation, voice agents, social
scheduling, advanced analytics. Don't add these unless explicitly asked.

## Data layer

- Supabase schema + RLS live in `supabase/migrations/`; clients + row types in
  `src/lib/supabase/` (`client.ts` for Client Components, `server.ts` for RSC/actions).
- Dashboard modules currently render from `src/lib/demo-data.ts`. Each module marks its wiring
  seam with a `TODO:` comment — replace the demo import with a Supabase query/Server Action.
- Entities (see [`docs/data-model.md`](./docs/data-model.md)): Users(profiles), Products, ICPs,
  LeadSources, Prospects, Campaigns, Messages, PipelineStages, Tasks, Referrals, ActivityLogs.
- Setup steps: [`docs/supabase-setup.md`](./docs/supabase-setup.md). Auth is not built yet.
