# PROMPT PROJECT: Personal Portfolio — Haris Bagoes
### Stack: Astro.js + Tailwind CSS + Supabase (Dynamic)

> File ini adalah spesifikasi teknis lengkap. Paste seluruh isi file ini ke Antigravity sebagai instruksi awal untuk generate project-nya.

---

## 1. Ringkasan Project

Website personal portfolio untuk **Haris Bagoes** (Frontend Web Developer, fokus WebGIS & data visualization).

Base desain sudah jadi (hasil export Stitch): `code.html` + `DESIGN.md` + `screen.png` — dipakai persis sebagai acuan visual (warna, tipografi, spacing, komponen). **Jangan ubah desain**, tugasnya adalah:

1. Konversi `code.html` (static) → komponen Astro (`.astro`) yang reusable.
2. Bagian **Hero**, **About**, **Footer**, **Navbar** tetap statis (hardcoded di komponen).
3. Bagian **Work Experience** dan **Featured Projects** menjadi **dinamis**, datanya diambil dari **Supabase** (table `experiences` dan `projects`).
4. Ada halaman `/dashboard` (protected, login only untuk 1 admin) untuk CRUD (create/read/update/delete) data `experiences` dan `projects`. Tampilan dashboard **reuse style yang sama dengan index** (card, warna, radius, dsb dari `DESIGN.md`) — bukan desain admin panel yang beda gaya.

---

## 2. Tech Stack

- **Astro.js** (versi terbaru, output `server` atau `hybrid` — karena butuh session check untuk dashboard)
- **Tailwind CSS** (via `@astrojs/tailwind`, bukan CDN seperti di `code.html`)
- **Supabase**
  - Postgres (tabel `experiences`, `projects`)
  - Supabase Auth (email + password, 1 user admin saja, sign-up publik **dimatikan**)
  - (Opsional, kalau nanti mau) Supabase Storage untuk upload gambar project & resume PDF
- Icon: tetap pakai **Material Symbols Outlined** (sudah dipakai di `code.html`) atau ganti ke `lucide-astro` kalau mau lebih ringan — pilih salah satu, konsisten.
- Deploy: Vercel/Netlify (adapter Astro sesuai target hosting — sebutkan di awal kalau sudah tahu mau deploy ke mana, kalau belum default ke `@astrojs/vercel`).

---

## 3. Design Tokens (dari `DESIGN.md`, wajib dipindah ke `tailwind.config.mjs`)

### Warna (dark mode = default)
```
surface: #0b1326
surface-dim: #0b1326
surface-bright: #31394d
surface-container-lowest: #060e20
surface-container-low: #131b2e
surface-container: #171f33
surface-container-high: #222a3d
surface-container-highest: #2d3449
on-surface: #dae2fd
on-surface-variant: #c2c6d6
outline: #8c909f
outline-variant: #424754
primary: #adc6ff
on-primary: #002e6a
primary-container: #4d8eff
on-primary-container: #00285d
secondary: #b7c8e1
on-secondary: #213145
secondary-container: #3a4a5f
tertiary: #ffb786
on-tertiary: #502400
tertiary-container: #df7412
error: #ffb4ab
on-error: #690005
error-container: #93000a
background: #0b1326
on-background: #dae2fd
surface-variant: #2d3449
```
(Salin persis nilai lengkap dari blok frontmatter `DESIGN.md`, termasuk varian `-fixed`, `-fixed-dim`, `inverse-*` yang belum di-list di atas — jangan disingkat.)

### Tipografi
- Heading/Display: **Plus Jakarta Sans** (weight 400/600/700/800)
- Body/UI: **Inter** (weight 400/600)
- Code/label kecil: `monospace`
- Font size scale: `display` 48px/800, `headline-lg` 32px/700, `headline-lg-mobile` 24px/700, `headline-md` 24px/600, `body-lg` 18px/400, `body-md` 16px/400, `label-md` 14px/600, `code` 14px/400

### Radius, Spacing, Shadow
- Radius standar: **12px (rounded-xl)** untuk card/input, **full/pill** untuk badge & tombol utama
- Container max-width: `1200px`, gutter `24px`, margin mobile `16px`, jarak antar section `96px`
- Card shadow: `0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)`
- Navbar/elemen floating: glassmorphism `backdrop-filter: blur(12px)`

Semua token di atas taruh di `tailwind.config.mjs` bagian `theme.extend` (colors, borderRadius, spacing, fontFamily, fontSize) — persis strukturnya seperti yang ada di `<script id="tailwind-config">` pada `code.html`, tinggal dipindah dari inline script ke config file.

---

## 4. Struktur Folder Astro

```
src/
  components/
    Navbar.astro
    Hero.astro
    ExperienceTimeline.astro     -- fetch dari Supabase (SSR)
    ExperienceCard.astro         -- reusable, dipakai juga di dashboard preview
    ProjectsGrid.astro           -- fetch dari Supabase (SSR)
    ProjectCard.astro            -- reusable
    Footer.astro
  layouts/
    BaseLayout.astro             -- head, fonts, dark mode class, global styles
    DashboardLayout.astro        -- layout khusus dashboard (reuse token yg sama)
  pages/
    index.astro                  -- halaman utama (public)
    login.astro                  -- form login admin
    dashboard/
      index.astro                -- list + tombol tambah experience/project
      experiences/
        new.astro
        [id]/edit.astro
      projects/
        new.astro
        [id]/edit.astro
  lib/
    supabase.ts                  -- init client (browser) & server client
    auth.ts                      -- helper cek session di server (middleware)
  middleware.ts                  -- proteksi route /dashboard/*
styles/
  global.css                    -- @tailwind base/components/utilities + custom class (.glass-panel, .card-shadow, .ambient-glow) dari <style> di code.html
public/
  fonts / favicon, dst.
astro.config.mjs
tailwind.config.mjs
.env                             -- SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE (server only)
```

---

## 5. Skema Database Supabase (SQL)

```sql
-- Tabel Work Experience
create table experiences (
  id uuid primary key default gen_random_uuid(),
  role_title text not null,               -- "Senior Software Engineer"
  company text not null,                  -- "TechCorp"
  location text,                          -- opsional, "Yogyakarta, Indonesia"
  start_date date not null,
  end_date date,                          -- null = "Present"
  description text,                       -- paragraf
  bullet_points text[],                   -- untuk yang formatnya list (contoh: "At Your Service Agent")
  tags text[] not null default '{}',      -- ["React", "AWS", "TypeScript"]
  display_order int not null default 0,   -- urutan tampil di timeline
  created_at timestamptz default now()
);

-- Tabel Featured Projects
create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  image_url text,                         -- link gambar (Supabase Storage / external)
  tags text[] not null default '{}',
  live_demo_url text,
  source_url text,
  display_order int not null default 0,
  created_at timestamptz default now()
);

-- Row Level Security
alter table experiences enable row level security;
alter table projects enable row level security;

-- Public boleh READ (untuk ditampilkan di index)
create policy "public read experiences" on experiences for select using (true);
create policy "public read projects" on projects for select using (true);

-- Hanya user authenticated (admin) yang boleh INSERT/UPDATE/DELETE
create policy "admin write experiences" on experiences for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin write projects" on projects for all
  using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
```

> Catatan: karena admin cuma 1 orang, tidak perlu tabel `profiles`/role. Buat 1 user lewat Supabase Dashboard → Authentication → Add user (matikan public sign-up di Auth settings supaya orang lain tidak bisa daftar sendiri).

---

## 6. Autentikasi & Proteksi Dashboard

1. `login.astro` — form email + password → `supabase.auth.signInWithPassword()`.
2. `middleware.ts` — cek session tiap request ke `/dashboard/*`; kalau tidak ada session valid, redirect ke `/login`.
3. Tombol logout ada di `DashboardLayout.astro`.
4. **Tidak ada halaman register** — sesuai kesepakatan, ini single-admin, akun dibuat manual dari Supabase Dashboard.

---

## 7. Halaman & Fitur

### `index.astro` (Public)
- Navbar, Hero, About — **statis**, salin persis dari `code.html`.
- **Work Experience**: fetch `experiences` order by `display_order` / `start_date desc`, render pakai `ExperienceCard.astro` — layout timeline sama persis seperti di `code.html`/`screen.png` (garis vertikal, dot, alternating style role pertama vs lainnya boleh disederhanakan jadi 1 style konsisten).
- **Featured Projects**: fetch `projects`, render grid 2 kolom (`ProjectCard.astro`) sama seperti desain. Tombol edit/delete/"Add Project" yang ada overlay-nya di desain **disembunyikan untuk publik** — cuma muncul kalau ada session admin aktif (opsional quick-edit dari index), atau paling simpel: hilangkan overlay itu dari index, taruh semua CRUD hanya di `/dashboard` supaya scope jelas.
- Footer — statis.

### `/dashboard` (Protected)
- Layout ikut token desain yang sama (background, card, warna primary, radius), **bukan tema admin generik**.
- List semua `experiences` & `projects` dalam bentuk card yang sama seperti index, tiap card ada tombol **Edit** dan **Delete**.
- Tombol **"+ Tambah Experience"** dan **"+ Tambah Project"** (mirip FAB "Add Project" yang sudah ada di desain).
- Form tambah/edit pakai style input sesuai `DESIGN.md` (rounded 12px, border accent saat focus).
- Delete pakai konfirmasi sederhana (native `confirm()` cukup untuk v1).

---

## 8. Urutan Kerja untuk Antigravity (step-by-step)

1. Init project Astro baru + install `@astrojs/tailwind`, `@supabase/supabase-js`.
2. Setup `tailwind.config.mjs` dan `astro.config.mjs` (output `server`, adapter sesuai hosting).
3. Pindahkan semua design tokens dari `DESIGN.md`/`code.html` ke Tailwind config + `global.css` (custom class `.glass-panel`, `.card-shadow`, `.ambient-glow`).
4. Pecah `code.html` jadi komponen Astro statis dulu (Navbar, Hero, Footer) — pastikan tampilan identik dengan `screen.png` sebelum lanjut ke data dinamis.
5. Buat project Supabase, jalankan SQL di atas, buat 1 user admin.
6. Buat `lib/supabase.ts` (client + server-side client pakai env vars).
7. Ganti section Work Experience & Featured Projects di `index.astro` supaya fetch dari Supabase, render lewat komponen card.
8. Buat `login.astro` + `middleware.ts` untuk proteksi `/dashboard`.
9. Buat halaman `/dashboard` (list + tombol edit/delete) dan form tambah/edit untuk `experiences` & `projects`.
10. Testing: cek RLS (coba akses insert dari browser tanpa login harus gagal), cek responsive mobile (bottom nav sudah ada di desain, ikut sertakan).
11. (Opsional lanjutan) tambah Supabase Storage untuk upload gambar project & resume PDF.

---

## 9. Environment Variables

```
PUBLIC_SUPABASE_URL=
PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=   # hanya dipakai di server-side, jangan expose ke client
```

---

## 10. Asumsi yang diambil (tolong konfirmasi/ubah kalau perlu)

- Hero, About, Footer, tombol social link, resume — **tetap statis**, tidak dikelola dari dashboard (sesuai jawaban terakhir: dashboard cuma untuk Experience & Projects).
- Form Contact & toggle bahasa EN/ID **belum termasuk scope v1 ini** — kalau nanti mau, tinggal ditambahkan sebagai iterasi berikutnya (form contact → tabel `messages` di Supabase; i18n → pakai `astro-i18n` atau folder `en/` `id/`).
- Overlay edit/delete/add project yang tampil di index (`screen.png`) dipindahkan penuh ke `/dashboard`, supaya halaman publik tetap bersih dan tidak expose kontrol admin.
