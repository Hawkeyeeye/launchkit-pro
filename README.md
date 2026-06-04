# React Supabase SaaS Admin Dashboard

A sellable React + Vite + Supabase-ready admin dashboard template for SaaS founders, indie hackers, agencies, and developers who want to skip weeks of admin-panel plumbing.

## Included

- React + Vite + TypeScript
- Supabase-ready schema and seed data
- Demo login that works without backend credentials
- Auth screens: login, register, forgot password
- Dashboard overview with KPIs, charts, activity, and users
- Users list and user detail page
- Roles and permissions matrix
- Analytics reports
- Billing UI with plan, usage, invoices, and payment method card
- Settings and profile screens
- Dark mode
- Responsive sidebar and mobile drawer
- 54 reusable components
- Buyer-friendly setup, customization, deployment, and Gumroad packaging docs

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL and click **Use demo workspace**.

Demo credentials shown in the UI:

```txt
demo@saasadmin.dev
demo1234
```

## Supabase Setup

The app runs in demo mode until credentials are provided. To connect Supabase:

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Run `supabase/schema.sql` in the SQL editor.
5. Run `supabase/seed.sql` for demo content.

See [docs/supabase-setup.md](docs/supabase-setup.md).

## Scripts

```bash
npm run dev
npm run build
npm test
```

## Suggested Pricing

- Starter: $49
- Pro: $99
- Agency: $149

See [docs/gumroad-packaging.md](docs/gumroad-packaging.md).
