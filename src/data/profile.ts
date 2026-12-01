import type { ExperienceItem } from "@/types/portfolio";

export interface ProfileMetric {
  value: string;
  label: string;
}

export interface TechStackGroup {
  category: string;
  items: string[];
}

export const profile = {
  name: "Mohammad Yoga Saputra",
  shortName: "Yoga",
  role: "Full-Stack Software Engineer",
  education:
    "Mahasiswa Semester 6 S1 Sistem Informasi, Universitas Trunojoyo Madura",
  location: "Palang, Tuban, Jawa Timur, Indonesia",
  availability: "Tersedia untuk proyek",
  availabilityNote: "Terbuka untuk pembuatan website, aplikasi HP, dan kerja sama.",
  email: "mohammadyogasaputra58@gmail.com",
  phone: "089687019869",
  whatsappUrl: "https://wa.me/6289687019869",
  githubUrl: "https://github.com/Yogawoy",
  linkedinUrl: "https://linkedin.com",
  cvPath: "/cv/CV_Mohammad_Yoga_Saputra.pdf",
  portraitPath: "/images/portrait-bw.webp",
  heroMetrics: [
    { value: "3 Proyek Inti", label: "Aplikasi Web, HP & AI" },
    { value: "Full-Stack", label: "Tampilan & Server Data" },
  ] satisfies ProfileMetric[],
  marqueeStack: [
    "Next.js",
    "TypeScript",
    "React Native",
    "Tailwind CSS",
    "Prisma",
    "MySQL",
    "PostgreSQL",
    "Flask",
    "Express",
  ],
  techMatrix: [
    {
      category: "Tampilan Web & Aplikasi HP",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "PHP",
        "Next.js",
        "React Native Expo",
        "Tailwind CSS",
      ],
    },
    {
      category: "Server Data & Perancangan Alur",
      items: [
        "Express 5",
        "Python Flask",
        "Prisma",
        "SQLAlchemy",
        "REST API",
        "UML",
        "Use Case Diagram",
        "Activity Diagram",
      ],
    },
    {
      category: "Penyimpanan Data (Database)",
      items: [
        "MySQL",
        "MySQL 8.4",
        "PostgreSQL",
        "Neon PostgreSQL",
        "Leaflet GIS",
      ],
    },
    {
      category: "Otomasi & Asisten AI",
      items: ["Python", "Gemini API", "Groq API", "Modified SAW"],
    },
  ] satisfies TechStackGroup[],
  experiences: [
    {
      id: "ukmft-itc-waketu",
      period: "2026",
      role: "Wakil Ketua Umum",
      organization: "UKMFT - Information Technology Center (ITC)",
      summary:
        "Membantu Ketua Umum mengoordinasikan program kerja, komunikasi antar divisi, dan menjaga kegiatan organisasi berjalan sesuai tujuan.",
      highlights: [],
    },
    {
      id: "ukmft-itc-pk",
      period: "2025",
      role: "Staff Divisi P&K",
      organization: "UKMFT - Information Technology Center (ITC)",
      summary:
        "Mendukung pengembangan akademik dan menyusun materi belajar teknologi bagi anggota organisasi.",
      highlights: [],
    },
    {
      id: "utm-is",
      period: "2024 - Sekarang",
      role: "S1 Sistem Informasi (Semester 6)",
      organization: "Universitas Trunojoyo Madura",
      summary:
        "Mendalami perancangan alur sistem, pengelolaan database, serta pembuatan website, aplikasi HP, dan integrasi AI.",
      highlights: [],
    },
    {
      id: "s2-computer-pkl",
      period: "2022 - 2023",
      role: "Praktik Kerja Lapangan (PKL)",
      organization: "S2 Computer",
      summary:
        "Melayani pelanggan, servis dasar laptop dan printer, perbaikan ringan, serta instalasi sistem operasi dan aplikasi.",
      highlights: [],
    },
    {
      id: "smkn-palang-rpl",
      period: "2021 - 2024",
      role: "Rekayasa Perangkat Lunak (RPL)",
      organization: "SMK Negeri Palang",
      summary:
        "Mempelajari dasar pembuatan website (HTML, CSS, PHP, JavaScript) dan pengelolaan database MySQL.",
      highlights: [],
    },
  ] satisfies ExperienceItem[],
};
