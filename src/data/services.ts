import type { ServiceOffering } from "@/types/portfolio";

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export const services: ServiceOffering[] = [
  {
    id: "fullstack-web",
    number: "01",
    title: "Pembuatan Website & Sistem Informasi",
    summary:
      "Membangun portal layanan, sistem informasi, dan dashboard kerja dengan pembagian hak akses bertingkat serta penyimpanan data yang rapi.",
    deliverables: [
      "Perancangan database yang rapi dan aman",
      "Pembagian hak akses berbeda untuk admin, petugas, dan pengguna",
      "Website siap pakai yang cepat dan mudah dikelola",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL"],
  },
  {
    id: "mobile-cloud-apis",
    number: "02",
    title: "Pembuatan Aplikasi HP & Server Data",
    summary:
      "Membangun aplikasi Android dan iOS yang terhubung ke server data terpusat agar data pengguna selalu sinkron dan aman.",
    deliverables: [
      "Aplikasi Android dan iOS dalam satu basis kode",
      "Server data terpusat dengan validasi input yang aman",
      "Pengaturan penyimpanan data cloud siap rilis",
    ],
    stack: ["React Native Expo", "Express", "PostgreSQL"],
  },
  {
    id: "data-ai-systems",
    number: "03",
    title: "Otomasi Data & Integrasi Asisten AI",
    summary:
      "Menghubungkan asisten AI untuk membaca teks atau data secara otomatis, dipadukan dengan perhitungan sistem yang konsisten.",
    deliverables: [
      "Pembacaan teks dan pengelompokan data otomatis oleh AI",
      "Sistem perhitungan dan penilaian dengan rumus yang konsisten",
      "Pengujian ketepatan hasil sebelum sistem digunakan",
    ],
    stack: ["Python", "Gemini API", "SQL"],
  },
];

export const workflowSteps: WorkflowStep[] = [
  {
    step: "01",
    title: "Pahami Kebutuhan",
    description: "Mendiskusikan tujuan, alur kerja, dan batasan sistem.",
  },
  {
    step: "02",
    title: "Rancang Sistem",
    description: "Menyusun struktur data, alur pengguna, dan tampilan awal.",
  },
  {
    step: "03",
    title: "Bangun Aplikasi",
    description: "Mengerjakan tampilan dan server sistem secara bertahap.",
  },
  {
    step: "04",
    title: "Uji & Serah Terima",
    description: "Memastikan fitur berjalan lancar, siap pakai, dan terdokumentasi.",
  },
];
