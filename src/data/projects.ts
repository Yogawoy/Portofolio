import type { ProjectCaseStudy } from "@/types/portfolio";

export const projects: ProjectCaseStudy[] = [
  {
    slug: "ruangwarga",
    title: "Portal Layanan Desa (RuangWarga)",
    tagline:
      "Portal layanan publik dan surat menyurat online untuk 19 desa di Kecamatan Palang, Tuban.",
    category: "Web",
    year: "2025",
    role: "Pengembang Web Full-Stack",
    stack: ["Next.js 16", "TypeScript", "Prisma", "MySQL 8.4", "Leaflet GIS"],
    thumbnail: "/images/projects/ruangwarga.webp",
    summary:
      "Memudahkan warga mengurus surat desa secara online dengan pembagian hak akses bertingkat, peta wilayah interaktif, dan cetak PDF otomatis.",
    overview:
      "RuangWarga adalah portal layanan publik untuk 19 desa di Kecamatan Palang, Tuban. Warga dapat mengajukan surat secara online, memantau proses persetujuan dari perangkat desa, dan melihat peta wilayah desa secara interaktif tanpa harus bolak-balik mengurus berkas manual.",
    features: [
      "Alur pengajuan hingga persetujuan surat 5 langkah dari warga ke petugas desa.",
      "Cetak dokumen surat resmi dalam format PDF otomatis langsung dari sistem.",
      "Peta wilayah interaktif untuk melihat batas dan titik layanan di 19 desa.",
      "Pembagian hak akses bertingkat agar warga, petugas desa, dan admin kecamatan memiliki akses yang sesuai.",
    ],
    repoUrl: "https://github.com/Yogawoy/E-Gov-Pelayanan-Publik",
    featured: true,
  },
  {
    slug: "smart-finance-mobile",
    title: "Aplikasi Keuangan HP (Mobile-FinAi)",
    tagline:
      "Aplikasi pencatat keuangan di Android dan iOS dengan perkiraan arus kas dan skor kesehatan keuangan.",
    category: "Mobile",
    year: "2025",
    role: "Pengembang Aplikasi HP & Server",
    stack: [
      "React Native Expo",
      "TypeScript",
      "Express 5",
      "Neon PostgreSQL",
      "Gemini API",
    ],
    thumbnail: "/images/projects/smart-finance-mobile.webp",
    summary:
      "Aplikasi Android/iOS dengan panduan atur anggaran 4 langkah, perkiraan arus kas, dan penilaian kesehatan keuangan dengan rumus yang konsisten.",
    overview:
      "Mobile-FinAi adalah aplikasi pengelola keuangan pribadi untuk Android dan iOS yang terhubung ke server data terpusat. Pengguna dapat mencatat pemasukan dan pengeluaran harian, menyusun rencana anggaran dalam 4 langkah mudah, melihat perkiraan arus kas, dan memantau skor kesehatan keuangannya.",
    features: [
      "Pencatatan transaksi harian otomatis dengan bantuan AI.",
      "Panduan atur anggaran 4 langkah untuk pembagian pos belanja dan target tabungan.",
      "Perkiraan arus kas dan penilaian kesehatan keuangan dengan rumus yang konsisten.",
      "Penyimpanan data aman di server data terpusat agar sinkron di perangkat Android dan iOS.",
    ],
    repoUrl: "https://github.com/Yogawoy/Mobile-FinAi",
    liveUrl: "https://smart-finance-api.vercel.app",
    featured: true,
  },
  {
    slug: "finai-research",
    title: "Asisten Keuangan Web (FINAI)",
    tagline:
      "Aplikasi web pengatur keuangan pribadi yang bisa membaca catatan transaksi dari kalimat sehari-hari.",
    category: "Data & AI",
    year: "2025",
    role: "Pengembang Web & Integrasi AI",
    stack: ["Next.js 16", "React 19", "Prisma", "Groq API", "Modified SAW"],
    thumbnail: "/images/projects/finai-research.webp",
    summary:
      "Aplikasi keuangan web dengan pencatatan otomatis dari kalimat sehari-hari, pantauan target tabungan, dan asisten tanya jawab AI.",
    overview:
      "FINAI adalah aplikasi web pengatur keuangan pribadi yang memudahkan pengguna mencatat pengeluaran cukup dengan mengetik kalimat bahasa Indonesia sehari-hari. Pengguna dapat mengatur anggaran, memantau progres target tabungan, serta bertanya langsung ke asisten AI mengenai kondisi keuangannya.",
    features: [
      "Pencatatan transaksi otomatis dari kalimat sehari-hari yang langsung dipahami oleh AI.",
      "Ringkasan saldo, pengeluaran mingguan, dan progres target tabungan dalam satu layar.",
      "Penilaian kondisi keuangan dengan rumus yang konsisten tanpa perlu menghitung manual.",
      "Asisten AI interaktif untuk menjawab pertanyaan seputar kebiasaan belanja pengguna.",
    ],
    repoUrl: "https://github.com/Yogawoy/FINAI",
    liveUrl: "https://finai-fawn-omega.vercel.app",
    featured: true,
  },
];
