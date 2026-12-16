-- . Create profiles table
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,

  full_name text,
  phone text,
  address text,
  birth_date date,

  role text not null default 'student'
    check (role in ('manager', 'leader', 'student')),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
