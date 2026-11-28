/**
 * i18n — lightweight client-side translation system.
 *
 * HOW IT WORKS
 * 1. Every translatable text node in the DOM gets a `data-i18n="key"` attribute.
 *    - Use `data-i18n-html="key"` when the translation contains HTML (e.g. <br>, <span>).
 *    - Use `data-i18n-placeholder="key"` for input placeholder translations.
 * 2. On page load **and** on the custom `langchange` event, the `applyTranslations()`
 *    function walks the DOM and swaps text to match the current language stored in
 *    `localStorage.lang` (defaults to `"en"`).
 */

export type Lang = "en" | "id";

export const translations: Record<string, Record<Lang, string>> = {
  // ─── Navbar ───────────────────────────────────────────────
  "nav.home": { en: "Home", id: "Beranda" },
  "nav.about": { en: "About", id: "Tentang" },
  "nav.experience": { en: "Experience", id: "Pengalaman" },
  "nav.projects": { en: "Projects", id: "Proyek" },
  "nav.contact": { en: "Contact", id: "Kontak" },

  // ─── Mobile Nav ───────────────────────────────────────────
  "mobile.home": { en: "Home", id: "Beranda" },
  "mobile.about": { en: "About", id: "Tentang" },
  "mobile.exp": { en: "Exp", id: "Karir" },
  "mobile.projects": { en: "Projects", id: "Proyek" },
  "mobile.contact": { en: "Contact", id: "Kontak" },

  // ─── Hero ─────────────────────────────────────────────────
  "hero.badge": { en: "Available for new opportunities", id: "Terbuka untuk peluang baru" },
  "hero.heading": {
    en: 'Intuitive Web<br /><span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">Experiences</span>',
    id: 'Web yang<br /><span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">Intuitif</span>',
  },
  "hero.description": {
    en: "Hello, I am Harisbagoesst — a Frontend Web Developer specializing in complex, data-driven applications, with a dedicated focus on Frontend WebGIS integration and spatial data visualization. Experienced in architecting high-performance management dashboards, interactive charting, and scalable enterprise portals that bridge rigorous technical requirements with intuitive user interfaces.",
    id: "Halo, saya Harisbagoesst — seorang Frontend Web Developer yang mengkhususkan diri dalam aplikasi kompleks berbasis data, dengan fokus pada integrasi Frontend WebGIS dan visualisasi data spasial. Berpengalaman dalam merancang dashboard manajemen berkinerja tinggi, charting interaktif, dan portal enterprise yang menjembatani kebutuhan teknis dengan antarmuka pengguna yang intuitif.",
  },
  "hero.cta": { en: "Download Resume", id: "Unduh Resume" },

  // ─── Experience Section ───────────────────────────────────
  "exp.heading": { en: "Work Experience", id: "Pengalaman Kerja" },
  "exp.empty": { en: "No work experience entries yet.", id: "Belum ada data pengalaman kerja." },
  "exp.present": { en: "Present", id: "Sekarang" },

  // ─── Projects Section ─────────────────────────────────────
  "proj.heading": { en: "Featured Projects", id: "Proyek Unggulan" },
  "proj.empty": { en: "No projects yet.", id: "Belum ada proyek." },
  "proj.live": { en: "Live Demo", id: "Demo Langsung" },
  "proj.source": { en: "Source", id: "Kode Sumber" },

  // ─── About Page ───────────────────────────────────────────
  "about.badge": { en: "About Me", id: "Tentang Saya" },
  "about.intro": {
    en: 'Frontend Web Developer specializing in complex, data-driven applications, with a dedicated focus on <span class="text-primary font-medium">Frontend WebGIS integration</span> and <span class="text-primary font-medium">spatial data visualization</span>.',
    id: 'Frontend Web Developer yang mengkhususkan diri dalam aplikasi kompleks berbasis data, dengan fokus pada <span class="text-primary font-medium">integrasi Frontend WebGIS</span> dan <span class="text-primary font-medium">visualisasi data spasial</span>.',
  },
  "about.bio1": {
    en: "Experienced in architecting high-performance management dashboards, interactive charting, and scalable enterprise portals that bridge rigorous technical requirements with intuitive user interfaces. I believe that great software is at the intersection of precise engineering and empathetic design.",
    id: "Berpengalaman dalam merancang dashboard manajemen berkinerja tinggi, charting interaktif, dan portal enterprise yang menjembatani kebutuhan teknis dengan antarmuka pengguna yang intuitif. Saya percaya bahwa perangkat lunak yang hebat berada di persimpangan antara rekayasa yang presisi dan desain yang empatik.",
  },
  "about.bio2": {
    en: "Outside of code I enjoy exploring new technologies, experimenting with side projects, and keeping up with the latest in GIS and web mapping. I'm always eager to learn and share knowledge with the dev community.",
    id: "Di luar kode, saya senang mengeksplorasi teknologi baru, bereksperimen dengan proyek sampingan, dan mengikuti perkembangan terbaru di bidang GIS dan web mapping. Saya selalu bersemangat untuk belajar dan berbagi pengetahuan.",
  },
  "about.github": { en: "View my GitHub", id: "Lihat GitHub Saya" },
  "about.linkedin": { en: "Connect on LinkedIn", id: "Terhubung di LinkedIn" },

  // ─── About — Uses & Tools ─────────────────────────────────
  "tools.badge": { en: "Uses & Tools", id: "Alat & Teknologi" },
  "tools.heading": { en: "My Tech Stack", id: "Tech Stack Saya" },
  "tools.description": {
    en: "From client projects to personal experiments, I rely on a set of technologies and tools that help me work faster, stay organized, and keep the creative flow alive.",
    id: "Dari proyek klien hingga eksperimen pribadi, saya mengandalkan serangkaian teknologi dan alat yang membantu saya bekerja lebih cepat, tetap terorganisir, dan menjaga alur kreatif.",
  },
  "tools.frontend": { en: "Frontend", id: "Frontend" },
  "tools.styling": { en: "Styling", id: "Styling" },
  "tools.state": { en: "State Management", id: "State Management" },
  "tools.gis": { en: "GIS / Maps", id: "GIS / Peta" },
  "tools.backend": { en: "Backend & Database", id: "Backend & Database" },
  "tools.devops": { en: "DevOps & Tools", id: "DevOps & Alat" },
  "tools.design": { en: "Design", id: "Desain" },

  // ─── Contact Page ─────────────────────────────────────────
  "contact.badge": { en: "Contact", id: "Kontak" },
  "contact.heading": {
    en: 'Let\'s build something <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">great</span>',
    id: 'Mari bangun sesuatu yang <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">hebat</span>',
  },
  "contact.subtitle": {
    en: "Looking for a coding partner, a new opportunity, or just want to say hello? Pick a platform below and reach out",
    id: "Mencari partner koding, peluang baru, atau sekadar ingin menyapa? Pilih platform di bawah dan hubungi saya",
  },
  "contact.linkedin.desc": { en: "Let's connect professionally", id: "Mari terhubung secara profesional" },
  "contact.github.desc": { en: "Check out my code", id: "Lihat kode saya" },
  "contact.instagram.desc": { en: "Behind the scenes", id: "Di balik layar" },
  "contact.whatsapp.desc": { en: "Chat with me", id: "Chat dengan saya" },

  // ─── Footer ───────────────────────────────────────────────
  "footer.copyright": {
    en: "© 2026 Haris Bagoes. Built with precision.",
    id: "© 2026 Haris Bagoes. Dibangun dengan presisi.",
  },
  "footer.privacy": { en: "Privacy Policy", id: "Kebijakan Privasi" },
  "footer.terms": { en: "Terms of Service", id: "Syarat Layanan" },
  "footer.email": { en: "Email Me", id: "Kirim Email" },
  "footer.theme": { en: "Theme", id: "Tema" },

  // ─── Login Page ────────────────────────────────────────────
  "login.back": { en: "Back to site", id: "Kembali ke situs" },
  "login.heading": { en: "Welcome back", id: "Selamat datang kembali" },
  "login.subtitle": { en: "Sign in to access the dashboard", id: "Masuk untuk mengakses dashboard" },
  "login.email": { en: "Email", id: "Email" },
  "login.password": { en: "Password", id: "Kata Sandi" },
  "login.submit": { en: "Sign In", id: "Masuk" },

  // ─── Month Names ──────────────────────────────────────────
  "month.0": { en: "Jan", id: "Jan" },
  "month.1": { en: "Feb", id: "Feb" },
  "month.2": { en: "Mar", id: "Mar" },
  "month.3": { en: "Apr", id: "Apr" },
  "month.4": { en: "May", id: "Mei" },
  "month.5": { en: "Jun", id: "Jun" },
  "month.6": { en: "Jul", id: "Jul" },
  "month.7": { en: "Aug", id: "Agu" },
  "month.8": { en: "Sep", id: "Sep" },
  "month.9": { en: "Oct", id: "Okt" },
  "month.10": { en: "Nov", id: "Nov" },
  "month.11": { en: "Dec", id: "Des" },

  // ─── Dashboard Layout ─────────────────────────────────────
  "dash.title": { en: "Dashboard", id: "Dasbor" },
  "dash.overview": { en: "Overview", id: "Ringkasan" },
  "dash.viewSite": { en: "View Site", id: "Lihat Situs" },
  "dash.logout": { en: "Logout", id: "Keluar" },

  // ─── Dashboard Overview ───────────────────────────────────
  "dash.exp.heading": { en: "Work Experiences", id: "Pengalaman Kerja" },
  "dash.exp.add": { en: "Add Experience", id: "Tambah Pengalaman" },
  "dash.exp.empty": { en: "No work experiences yet.", id: "Belum ada pengalaman kerja." },
  "dash.exp.addFirst": { en: "+ Add your first experience", id: "+ Tambah pengalaman pertamamu" },
  "dash.proj.heading": { en: "Featured Projects", id: "Proyek Unggulan" },
  "dash.proj.add": { en: "Add Project", id: "Tambah Proyek" },
  "dash.proj.empty": { en: "No projects yet.", id: "Belum ada proyek." },
  "dash.proj.addFirst": { en: "+ Add your first project", id: "+ Tambah proyek pertamamu" },
  "dash.edit": { en: "Edit", id: "Edit" },
  "dash.delete": { en: "Delete", id: "Hapus" },

  // ─── Dashboard Forms ──────────────────────────────────────
  "dash.exp.addTitle": { en: "Add Experience", id: "Tambah Pengalaman" },
  "dash.exp.editTitle": { en: "Edit Experience", id: "Edit Pengalaman" },
  "dash.proj.addTitle": { en: "Add Project", id: "Tambah Proyek" },
  "dash.proj.editTitle": { en: "Edit Project", id: "Edit Proyek" },
  "dash.form.roleTitle": { en: "Role Title *", id: "Jabatan *" },
  "dash.form.company": { en: "Company *", id: "Perusahaan *" },
  "dash.form.location": { en: "Location", id: "Lokasi" },
  "dash.form.startDate": { en: "Start Date *", id: "Tanggal Mulai *" },
  "dash.form.endDate": {
    en: 'End Date <span class="text-outline">(leave empty for "Present")</span>',
    id: 'Tanggal Selesai <span class="text-outline">(kosongkan untuk "Sekarang")</span>',
  },
  "dash.form.description": { en: "Description", id: "Deskripsi" },
  "dash.form.descriptionReq": { en: "Description *", id: "Deskripsi *" },
  "dash.form.bulletPoints": {
    en: 'Bullet Points <span class="text-outline">(one per line)</span>',
    id: 'Poin-poin <span class="text-outline">(satu per baris)</span>',
  },
  "dash.form.tags": {
    en: 'Tags <span class="text-outline">(comma-separated)</span>',
    id: 'Tag <span class="text-outline">(pisahkan dengan koma)</span>',
  },
  "dash.form.displayOrder": {
    en: 'Display Order <span class="text-outline">(lower = shown first)</span>',
    id: 'Urutan Tampil <span class="text-outline">(lebih kecil = ditampilkan lebih dulu)</span>',
  },
  "dash.form.title": { en: "Title *", id: "Judul *" },
  "dash.form.imageUrl": { en: "Image URL", id: "URL Gambar" },
  "dash.form.liveDemo": { en: "Live Demo URL", id: "URL Demo Langsung" },
  "dash.form.sourceUrl": { en: "Source Code URL", id: "URL Kode Sumber" },
  "dash.form.saveExp": { en: "Save Experience", id: "Simpan Pengalaman" },
  "dash.form.updateExp": { en: "Update Experience", id: "Perbarui Pengalaman" },
  "dash.form.saveProj": { en: "Save Project", id: "Simpan Proyek" },
  "dash.form.updateProj": { en: "Update Project", id: "Perbarui Proyek" },
  "dash.form.cancel": { en: "Cancel", id: "Batal" },

  // ─── Dashboard Form Labels (bilingual) ────────────────────
  "dash.form.roleTitleId": { en: "Role Title (ID) *", id: "Jabatan (ID) *" },
  "dash.form.roleTitleEn": { en: "Role Title (EN)", id: "Jabatan (EN)" },
  "dash.form.companyId": { en: "Company (ID) *", id: "Perusahaan (ID) *" },
  "dash.form.companyEn": { en: "Company (EN)", id: "Perusahaan (EN)" },
  "dash.form.locationId": { en: "Location (ID)", id: "Lokasi (ID)" },
  "dash.form.locationEn": { en: "Location (EN)", id: "Lokasi (EN)" },
  "dash.form.descriptionId": { en: "Description (ID)", id: "Deskripsi (ID)" },
  "dash.form.descriptionIdReq": { en: "Description (ID) *", id: "Deskripsi (ID) *" },
  "dash.form.descriptionEn": { en: "Description (EN)", id: "Deskripsi (EN)" },
  "dash.form.bulletPointsId": {
    en: 'Bullet Points (ID) <span class="text-outline">(one per line)</span>',
    id: 'Poin-poin (ID) <span class="text-outline">(satu per baris)</span>',
  },
  "dash.form.bulletPointsEn": {
    en: 'Bullet Points (EN) <span class="text-outline">(one per line)</span>',
    id: 'Poin-poin (EN) <span class="text-outline">(satu per baris)</span>',
  },
  "dash.form.titleId": { en: "Title (ID) *", id: "Judul (ID) *" },
  "dash.form.titleEn": { en: "Title (EN)", id: "Judul (EN)" },
  "dash.form.autoTranslate": { en: "Auto-Translate ID → EN", id: "Terjemahkan Otomatis ID → EN" },
  "dash.form.translating": { en: "Translating...", id: "Menerjemahkan..." },

  // ─── Dashboard Placeholders ───────────────────────────────
  "dash.ph.expRoleId": { en: "Frontend Developer", id: "Frontend Developer" },
  "dash.ph.expRoleEn": { en: "Frontend Developer", id: "Frontend Developer" },
  "dash.ph.expCompanyId": { en: "PT. Sandbox Indonesia Juara", id: "PT. Sandbox Indonesia Juara" },
  "dash.ph.expCompanyEn": { en: "PT. Sandbox Indonesia Juara", id: "PT. Sandbox Indonesia Juara" },
  "dash.ph.expLocationId": { en: "Klaten, Indonesia", id: "Klaten, Indonesia" },
  "dash.ph.expLocationEn": { en: "Klaten, Indonesia", id: "Klaten, Indonesia" },
  "dash.ph.expDescId": {
    en: "Brief role description in Indonesian...",
    id: "Deskripsi singkat peran dan pencapaian...",
  },
  "dash.ph.expDescEn": {
    en: "Brief description of your role and achievements...",
    id: "Deskripsi peran dalam bahasa Inggris...",
  },
  "dash.ph.expBulletsId": {
    en: "Mengembangkan komponen UI responsif\nMelakukan slicing desain Figma\nBerkolaborasi dengan tim",
    id: "Mengembangkan komponen UI responsif\nMelakukan slicing desain Figma\nBerkolaborasi dengan tim",
  },
  "dash.ph.expBulletsEn": {
    en: "Developed responsive UI components\nSliced Figma designs into code\nCollaborated with the team",
    id: "Developed responsive UI components\nSliced Figma designs into code\nCollaborated with the team",
  },
  "dash.ph.projTitleId": {
    en: "Project title in Indonesian",
    id: "Judul proyek dalam bahasa Indonesia",
  },
  "dash.ph.projTitleEn": {
    en: "Project title in English",
    id: "Judul proyek dalam bahasa Inggris",
  },
  "dash.ph.projDescId": {
    en: "Project description in Indonesian...",
    id: "Deskripsi singkat proyek...",
  },
  "dash.ph.projDescEn": {
    en: "Brief project description in English...",
    id: "Deskripsi proyek dalam bahasa Inggris...",
  },
};

const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Parse YYYY-MM-DD safely without local timezone drift. */
export function parseDateParts(dateStr: string): { month: number; monthLabel: string; year: number } {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr);
  if (match) {
    const year = Number(match[1]);
    const month = Math.max(0, Math.min(11, Number(match[2]) - 1));
    return { month, monthLabel: SHORT_MONTHS[month], year };
  }
  const d = new Date(dateStr);
  const month = d.getUTCMonth();
  return { month, monthLabel: SHORT_MONTHS[month] ?? "Jan", year: d.getUTCFullYear() };
}

const memCache = new Map<string, string>();
const inFlight = new Map<string, Promise<string>>();
const CACHE_PREFIX = "i18n_en_v1:";

/** Translate Indonesian (or mixed) text to English in the browser, with localStorage caching. */
export async function translateToEn(text: string): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed || typeof window === "undefined") return text;

  const cachedMem = memCache.get(trimmed);
  if (cachedMem) return cachedMem;

  try {
    const cachedStorage = localStorage.getItem(CACHE_PREFIX + trimmed);
    if (cachedStorage) {
      memCache.set(trimmed, cachedStorage);
      return cachedStorage;
    }
  } catch {
    // Ignore storage access errors
  }

  const pending = inFlight.get(trimmed);
  if (pending) return pending;

  const task = (async () => {
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(trimmed)}`;
      const res = await fetch(url);
      if (!res.ok) return text;
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[0])) {
        const translated = data[0]
          .map((seg: unknown[]) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
          .join("")
          .trim();
        if (translated) {
          memCache.set(trimmed, translated);
          try {
            localStorage.setItem(CACHE_PREFIX + trimmed, translated);
          } catch {
            // Ignore quota errors
          }
          return translated;
        }
      }
    } catch {
      // Fallback gracefully on offline/network errors
    } finally {
      inFlight.delete(trimmed);
    }
    return text;
  })();

  inFlight.set(trimmed, task);
  return task;
}
