-- ============================================================
-- Haris Bagoes Portfolio — Supabase Schema
-- Run this in your Supabase SQL Editor (Dashboard → SQL Editor)
-- ============================================================

-- Tabel Work Experience
create table if not exists experiences (
  id uuid primary key default gen_random_uuid(),
  role_title text not null,
  role_title_en text,                     -- English version (optional)
  company text not null,
  company_en text,                        -- English version (optional)
  location text,
  location_en text,                       -- English version (optional)
  start_date date not null,
  end_date date,                          -- null = "Present"
  description text,
  description_en text,                    -- English version (optional)
  bullet_points text[] default '{}',
  bullet_points_en text[] default '{}',   -- English version (optional)
  tags text[] not null default '{}',
  display_order int not null default 0,
  created_at timestamptz default now()
);

-- Tabel Featured Projects
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  title_en text,                          -- English version (optional)
  description text not null,
  description_en text,                    -- English version (optional)
  image_url text,
  tags text[] not null default '{}',
  live_demo_url text,
  source_url text,
  display_order int not null default 0,
  created_at timestamptz default now()
);

-- Migrasi aman untuk tabel yang sudah ada (menambahkan kolom bahasa Inggris)
alter table experiences add column if not exists role_title_en text;
alter table experiences add column if not exists company_en text;
alter table experiences add column if not exists location_en text;
alter table experiences add column if not exists description_en text;
alter table experiences add column if not exists bullet_points_en text[] default '{}';

alter table projects add column if not exists title_en text;
alter table projects add column if not exists description_en text;

-- Row Level Security
alter table experiences enable row level security;
alter table projects enable row level security;

-- Public boleh READ
create policy "public read experiences" on experiences
  for select using (true);

create policy "public read projects" on projects
  for select using (true);

-- Authenticated (admin) boleh INSERT/UPDATE/DELETE
create policy "admin insert experiences" on experiences
  for insert with check (auth.role() = 'authenticated');

create policy "admin update experiences" on experiences
  for update using (auth.role() = 'authenticated');

create policy "admin delete experiences" on experiences
  for delete using (auth.role() = 'authenticated');

create policy "admin insert projects" on projects
  for insert with check (auth.role() = 'authenticated');

create policy "admin update projects" on projects
  for update using (auth.role() = 'authenticated');

create policy "admin delete projects" on projects
  for delete using (auth.role() = 'authenticated');
