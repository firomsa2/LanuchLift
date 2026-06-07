# LaunchLift — First Customer OS

> **From Launch Day to First Paying Customer.**
> We don't sell marketing tools. We help founders discover, contact, and convert their first customers.

A Next.js + TypeScript + Tailwind application with a marketing landing page and a founder dashboard, built from the [MVP Product Specification](./First%20Customer%20OS%20MVP%20Product%20Specification%20v1.docx).

---

## Tech stack

| Layer        | Choice                          |
| ------------ | ------------------------------- |
| Framework    | Next.js 15 (App Router)         |
| Language     | TypeScript                      |
| Styling      | Tailwind CSS + shadcn-style UI  |
| Icons        | lucide-react                    |
| Auth + DB    | Supabase (Auth, PostgreSQL)     |
| AI           | OpenAI API*                     |
| Email        | Resend*                         |
| Payments     | Stripe*                         |
| Hosting      | Vercel                          |

The Supabase **schema, RLS policies, and client helpers are in the repo**
(`supabase/migrations`, `src/lib/supabase`); see [`docs/supabase-setup.md`](./docs/supabase-setup.md)
to apply them. The dashboard UI currently renders from `src/lib/demo-data.ts` — swap in
Supabase queries at the `TODO:` seams once auth is added.

\* OpenAI / Resend / Stripe are not yet wired — env vars are stubbed in [`.env.example`](./.env.example).

## Brand colors

| Role      | Name          | Hex       | Token            |
| --------- | ------------- | --------- | ---------------- |
| Primary   | Deep Navy     | `#0F172A` | `bg-primary`     |
| Secondary | Emerald Green | `#10B981` | `bg-secondary`   |
| Accent    | Sky Blue      | `#38BDF8` | `bg-accent`      |

Colors are defined once as CSS variables in [`src/app/globals.css`](./src/app/globals.css) and exposed through Tailwind tokens in [`tailwind.config.ts`](./tailwind.config.ts). **Use the semantic tokens** (`bg-primary`, `text-secondary`, `border-accent`, …) — don't hard-code hex values.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in keys as you wire up services
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run build       # production build
npm run start       # serve the production build
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
```

## Routes

| Path                    | Description                              |
| ----------------------- | ---------------------------------------- |
| `/`                     | Marketing landing page                   |
| `/dashboard`            | Overview — metrics & widgets             |
| `/dashboard/product`    | Product Profile                          |
| `/dashboard/icp`        | ICP Builder                              |
| `/dashboard/discovery`  | Customer Discovery                       |
| `/dashboard/outreach`   | Outreach Generator                       |
| `/dashboard/leads`      | Lead Management                          |
| `/dashboard/pipeline`   | CRM Pipeline                             |
| `/dashboard/referrals`  | Referrals                                |

All dashboard modules are built with interactive UI (forms, search/filter, copy-to-clipboard,
drag-and-drop pipeline) running on demo data, ready to wire to Supabase.

## Project structure

```
src/
  app/
    layout.tsx            # root layout, fonts, metadata
    page.tsx              # landing page
    globals.css           # design tokens (brand colors)
    dashboard/
      layout.tsx          # sidebar + topbar shell
      page.tsx            # overview
      <module>/page.tsx   # one folder per spec module
  components/
    ui/                   # shadcn-style primitives (button, card, badge, input)
    landing/              # landing page sections
    dashboard/            # sidebar, topbar, stat cards, etc.
    logo.tsx
  lib/
    brand.ts              # brand strings + colors (source of truth)
    nav.ts                # dashboard navigation (mirrors spec modules)
    demo-data.ts          # placeholder data (swap for Supabase queries)
    utils.ts              # cn() helper
    supabase/             # browser + server clients, row types
supabase/
  config.toml             # Supabase CLI config
  migrations/             # schema, RLS, triggers, seed
```

## Documentation

- [`CLAUDE.md`](./CLAUDE.md) — guidance for AI assistants working in this repo
- [`docs/product-spec.md`](./docs/product-spec.md) — extracted product specification (source of truth)
- [`docs/design-system.md`](./docs/design-system.md) — design system & component conventions
- [`docs/data-model.md`](./docs/data-model.md) — database entities
- [`docs/supabase-setup.md`](./docs/supabase-setup.md) — apply migrations & wire the data layer

## What v1 builds (and what it doesn't)

**Build:** Product Profile · ICP Builder · Customer Discovery · Outreach Generator · Lead Management · CRM Pipeline · Referral System · Admin Dashboard.

**Do not build (yet):** SEO/blog/ads automation, voice agents, social scheduling, advanced analytics.

**Success metric:** help users get their first customer within 30–60 days after product launch.
