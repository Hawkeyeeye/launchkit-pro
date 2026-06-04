create extension if not exists "uuid-ossp";

create table public.teams (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key,
  email text unique not null,
  full_name text not null,
  avatar_initials text not null,
  created_at timestamptz not null default now()
);

create table public.roles (
  id uuid primary key default uuid_generate_v4(),
  name text unique not null,
  description text not null
);

create table public.permissions (
  key text primary key,
  description text not null
);

create table public.role_permissions (
  role_id uuid references public.roles(id) on delete cascade,
  permission_key text references public.permissions(key) on delete cascade,
  primary key (role_id, permission_key)
);

create table public.team_members (
  id uuid primary key default uuid_generate_v4(),
  team_id uuid references public.teams(id) on delete cascade not null,
  profile_id uuid references public.profiles(id) on delete cascade not null,
  role_id uuid references public.roles(id) not null,
  status text not null check (status in ('active', 'invited', 'suspended')),
  joined_at timestamptz not null default now(),
  unique (team_id, profile_id)
);

create table public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  team_id uuid references public.teams(id) on delete cascade not null,
  stripe_customer_id text,
  stripe_subscription_id text,
  plan_name text not null,
  status text not null check (status in ('active', 'trialing', 'past_due', 'canceled')),
  current_period_end timestamptz,
  created_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default uuid_generate_v4(),
  team_id uuid references public.teams(id) on delete cascade not null,
  invoice_number text unique not null,
  amount_cents integer not null,
  status text not null check (status in ('paid', 'open', 'failed')),
  issued_at timestamptz not null default now()
);

create table public.usage_events (
  id uuid primary key default uuid_generate_v4(),
  team_id uuid references public.teams(id) on delete cascade not null,
  event_name text not null,
  quantity integer not null default 1,
  created_at timestamptz not null default now()
);

create table public.activity_logs (
  id uuid primary key default uuid_generate_v4(),
  team_id uuid references public.teams(id) on delete cascade not null,
  actor_profile_id uuid references public.profiles(id),
  action text not null,
  target text not null,
  created_at timestamptz not null default now()
);

alter table public.teams enable row level security;
alter table public.profiles enable row level security;
alter table public.team_members enable row level security;
alter table public.subscriptions enable row level security;
alter table public.invoices enable row level security;
alter table public.usage_events enable row level security;
alter table public.activity_logs enable row level security;

create policy "members can view teams"
  on public.teams for select
  using (exists (
    select 1 from public.team_members
    where team_members.team_id = teams.id
    and team_members.profile_id = auth.uid()
    and team_members.status = 'active'
  ));

create policy "users can view own profile"
  on public.profiles for select
  using (id = auth.uid());

create policy "members can view team members"
  on public.team_members for select
  using (exists (
    select 1 from public.team_members own_membership
    where own_membership.team_id = team_members.team_id
    and own_membership.profile_id = auth.uid()
    and own_membership.status = 'active'
  ));

create policy "members can view billing"
  on public.invoices for select
  using (exists (
    select 1 from public.team_members
    where team_members.team_id = invoices.team_id
    and team_members.profile_id = auth.uid()
    and team_members.status = 'active'
  ));
