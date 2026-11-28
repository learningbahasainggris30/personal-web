import { createClient } from "@supabase/supabase-js";

// ---------- Types ----------

export interface Experience {
  id: string;
  role_title: string;
  role_title_en: string | null;
  company: string;
  company_en: string | null;
  location: string | null;
  location_en: string | null;
  start_date: string;
  end_date: string | null;
  description: string | null;
  description_en: string | null;
  bullet_points: string[];
  bullet_points_en: string[];
  tags: string[];
  display_order: number;
  created_at: string;
}

export interface Project {
  id: string;
  title: string;
  title_en: string | null;
  description: string;
  description_en: string | null;
  image_url: string | null;
  tags: string[];
  live_demo_url: string | null;
  source_url: string | null;
  display_order: number;
  created_at: string;
}

// ---------- Client (browser-safe, respects RLS) ----------

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ---------- Server client (bypasses RLS — use only in server routes / middleware) ----------

export function createServerSupabase() {
  const serviceRoleKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY;
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

// ---------- Form Payload Builders ----------

function splitLines(raw: string): string[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function splitTags(raw: string): string[] {
  return raw
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);
}

/** Build insert/update payload for experiences, omitting empty *_en fields on un-migrated schemas. */
export function buildExperiencePayload(formData: FormData, includeEmptyEn: boolean) {
  const role_title_en = formData.get("role_title_en")?.toString().trim() || null;
  const company_en = formData.get("company_en")?.toString().trim() || null;
  const location_en = formData.get("location_en")?.toString().trim() || null;
  const description_en = formData.get("description_en")?.toString().trim() || null;
  const bullet_points_en = splitLines(formData.get("bullet_points_en")?.toString() ?? "");

  const payload: Record<string, unknown> = {
    role_title: formData.get("role_title")?.toString() ?? "",
    company: formData.get("company")?.toString() ?? "",
    location: formData.get("location")?.toString() || null,
    start_date: formData.get("start_date")?.toString() ?? "",
    end_date: formData.get("end_date")?.toString() || null,
    description: formData.get("description")?.toString() || null,
    bullet_points: splitLines(formData.get("bullet_points")?.toString() ?? ""),
    tags: splitTags(formData.get("tags")?.toString() ?? ""),
    display_order: parseInt(formData.get("display_order")?.toString() ?? "0", 10) || 0,
  };

  if (includeEmptyEn || role_title_en) payload.role_title_en = role_title_en;
  if (includeEmptyEn || company_en) payload.company_en = company_en;
  if (includeEmptyEn || location_en) payload.location_en = location_en;
  if (includeEmptyEn || description_en) payload.description_en = description_en;
  if (includeEmptyEn || bullet_points_en.length > 0) payload.bullet_points_en = bullet_points_en;

  return payload;
}

/** Build insert/update payload for projects, omitting empty *_en fields on un-migrated schemas. */
export function buildProjectPayload(formData: FormData, includeEmptyEn: boolean) {
  const title_en = formData.get("title_en")?.toString().trim() || null;
  const description_en = formData.get("description_en")?.toString().trim() || null;

  const payload: Record<string, unknown> = {
    title: formData.get("title")?.toString() ?? "",
    description: formData.get("description")?.toString() ?? "",
    image_url: formData.get("image_url")?.toString() || null,
    tags: splitTags(formData.get("tags")?.toString() ?? ""),
    live_demo_url: formData.get("live_demo_url")?.toString() || null,
    source_url: formData.get("source_url")?.toString() || null,
    display_order: parseInt(formData.get("display_order")?.toString() ?? "0", 10) || 0,
  };

  if (includeEmptyEn || title_en) payload.title_en = title_en;
  if (includeEmptyEn || description_en) payload.description_en = description_en;

  return payload;
}

export function formatDbError(message: string): string {
  if (message.includes("_en") && (message.includes("schema cache") || message.includes("column"))) {
    return `${message} — Jalankan query ALTER TABLE di file supabase/schema.sql pada Supabase SQL Editor terlebih dahulu untuk mengaktifkan kolom bahasa Inggris.`;
  }
  return message;
}
