# SaaS Admin Dashboard Template Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a sellable React + Vite + Supabase-ready SaaS admin dashboard template with auth screens, roles, users, analytics, billing UI, dark mode, responsive layout, 50+ components, schema, and docs.

**Architecture:** Create a fresh Vite React TypeScript app with feature folders, shared UI primitives, static demo data, and Supabase integration points. The app runs without backend credentials by using demo state while documenting real Supabase setup.

**Tech Stack:** React, Vite, TypeScript, Tailwind CSS, React Router, Recharts, Lucide React, Vitest, Testing Library, Supabase-ready SQL/docs.

---

## File Structure

- `package.json`: scripts and dependencies for app, build, tests, and lint.
- `index.html`, `vite.config.ts`, `tsconfig*.json`: Vite and TypeScript setup.
- `src/main.tsx`: React entry.
- `src/App.tsx`: route composition.
- `src/styles.css`: Tailwind layers, design tokens, dark mode, utility classes.
- `src/lib/types.ts`: shared domain types for users, roles, billing, analytics, components.
- `src/lib/demo-data.ts`: realistic seeded SaaS data.
- `src/lib/utils.ts`: formatting, class name, status helpers.
- `src/lib/supabase.ts`: optional Supabase client factory and env guard.
- `src/components/ui/*`: reusable primitive components.
- `src/components/layout/*`: dashboard shell, sidebar, topbar, mobile drawer.
- `src/features/auth/*`: login/register/forgot screens and demo auth provider.
- `src/features/dashboard/*`: KPI cards, charts, activity, overview.
- `src/features/users/*`: users table and user detail.
- `src/features/roles/*`: role cards and permission matrix.
- `src/features/analytics/*`: analytics charts and reports.
- `src/features/billing/*`: subscription, invoices, usage UI.
- `src/features/settings/*`: settings/profile pages.
- `src/features/components/*`: reusable components showcase.
- `src/pages/*`: unauthorized and not found pages.
- `src/tests/*`: unit and route smoke tests.
- `supabase/schema.sql`, `supabase/seed.sql`: buyer-ready database setup.
- `docs/*.md`: quick start, Supabase setup, customization, deployment, Gumroad packaging.
- `.env.example`: documented environment variables.

## Tasks

### Task 1: Scaffold Project

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `postcss.config.js`
- Create: `tailwind.config.js`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`

- [ ] Create the Vite React TypeScript project files with Tailwind, test scripts, and a minimal render.
- [ ] Add Vitest and Testing Library configuration.
- [ ] Run `npm install`.
- [ ] Run `npm run build` and fix setup errors.

### Task 2: Add Domain Model And Demo Data

**Files:**
- Create: `src/lib/types.ts`
- Create: `src/lib/demo-data.ts`
- Create: `src/lib/utils.ts`
- Create: `src/lib/supabase.ts`
- Test: `src/tests/demo-data.test.ts`

- [ ] Write tests verifying demo users, roles, permissions, invoices, and component inventory contain sellable minimums.
- [ ] Implement typed demo data for profiles, roles, metrics, revenue, usage, invoices, activity, and component examples.
- [ ] Add formatting/status helpers.
- [ ] Add Supabase env guard that safely returns disabled state when env vars are absent.
- [ ] Run `npm test`.

### Task 3: Build UI Primitives

**Files:**
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Card.tsx`
- Create: `src/components/ui/Badge.tsx`
- Create: `src/components/ui/Input.tsx`
- Create: `src/components/ui/Select.tsx`
- Create: `src/components/ui/Switch.tsx`
- Create: `src/components/ui/Tabs.tsx`
- Create: `src/components/ui/Table.tsx`
- Create: `src/components/ui/Modal.tsx`
- Create: `src/components/ui/Drawer.tsx`
- Create: `src/components/ui/EmptyState.tsx`
- Create: `src/components/ui/Skeleton.tsx`
- Create: `src/components/ui/Progress.tsx`
- Create: `src/components/ui/Avatar.tsx`
- Create: `src/components/ui/StatCard.tsx`
- Create: `src/components/ui/index.ts`
- Test: `src/tests/ui-primitives.test.tsx`

- [ ] Write tests for button variants, badge status text, switch toggle, tabs selection, and stat card formatting.
- [ ] Implement accessible primitives with consistent sizing, focus states, dark mode, and 8px radius.
- [ ] Run `npm test`.

### Task 4: Build Auth And App Shell

**Files:**
- Create: `src/features/auth/AuthProvider.tsx`
- Create: `src/features/auth/LoginPage.tsx`
- Create: `src/features/auth/RegisterPage.tsx`
- Create: `src/features/auth/ForgotPasswordPage.tsx`
- Create: `src/components/layout/AppShell.tsx`
- Create: `src/components/layout/Sidebar.tsx`
- Create: `src/components/layout/Topbar.tsx`
- Create: `src/components/layout/MobileNav.tsx`
- Create: `src/pages/UnauthorizedPage.tsx`
- Create: `src/pages/NotFoundPage.tsx`
- Modify: `src/App.tsx`
- Test: `src/tests/routing.test.tsx`

- [ ] Write route tests for login, demo login, protected dashboard, unauthorized page, and not found page.
- [ ] Implement demo auth state and role-aware route shell.
- [ ] Implement responsive sidebar, topbar, search, notifications, theme toggle, and profile menu.
- [ ] Run `npm test`.

### Task 5: Build Product Pages

**Files:**
- Create: `src/features/dashboard/DashboardPage.tsx`
- Create: `src/features/users/UsersPage.tsx`
- Create: `src/features/users/UserDetailPage.tsx`
- Create: `src/features/roles/RolesPage.tsx`
- Create: `src/features/analytics/AnalyticsPage.tsx`
- Create: `src/features/billing/BillingPage.tsx`
- Create: `src/features/settings/SettingsPage.tsx`
- Create: `src/features/settings/ProfilePage.tsx`
- Create: `src/features/components/ComponentsPage.tsx`
- Modify: `src/App.tsx`
- Test: `src/tests/product-pages.test.tsx`

- [ ] Write smoke tests for dashboard KPIs, users table, permissions matrix, analytics charts, billing invoices, settings form, and components count.
- [ ] Implement dashboard overview matching the approved SaaS Founder Admin concept.
- [ ] Implement users, roles, analytics, billing, settings, profile, and components pages using shared primitives.
- [ ] Run `npm test`.

### Task 6: Add Supabase And Product Docs

**Files:**
- Create: `.env.example`
- Create: `README.md`
- Create: `docs/quick-start.md`
- Create: `docs/supabase-setup.md`
- Create: `docs/customization.md`
- Create: `docs/deployment.md`
- Create: `docs/gumroad-packaging.md`
- Create: `LICENSE.txt`
- Create: `supabase/schema.sql`
- Create: `supabase/seed.sql`

- [ ] Add Supabase schema for profiles, teams, team members, roles, permissions, subscriptions, invoices, usage events, and activity logs.
- [ ] Add seed data matching the demo UI.
- [ ] Write buyer-facing setup and customization docs.
- [ ] Document Starter, Pro, and Agency license positioning.

### Task 7: Verify And Polish

**Files:**
- Modify: app and docs files as needed.

- [ ] Run `npm run build`.
- [ ] Run `npm test`.
- [ ] Start local dev server.
- [ ] Use Browser/IAB or local browser automation to check login, dashboard, users, roles, analytics, billing, settings, components, dark mode, and mobile.
- [ ] Capture a screenshot and compare against the generated concept.
- [ ] Fix visible layout, overflow, contrast, or interaction issues.

## Self Review

- Spec coverage: the plan includes demo-first runtime, auth, roles, users, analytics, billing, dark mode, components, docs, SQL schema, and verification.
- Placeholder scan: no implementation step depends on undefined product decisions.
- Scope check: real Stripe checkout, Firebase variant, and production backend auth remain out of v1 as specified.
- Type consistency: shared types are created before demo data, UI, routes, and tests that consume them.
