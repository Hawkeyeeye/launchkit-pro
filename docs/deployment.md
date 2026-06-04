# Deployment

## Vercel

```bash
npm run build
```

Deploy the project root to Vercel. Add these environment variables if using Supabase:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Netlify

Build command:

```bash
npm run build
```

Publish directory:

```txt
dist
```

## Production Checklist

- Replace demo auth with Supabase auth calls.
- Review RLS policies.
- Wire Stripe checkout and customer portal.
- Add production analytics.
- Replace demo seed data.
- Confirm mobile and dark mode screenshots.
