# DESIGN.md: Portfolio Design System

**Owner:** Mohammad Yoga Saputra  
**Visual Direction:** Editorial Minimalist Monochrome + Bold 10% Accent (`CTA + Kata Kunci`)  
**Target Stack:** Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion  

## 1. Visual Philosophy

Desain portofolio ini mengadopsi estetika editorial modern yang tenang, terstruktur, dan berfokus pada konten teknis nyata. Permukaan terang bernuansa hangat (60%) dan tipografi charcoal gelap (30%) menciptakan panggung monokrom yang bersih, sehingga satu warna aksen berani `#D9541E` (10%) langsung menjadi penuntun fokus visual tanpa terasa ramai.

Prinsip inti:
* **Editorial Contrast:** Memadukan headline Serif klasik berjarak huruf rapat dengan elemen UI Sans-serif yang tajam.
* **Depth Without Noise:** Membedakan hirarki ruang lewat perbedaan nada permukaan (`#F8F7F4` ke `#F0EEE9`), border tipis `1px`, dan efek foto portrait B&W *pop-out* yang sedikit melewati batas atas hero card.
* **Authentic Engineering Content:** Hanya menampilkan proyek, metrik, dan riset nyata tanpa angka pajangan atau komponen dekoratif kosong.

## 2. Color System (60-30-10 Rule)

Seluruh warna netral menggunakan *warm undertone* agar selaras dengan aksen oranye-terracotta `#D9541E`.

| Proporsi | Token | Hex | Peran & Pemakaian |
| :--- | :--- | :--- | :--- |
| **60%** | `--bg-canvas` | `#F8F7F4` | Latar belakang utama halaman (*warm off-white*) |
| **60%** | `--bg-surface` | `#F0EEE9` | Permukaan Hero Card, kartu studi kasus, dan blok sekunder |
| **60%** | `--bg-elevated` | `#FFFFFF` | Kartu interaktif yang membutuhkan elevasi ekstra di atas kanvas |
| **60%** | `--border-subtle` | `#E3DFD7` | Border `1px` pembatas antar kartu, input, dan divider halus |
| **30%** | `--ink-primary` | `#181715` | Headline serif, navigasi aktif, tombol navbar, dan blok kartu gelap |
| **30%** | `--ink-secondary` | `#57534E` | Paragraf utama, deskripsi proyek, dan label statistik |
| **30%** | `--ink-muted` | `#78716C` | Metadata tanggal, caption kecil, dan teks pasif |
| **10%** | `--accent-primary` | `#D9541E` | Tombol CTA utama, kata kunci penekanan di Hero, ikon panah aksi |
| **10%** | `--accent-hover` | `#B84314` | State hover CTA dan tautan teks kecil (kontras > 5.4:1, lolos WCAG AA) |
| **10%** | `--accent-tint` | `#FDF1EC` | Latar lembut untuk tag kategori/highlight (dipadu teks `#B84314`) |

### Penempatan Aksen (`CTA + Kata Kunci`)
1. **Kata terakhir di Headline Hero:** Menggunakan `--accent-primary` (`#D9541E`) agar identitas warna langsung terbaca di layar pertama.
2. **Primary CTA Hero (`View projects`):** Latar `--accent-primary` dengan teks `#FFFFFF` (`font-semibold`) dan hover `--accent-hover`.
3. **Navbar CTA (`Let's talk`):** Tetap menggunakan `--ink-primary` (`#181715`) agar tidak berebut perhatian dengan CTA utama di Hero.
4. **Kartu Status Gelap:** Permukaan solid `--ink-primary` (`#181715`) dengan tombol ikon panah `↗` berwarna `--accent-primary`.

### CSS Variables & Tailwind v4 Theme

```css
:root {
  --bg-canvas: #F8F7F4;
  --bg-surface: #F0EEE9;
  --bg-elevated: #FFFFFF;
  --border-subtle: #E3DFD7;

  --ink-primary: #181715;
  --ink-secondary: #57534E;
  --ink-muted: #78716C;

  --accent-primary: #D9541E;
  --accent-hover: #B84314;
  --accent-tint: #FDF1EC;

  --shadow-card: 0 1px 3px rgba(24, 23, 21, 0.05), 0 8px 24px -6px rgba(24, 23, 21, 0.06);
}
```

## 3. Typography System

Mempertahankan karakter editorial referensi menggunakan dua keluarga font dari `next/font/google`:

* **Display & Headings (Serif):** `Newsreader` (optical size aktif, bobot `400` dan `500`, termasuk *italic* bila diperlukan).
* **Body & UI Controls (Sans-serif):** `Inter` (bobot `400`, `500`, `600`).
* **Code & Technical Identifiers (Monospace):** `JetBrains Mono` (opsional, khusus untuk tag versi, metrik tabel, atau cuplikan arsitektur).

| Level | Font | Desktop Size | Mobile Size | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Headline** | Newsreader | `56px`–`64px` | `38px`–`44px` | `400` / `500` | `1.06` | `-0.025em` |
| **Section Title** | Newsreader | `36px`–`42px` | `28px`–`32px` | `400` / `500` | `1.12` | `-0.02em` |
| **Card Title** | Newsreader | `24px`–`26px` | `22px` | `500` | `1.20` | `-0.015em` |
| **Body Copy** | Inter | `16px` | `15px` | `400` | `1.60` | `0` |
| **UI Button / Nav** | Inter | `14px` | `14px` | `500` / `600` | `1.00` | `-0.005em` |
| **Caption / Label** | Inter | `12px`–`13px` | `12px` | `500` | `1.40` | `0.02em` |

**Aturan Tipografi:**
* Jangan gunakan bobot `700` (Bold) pada font Serif agar rasa majalah editorial tetap terjaga.
* Gunakan `font-variant-numeric: tabular-nums` pada angka metrik, tahun, dan tabel evaluasi teknis.

## 4. Layout, Spacing, & Elevation

* **Container Max-Width:** `1160px`–`1200px` dengan padding horizontal `24px` (mobile) dan `40px` (desktop).
* **Vertical Rhythm:** Jarak antar section utama `96px`–`120px` (desktop) dan `64px`–`72px` (mobile).
* **Border Radius Scale:**
  * Hero Card & Contact Dark Block: `24px` (`rounded-3xl`)
  * Project Cards & Overlay Card: `16px` (`rounded-2xl`)
  * Buttons & Inputs: `10px` (`rounded-xl`) untuk tombol persegi membulat, `9999px` khusus pill CTA navbar (`Let's talk`)
  * Category & Tech Stack Tags: `6px` (`rounded-md`) dengan border `1px`
* **Elevation:** Permukaan kartu mengandalkan kontras warna (`#F0EEE9` atau `#FFFFFF` di atas `#F8F7F4`), border `1px solid #E3DFD7`, dan shadow lembut berlapis (`--shadow-card`).
* **Touch Targets:** Semua tombol, tautan navigasi, dan kontrol interaktif minimal `44px` pada tinggi area klik/sentuh.

## 5. Core Component Specifications

### A. Navbar
* Tinggi `72px`, sticky dengan latar `rgba(248, 247, 244, 0.9)` dan border bawah `1px solid #E3DFD7` yang baru muncul saat halaman di-scroll.
* Struktur 3 kolom: Logo teks `Yoga.` (titik berwarna `#D9541E`) di kiri, tautan menu di tengah, tombol gelap `Let's talk ↗` di kanan.

### B. Hero Card & Pop-Out Portrait
* Grid 2 kolom di desktop (`1.25fr 0.95fr`), tumpuk vertikal rapi di mobile.
* Sisi kiri: Headline Newsreader (kata kunci terakhir `#D9541E`), subcopy maksimal 2 baris, grup 2 tombol (`View projects` + `Get in touch`), dan 3 kolom sorotan nyata di bagian bawah.
* Sisi kanan: Foto portrait B&W tanpa latar belakang (`PNG`/`WebP` transparan) diposisikan dengan `negative top margin` (`-28px` sampai `-40px` di desktop) agar bagian kepala sedikit melewati tepi atas Hero Card.
* Pojok kanan bawah foto: Kartu status gelap solid (`#181715`) dengan border halus `1px solid rgba(255, 255, 255, 0.12)` dan tombol panah persegi `#D9541E` (`36px x 36px`).

### C. Tech Stack Strip
* Diletakkan langsung di bawah Hero Card dengan padding vertikal `32px`.
* Barisan logo/teks monokrom (`#78716C`, hover `#181715`) dengan *CSS mask-image* gradient transparan di ujung kiri dan kanan.

### D. Case Study Card
* Layout bersih dengan preview visual di atas atau sisi samping (aspek rasio 16:10, tanpa distorsi), diikuti tag kategori (`6px` radius, `1px` border), judul Serif, ringkasan masalah dan hasil (maksimal 2–3 baris), daftar tech stack, serta tautan `Read case study ↗` (hover `#B84314`).

### E. Data Tables (Khusus Halaman Detail Studi Kasus / Riset)
* Seluruh header dan sel teks rata kiri (`text-left`).
* Baris header menggunakan latar `#F0EEE9` dengan border bawah `1px solid #E3DFD7`.

## 6. Motion & Micro-Interactions

* **Easing Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` dengan durasi cepat `200ms`–`320ms`.
* **Scroll Reveal:** Transisi `opacity: 0 -> 1` dan `translateY: 12px -> 0` satu kali saat masuk viewport (`viewport={{ once: true }}`).
* **Hover States:** Pergeseran ikon panah `↗` sebesar `2px` ke kanan-atas dan perubahan warna tegas dari `#D9541E` ke `#B84314`.
* **Tab / Filter Indicator:** Menggunakan `layoutId` Framer Motion yang halus pada filter kategori proyek.
* **Larangan Animasi:** Tanpa efek *floating* terus-menerus, tanpa *bounce* berlebihan, dan wajib menghormati `prefers-reduced-motion`.

## 7. Anti-Slop & Accessibility Guardrails

* **Contrast Rule:** `#D9541E` pada teks putih memiliki kontras ~4.0:1 (aman untuk tombol berteks `font-semibold` dan headline besar). Untuk tautan teks reguler berukuran `14px`–`16px` di atas latar terang, wajib gunakan `#B84314` (kontras ~5.4:1, memenuhi WCAG AA).
* **Zero Visual Clutter:** Dilarang menggunakan emoji, gradasi neon, warna ungu dekoratif, glassmorphism buram berlebihan, titik status berwarna (`●`), atau metrik/badge notifikasi palsu.
* **Clean Typography:** Gunakan tanda baca standar (hindari penggunaan *em dash* berlebihan dalam UI copy).
