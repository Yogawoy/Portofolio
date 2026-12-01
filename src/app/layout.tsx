import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mohammad Yoga Saputra | Full-Stack Software Engineer",
    template: "%s | Mohammad Yoga Saputra",
  },
  description:
    "Portofolio Mohammad Yoga Saputra, Full-Stack Software Engineer dan Mahasiswa semester 6 Program Studi S1 Sistem Informasi, Universitas Trunojoyo Madura.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${newsreader.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#181715] font-sans selection:bg-[#FDF1EC] selection:text-[#B84314]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
