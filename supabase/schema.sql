create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  zip text,
  issue text not null,
  urgency text not null check (urgency in ('emergency', 'soon', 'flexible')),
  created_at timestamptz not null default now()
);

-- Server uses the service role key, so lock the table down for everyone else
alter table public.leads enable row level security;
