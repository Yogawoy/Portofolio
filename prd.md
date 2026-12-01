# PRD.md: Personal Portfolio Website

**Product Owner:** Mohammad Yoga Saputra  
**Version:** 1.0  
**Primary UI Language:** Bahasa Indonesia (untuk seluruh antarmuka, metadata, dan konten Tahap 1–5)  
**Design Reference:** `DESIGN.md` (Editorial Monochrome 60-30-10 + `#D9541E` `CTA + Kata Kunci`, `Newsreader` + `Inter`)  
**Target Stack:** Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide React  

## 1. Product Vision & Objectives

Membangun website portofolio profesional bergaya editorial yang memposisikan Mohammad Yoga Saputra sebagai Full-Stack Software Engineer dan mahasiswa Sistem Informasi dengan rekam jejak proyek produksi nyata.

**Tujuan Utama:**
* Memberikan impresi pertama yang tegas dan berwibawa dalam 30 detik pertama pada halaman **Home** (mengikuti tata letak referensi secara presisi).
* Menyajikan bukti kemampuan rekayasa perangkat lunak secara terstruktur melalui studi kasus mendalam (**Projects**), bukan sekadar galeri screenshot.
* Menawarkan layanan kolaborasi dan pengembangan sistem secara jelas dan profesional (**Services**) bagi klien maupun tim engineering.
* Memudahkan recruiter dan klien untuk mengenal latar belakang (**About**) serta langsung menghubungi (**Contact**).

## 2. Target Audience

| Segmen Audiens | Kebutuhan Utama | Halaman Paling Relevan |
| :--- | :--- | :--- |
| **Tech Recruiter & Engineering Lead** | Memverifikasi kualitas kode, arsitektur sistem, tech stack nyata, dan mengunduh CV. | `/`, `/projects/[slug]`, `/about` |
| **Klien Freelance & Founder** | Memahami layanan yang ditawarkan, alur kerja, contoh hasil nyata, dan cara mulai diskusi proyek. | `/`, `/services`, `/projects`, `/contact` |
| **Kolaborator Akademik / Riset** | Melihat ketelitian metodologi, pengujian sistem, dan kontribusi riset terapan. | `/projects/[slug]`, `/about` |

## 3. Information Architecture & Sitemap

Portofolio terdiri dari **5 menu navigasi utama** yang konsisten di seluruh halaman plus **1 rute dinamis** untuk detail studi kasus:

| Rute | Menu Navbar | Tujuan & Struktur Halaman |
| :--- | :--- | :--- |
| `/` | `Home` | **Tata letak 1:1 sesuai gambar referensi:** Navbar -> Hero Card (`#F0EEE9`) + Pop-Out B&W Portrait + Kartu Status Gelap + 3 Metrik Nyata -> Tech Stack Marquee Monokrom -> Section Bawah Rata Tengah (Badge + Headline Serif + Subcopy + Grid Sorotan/Proyek Unggulan) -> Closing CTA & Footer. |
| `/about` | `About` | Split 2 kolom bio + tombol `Download CV` -> Indeks Pengalaman & Organisasi (`1px` rows: Sistem Informasi UTM, BPH Organisasi Kampus, Riset) -> Matriks Tech Stack terkelompok (Frontend, Backend & API, Database & Cloud, Mobile & Data). |
| `/projects` | `Projects` | Header editorial -> Filter kategori (`All`, `Web`, `Mobile`, `Data & AI`) dengan indikator aktif `#D9541E` -> Grid 2 kolom kartu studi kasus. |
| `/projects/[slug]` | *(dinamis)* | Halaman detail studi kasus satu kolom bergaya editorial: Metadata Header (Role, Year, Stack, Links) -> Problem & Context -> Architecture & Technical Decisions -> Key Engineering Highlights -> Verification & Results -> Navigasi Proyek Berikutnya. |
| `/services` | `Services` | Header layanan -> 3 Pilar Layanan Inti (*Full-Stack Web Systems*, *Cross-Platform Mobile & Cloud APIs*, *Data Systems & AI Integration*) -> 4 Tahap Alur Kerja (*Discovery*, *Architecture*, *Engineering*, *QA & Handover*) -> FAQ Kolaborasi Ringkas -> CTA ke `/contact`. |
| `/contact` | `Contact` | Layout 2 kolom: Kiri (status ketersediaan, tombol **Copy Email** sekali klik, link GitHub & LinkedIn); Kanan (form kontak ringkas dalam card `#F0EEE9`: Nama, Email, Jenis Kebutuhan, Pesan, tombol kirim `#D9541E`). |

## 4. Functional Requirements per Page

### 4.1 Home (`/`) - Exact Reference Layout Parity
* **Navbar:** Sticky `72px`, logo `Yoga.` (titik `#D9541E`) di kiri, 5 menu tepat di tengah (`Home`, `About`, `Projects`, `Services`, `Contact`), dan tombol pill gelap `#181715` (`Let's talk ↗`) di kanan menuju `/contact`. Pada layar mobile berubah menjadi menu drawer bersih dengan touch target minimal `44px`.
* **Hero Card (`rounded-3xl`, `#F0EEE9`):**
  * **Kolom Kiri:**
    * Headline Serif 2 baris dengan kata kunci terakhir berwarna `#D9541E` (contoh: *"Building reliable systems, **clearly.**"*).
    * Subcopy maksimal 2 baris (`#57534E`).
    * Dua tombol sejajar: Primary `#D9541E` (`View projects` -> `/projects`) dan Secondary `#F8F7F4` berborder `#E3DFD7` (`Get in touch` -> `/contact`).
    * Tiga kolom metrik nyata di bagian bawah (`4+ Systems`, `Full-Stack`, `98.6%` beserta label ringkasnya).
  * **Kolom Kanan:**
    * Foto portrait B&W tanpa latar belakang (`PNG`/`WebP`) dengan posisi *pop-out* keluar batas atas Hero Card di desktop.
    * Kartu overlay gelap solid (`#181715`, border tipis) di pojok kanan bawah berisi status *"Available for projects"*, subteks singkat, dan tombol kotak panah `↗` berwarna `#D9541E` menuju `/contact`.
* **Tech Stack Strip:** Marquee/barisan logo monokrom di bawah Hero Card dengan efek fade di sisi kiri dan kanan (`Next.js`, `TypeScript`, `React Native`, `Tailwind CSS`, `Prisma`, `MySQL`, `PostgreSQL`, `Flask`, `Express`).
* **Section Bawah (Posisi `Benefits` pada Referensi):**
  * Badge pill kecil rata tengah, headline Serif rata tengah, dan subteks 2 baris rata tengah.
  * Diikuti pratinjau 3 proyek unggulan (*Selected Work*) dengan tautan `View all projects ↗` dan ringkasan 3 pilar layanan sebelum footer penutup.

### 4.2 Projects (`/projects` & `/projects/[slug]`)
* Filter kategori berbasis client state dengan animasi indikator `layoutId` (Framer Motion) tanpa reload halaman.
* Setiap rute `/projects/[slug]` di-generate secara statis (`generateStaticParams`) dari sumber data terstruktur `src/data/projects.ts`.
* Wajib mendukung tombol kembali (`← Back to projects`), tampilan tabel evaluasi teknis rata kiri (`text-left`), dan tautan eksternal GitHub / Live Demo (disembunyikan otomatis jika proyek belum memiliki demo publik).

### 4.3 Services (`/services`)
* Menampilkan 3 layanan utama secara terstruktur, masing-masing memuat: cakupan pekerjaan, contoh deliverables, dan stack utama yang digunakan:
  1. **Full-Stack Web Applications:** Sistem informasi, dashboard operasional, portal publik, RBAC berlapis, dan integrasi database relasional (`Next.js`, `TypeScript`, `Prisma`, `MySQL`/`PostgreSQL`, `Flask`).
  2. **Cross-Platform Mobile & Cloud APIs:** Aplikasi mobile iOS/Android dengan arsitektur REST API terpisah dan database cloud (`React Native Expo`, `Express`, `PostgreSQL`).
  3. **Data Systems, Forecasting & AI Integration:** Integrasi NLP/LLM terstruktur, sistem pendukung keputusan (SAW), serta dashboard analitik berbasis data nyata (`Python`, `Gemini/Groq API`, `SQL`).
* Menyertakan alur kerja 4 tahap (*01 Discovery -> 02 Architecture -> 03 Engineering -> 04 Verification & Handover*) agar klien memahami standar kerja yang terukur.

### 4.4 About (`/about`)
* Ringkasan profil profesional, latar belakang Sistem Informasi di Universitas Trunojoyo Madura, serta peran koordinasi tim (BPH organisasi kampus).
* Tombol unduh CV (`[Path CV PDF]`) yang langsung membuka atau mengunduh dokumen PDF.
* Daftar tech stack dikelompokkan berdasarkan peran agar mudah dipindai recruiter.

### 4.5 Contact (`/contact`)
* Fitur **Copy Email** sekali klik dengan feedback teks singkat (`Copied`) tanpa alert popup browser.
* Form kontak dengan validasi input (Nama, Email valid, Kategori: *Internship / Job*, *Web/Mobile Project*, *Consultation*, dan Pesan minimal 10 karakter).
* Pengiriman form menggunakan Next.js Server Action atau layanan email API (seperti Resend / Formspree) dengan state `idle`, `submitting`, `success`, dan `error`.

## 5. Initial Content Inventory (Real Projects)

Seluruh konten proyek awal menggunakan data proyek nyata tanpa metrik fiktif:

| Slug | Judul | Kategori | Sorotan Teknis Utama |
| :--- | :--- | :--- | :--- |
| `ruangwarga` | **RuangWarga** | Web | Portal e-government 19 desa Kecamatan Palang, Tuban (`Next.js 16`, `Prisma`, `MySQL 8.4`, `Leaflet GIS`, 3-layer RBAC, alur surat 5 langkah, native PDF 1.4 generator). |
| `smart-finance-mobile` | **Smart Finance Mobile** | Mobile | Aplikasi keuangan personal cross-platform (`React Native Expo`, `Express 5`, `Neon PostgreSQL`, `Gemini API`, 4-step blueprint setup, prediksi arus kas, skor kesehatan finansial Modified SAW). |
| `kosmanage` | **KosManage** | Web | Aplikasi manajemen kos dual-portal Pemilik dan Penghuni (`Python Flask`, `SQLAlchemy`, `MySQL`, `Bootstrap 5.3`, alur tagihan dan verifikasi bukti pembayaran). |
| `finai-research` | **FINAI Decision & NLP Study** | Data & AI | Riset evaluasi ekstraksi transaksi NLP pada 220 kalimat bahasa Indonesia (`98.6%` intent accuracy) dan mesin skor SAW deterministik yang menurunkan error aritmatika LLM dari `5.0%` menjadi `0%` pada 40 skenario uji. |

**Aset & Informasi yang Perlu Dilengkapi Pemilik Sebelum Rilis:**
* `[Portrait Asset]`: Foto portrait B&W tanpa background (`public/images/portrait-bw.webp`).
* `[Project Screenshots]`: Tangkapan layar resolusi tinggi 16:10 untuk tiap proyek (`public/images/projects/*.webp`).
* `[Contact Details]`: Alamat email profesional, tautan GitHub, tautan LinkedIn, dan file CV (`public/cv/CV_Mohammad_Yoga_Saputra.pdf`).

## 6. Technical Architecture & Folder Structure

Arsitektur mengutamakan performa statis maksimal (SSG) dengan struktur data TypeScript yang mudah diperbarui tanpa perlu CMS atau database eksternal pada versi 1.0.

```text
src/
├── app/
│   ├── layout.tsx                 # Root layout, Google Fonts (Newsreader + Inter), Navbar & Footer
│   ├── globals.css                # Tailwind v4 @theme & CSS variables dari DESIGN.md
│   ├── page.tsx                   # Home (1:1 reference layout parity)
│   ├── about/
│   │   └── page.tsx               # About, Experience Index, Tech Matrix, Download CV
│   ├── projects/
│   │   ├── page.tsx               # Projects archive dengan filter kategori
│   │   └── [slug]/
│   │       └── page.tsx           # Dynamic Case Study page (generateStaticParams)
│   ├── services/
│   │   └── page.tsx               # Services, 4-Step Process, FAQ, CTA
│   └── contact/
│       └── page.tsx               # Copy Email + Contact Form
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── TechStackMarquee.tsx
│   │   └── HomeHighlights.tsx
│   ├── projects/
│   │   ├── ProjectGrid.tsx
│   │   └── ProjectCard.tsx
│   └── contact/
│       └── ContactForm.tsx
├── data/
│   ├── projects.ts                # Data lengkap 4 studi kasus
│   ├── services.ts                # Data 3 pilar layanan & 4 tahap proses
│   └── profile.ts                 # Bio, pengalaman, tech stack, tautan sosial
└── types/
    └── portfolio.ts               # TypeScript interfaces
```

### Core TypeScript Interfaces (`src/types/portfolio.ts`)

```ts
export type ProjectCategory = "Web" | "Mobile" | "Data & AI";

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  role: string;
  stack: string[];
  thumbnail: string;
  summary: string;
  problem: string;
  architecture: string[];
  highlights: string[];
  verification: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}
```

## 7. Phased Implementation Roadmap

Dibagi menjadi 5 tahap berurutan agar setiap tahap bisa ditinjau sebelum lanjut ke tahap berikutnya:

| Tahap | Fokus Pekerjaan | Output Verifikasi |
| :--- | :--- | :--- |
| **Tahap 1** | Setup Next.js + Tailwind v4, konfigurasi font `Newsreader` + `Inter`, token CSS dari `DESIGN.md`, `Navbar`, dan `Footer`. | Shell aplikasi berjalan bersih di desktop & mobile tanpa error TypeScript. |
| **Tahap 2** | Implementasi halaman **Home (`/`)** sesuai tata letak 1:1 gambar referensi (Hero Card, Pop-Out Portrait, Dark Overlay Card, Tech Stack Marquee, Section Bawah). | Verifikasi visual desktop (`1440px`) dan mobile (`390px`) selaras dengan referensi & `DESIGN.md`. |
| **Tahap 3** | Pembuatan data `src/data/projects.ts`, halaman `/projects` (filter `layoutId`), dan halaman dinamis `/projects/[slug]`. | Seluruh 4 studi kasus terbuka mulus tanpa broken link atau overflow tabel. |
| **Tahap 4** | Implementasi halaman `/services`, `/about`, dan `/contact` (Copy Email + validasi form kontak). | Alur navigasi 5 menu lengkap dan interaksi form berjalan sesuai state. |
| **Tahap 5** | Optimasi SEO (`generateMetadata`, OpenGraph), audit kontras WCAG AA, `tsc --noEmit`, dan `npm run build`. | Build produksi sukses bersih dengan skor performa dan aksesibilitas tinggi. |

## 8. Non-Functional Requirements & Acceptance Criteria

* **Visual & Anti-Slop Compliance:** Mematuhi seluruh aturan `DESIGN.md` (palet 60-30-10 `#F8F7F4` / `#181715` / `#D9541E`, tanpa emoji, tanpa gradasi neon, tanpa titik status berwarna, tabel rata kiri).
* **Accessibility:** Kontras teks memenuhi WCAG AA (gunakan `#B84314` untuk tautan teks kecil di atas kanvas terang), seluruh elemen klik minimal `44px`, dan animasi menghormati `prefers-reduced-motion`.
* **Performance:** Gambar menggunakan `next/image` dengan format WebP dan `priority` pada foto portrait Hero; seluruh halaman utama di-render secara statis untuk waktu muat cepat.
* **Build Gate:** Wajib lolos `npx tsc --noEmit`, `npm run lint`, dan `npm run build` sebelum rilis.
