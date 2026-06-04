# SaaS Admin Dashboard Template Design

Date: 2026-06-04

## Product Goal

Build a sellable React + Vite + Supabase-ready admin dashboard template for SaaS founders and developers. The template should run immediately with demo data and include the structure, schema, docs, and UI buyers need to adapt it to a real SaaS product.

The core sales promise is: launch a SaaS admin panel in hours instead of rebuilding auth screens, roles, users, analytics, billing UI, dark mode, and reusable dashboard components from scratch.

## Target Buyer

- Indie SaaS founders
- Developers building client SaaS apps
- Small agencies shipping internal tools or SaaS MVPs
- Technical founders who want Supabase-ready admin infrastructure

## Design Direction

Use the approved "SaaS Founder Admin" direction:

- Clean, neutral, rebrandable SaaS product UI
- Light mode first, dark mode fully supported
- Left sidebar, top utility bar, dense but readable content area
- White/light slate surfaces, slate text, blue primary accent
- Subtle green, amber, red, and violet semantic accents
- 8px or smaller radii for cards and controls
- Operational dashboard feel, not a landing page or decorative marketing site

## MVP Scope

The first sellable version is a frontend template with Supabase-ready code and docs. It must run locally without real Supabase credentials by using demo data, while keeping integration points clear for buyers.

Included pages:

- Login
- Register
- Forgot password
- Dashboard overview
- Users list
- User detail
- Roles and permissions
- Analytics
- Billing
- Components library
- Settings
- Profile
- Unauthorized
- Not found

Included product features:

- Protected-route style shell
- Demo session state
- Role-based navigation and permission examples
- Demo users, roles, plans, invoices, usage, and activity data
- Analytics charts
- Billing UI with plan, invoices, usage, and upgrade actions
- Dark mode toggle
- Responsive sidebar/mobile drawer
- Reusable component library
- Supabase schema and setup docs
- Environment variable example
- Gumroad-ready README and license notes

Out of scope for v1:

- Real Stripe checkout flow
- Real Supabase connection as the default runtime
- Firebase variant
- Production email/password auth enforcement
- File uploads
- Multi-language support

These can become v2 upsells or updates.

## Architecture

Use React + Vite + TypeScript.

Recommended libraries:

- React Router for routes
- TanStack Query only if it is already cheap to install and useful for demo query boundaries
- Recharts for charts
- Lucide React for icons
- Tailwind CSS for styling
- Supabase JS client as an integration-ready dependency if installation succeeds

Project structure:

- `src/app` for routing and app composition
- `src/components/ui` for reusable primitives
- `src/components/layout` for shell, sidebar, topbar, mobile nav
- `src/features/auth` for auth screens and demo auth state
- `src/features/dashboard` for overview widgets
- `src/features/users` for user table and details
- `src/features/roles` for roles and permissions
- `src/features/analytics` for charts and reports
- `src/features/billing` for subscription and invoice UI
- `src/features/settings` for settings/profile screens
- `src/lib` for data, utilities, Supabase client, and types
- `docs` for setup, Supabase, deployment, customization, and Gumroad packaging notes
- `supabase` for SQL schema and seed data

## Data Model

Demo data should mirror a realistic SaaS:

- Profiles/users
- Teams
- Team members
- Roles
- Permissions
- Subscription plans
- Invoices
- Usage events
- Activity logs
- Metrics snapshots

Supabase docs should include row-level security guidance for owner/admin/member/viewer roles.

## Component Inventory

The template should include at least 50 reusable components across:

- Buttons
- Inputs
- Selects
- Checkboxes/toggles
- Tabs
- Badges
- Alerts
- Cards
- Stat cards
- KPI tiles
- Tables
- Pagination
- Search/filter controls
- Empty states
- Skeletons
- Modals
- Drawers
- Toast-like notices
- Breadcrumbs
- Avatars
- User menus
- Role badges
- Permission matrix
- Charts
- Billing cards
- Invoice table
- Usage meters

## User Flows

Primary demo flow:

1. Visitor lands on login.
2. Visitor uses demo login.
3. App opens dashboard overview.
4. Buyer navigates users, roles, analytics, billing, settings, and components.
5. Theme toggle switches light/dark mode.
6. Role examples show permission differences in navigation and UI states.

The app must feel interactive through local state even without a backend.

## Error Handling

Show polished states for:

- Loading
- Empty data
- Unauthorized access
- Missing page
- Disabled destructive demo actions
- Form validation errors

## Testing And Verification

Verification should include:

- `npm run build`
- Local dev server smoke test
- Browser check of login, dashboard, users, roles, analytics, billing, settings, components, dark mode, and mobile layout
- Visual check against the generated dashboard concept

## Packaging

The product folder should be easy to sell on Gumroad:

- Clean README
- Quick start guide
- Supabase setup guide
- SQL schema
- Demo data
- Environment example
- License notes
- Screenshots-ready UI

Suggested pricing:

- Starter: $49
- Pro: $99
- Agency: $149

## Self Review

- No placeholder features are required for v1.
- The scope is focused on a demo-first, Supabase-ready template rather than a production SaaS backend.
- Stripe and Firebase are intentionally deferred to avoid slowing down the first sellable release.
- The design direction is rebrandable and screenshot-focused for Gumroad conversion.
