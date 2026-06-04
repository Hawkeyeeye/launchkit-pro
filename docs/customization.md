# Customization

## Brand

Update:

- App name in `src/components/layout/Sidebar.tsx`
- Login copy in `src/features/auth/LoginPage.tsx`
- Accent colors in `tailwind.config.js`
- Metadata in `index.html`

## Navigation

Edit `src/components/layout/Sidebar.tsx`.

## Demo Data

Edit `src/lib/demo-data.ts` for users, roles, metrics, revenue, invoices, usage, activity, and the component inventory.

## Components

Reusable primitives live in `src/components/ui`.

Feature pages live in `src/features`.

## Dark Mode

Dark mode is class-based. The shell toggles `document.documentElement.classList`.
