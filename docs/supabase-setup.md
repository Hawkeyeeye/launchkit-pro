# Supabase Setup

This template is demo-first. It runs without Supabase so buyers can inspect the UI immediately.

## Environment

Create `.env.local`:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Database

Run the files in this order:

1. `supabase/schema.sql`
2. `supabase/seed.sql`

## Recommended Auth Flow

- Use Supabase email/password auth.
- Create a `profiles` row after signup.
- Store workspace membership in `team_members`.
- Check `roles` and `role_permissions` for admin access.

## Row-Level Security Notes

The schema enables row-level security and includes practical policies for team-scoped reads. Production apps should review policies against their exact tenant model before launch.
