create extension if not exists "pgcrypto";

create table if not exists public.creator_profiles (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  phone text not null,
  profession text not null check (profession in ('Cameraman', 'Photographer', 'Videographer', 'Editor')),
  address text not null,
  state text not null,
  pincode text not null,
  masked_aadhaar text not null,
  pan_number text not null,
  kyc_reference_id text not null,
  aadhaar_verified boolean not null default false,
  email_verified boolean not null default false,
  admin_status text not null default 'pending' check (admin_status in ('pending', 'approved', 'rejected')),
  status text not null default 'pending_kyc' check (status in ('profile_incomplete', 'pending_kyc', 'live', 'rejected')),
  equipment jsonb,
  editing_software jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.creator_email_otps (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  otp_hash text not null,
  expires_at timestamptz not null,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists creator_profiles_admin_status_idx
  on public.creator_profiles(admin_status);

create index if not exists creator_email_otps_email_idx
  on public.creator_email_otps(email, created_at desc);

alter table public.creator_profiles enable row level security;
alter table public.creator_email_otps enable row level security;

drop policy if exists "Creators can read own profile" on public.creator_profiles;
create policy "Creators can read own profile"
on public.creator_profiles
for select
to authenticated
using (auth.uid() = auth_user_id);

drop policy if exists "Creators can update own profile before approval" on public.creator_profiles;
create policy "Creators can update own profile before approval"
on public.creator_profiles
for update
to authenticated
using (auth.uid() = auth_user_id and admin_status <> 'approved')
with check (auth.uid() = auth_user_id);

-- Inserts, admin review and OTP writes are performed through server routes using the service role key.
