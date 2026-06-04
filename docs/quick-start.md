# Quick Start

## 1. Install

```bash
npm install
```

## 2. Run Demo Mode

```bash
npm run dev
```

Open the local URL and click **Use demo workspace**. Demo mode does not require Supabase keys.

## 3. Explore The Template

Check these routes:

- `/login`
- `/dashboard`
- `/users`
- `/roles`
- `/analytics`
- `/billing`
- `/components`
- `/settings`

## 4. Customize Branding

Start with:

- `src/components/layout/Sidebar.tsx`
- `src/features/auth/LoginPage.tsx`
- `tailwind.config.js`
- `src/styles.css`

## 5. Connect Supabase

Copy `.env.example` to `.env.local`, add your Supabase credentials, then run the SQL files in `supabase/`.
