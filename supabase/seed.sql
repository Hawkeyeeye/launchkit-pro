insert into public.roles (name, description) values
  ('Owner', 'Full workspace control including billing, roles, and security settings.'),
  ('Admin', 'Manages users, roles, analytics, and operational settings.'),
  ('Member', 'Can view dashboards and customer data without changing workspace policy.'),
  ('Viewer', 'Read-only access for clients, finance, and external stakeholders.')
on conflict (name) do nothing;

insert into public.permissions (key, description) values
  ('dashboard.view', 'View dashboard overview'),
  ('users.view', 'View users'),
  ('users.invite', 'Invite users'),
  ('users.manage', 'Manage users'),
  ('roles.view', 'View roles'),
  ('roles.manage', 'Manage roles'),
  ('analytics.view', 'View analytics'),
  ('billing.view', 'View billing'),
  ('billing.manage', 'Manage billing'),
  ('settings.view', 'View settings'),
  ('settings.manage', 'Manage settings')
on conflict (key) do nothing;

insert into public.teams (name, slug) values
  ('Northstar AI', 'northstar-ai')
on conflict (slug) do nothing;

insert into public.subscriptions (team_id, plan_name, status, current_period_end)
select id, 'Agency', 'active', now() + interval '25 days'
from public.teams
where slug = 'northstar-ai';

insert into public.invoices (team_id, invoice_number, amount_cents, status, issued_at)
select id, 'INV-2038', 24900, 'paid', now() - interval '3 days'
from public.teams
where slug = 'northstar-ai';
