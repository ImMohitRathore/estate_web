-- ESTATE STARS enquiries table.
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.

create table if not exists public.enquiries (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  source      text not null check (source in ('enquiry', 'owner_rent', 'owner_sell')),
  name        text not null check (char_length(name) between 2 and 120),
  phone       text not null check (char_length(phone) between 8 and 20),
  interest    text check (char_length(interest) <= 60),
  city        text check (char_length(city) <= 60),
  message     text check (char_length(message) <= 2000),
  page_url    text check (char_length(page_url) <= 500),
  status      text not null default 'new' check (status in ('new', 'contacted', 'closed'))
);

alter table public.enquiries enable row level security;

-- Website visitors (anon key) may only ADD a new enquiry, never read or edit.
drop policy if exists "public can submit enquiries" on public.enquiries;
create policy "public can submit enquiries" on public.enquiries
  for insert to anon with check (status = 'new');

-- Logged-in admins (Supabase Auth users) can read and update status.
drop policy if exists "admins can read" on public.enquiries;
create policy "admins can read" on public.enquiries
  for select to authenticated using (true);

drop policy if exists "admins can update" on public.enquiries;
create policy "admins can update" on public.enquiries
  for update to authenticated using (true) with check (true);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
