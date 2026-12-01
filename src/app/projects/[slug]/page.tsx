import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  StoryItem,
  StoryReveal,
  StoryStagger,
} from "@/components/motion/StoryReveal";
import { projects } from "@/data/projects";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Proyek Tidak Ditemukan",
    };
  }

  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const thumbnailPath = path.join(
    process.cwd(),
    "public",
    project.thumbnail.replace(/^\//, "")
  );
  const hasScreenshot = fs.existsSync(thumbnailPath);

  return (
    <article className="mx-auto w-full max-w-[1200px] px-6 py-8 md:px-10 md:py-12">
      {/* 1. Tautan Kembali */}
      <div className="pb-4">
        <Link
          href="/#proyek"
          className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-accent-hover transition-colors hover:text-[#D9541E] hover:underline underline-offset-4"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          <span>Kembali ke proyek</span>
        </Link>
      </div>

      {/* 2. Case Study Hero Card */}
      <StoryReveal>
      <header className="rounded-3xl border border-border-subtle bg-[linear-gradient(145deg,#F5F3EE_0%,#EFECE6_55%,#E8E4DC_100%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),var(--shadow-card)] sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* Kiri: Kategori, Judul, Ringkasan, Tombol Aksi */}
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.06em] text-accent-hover">
              {project.category}
            </span>

            <h1 className="mt-4 font-serif text-[32px] font-normal leading-[1.08] tracking-[-0.025em] text-ink-primary sm:text-[42px] lg:text-[48px]">
              {project.title}
            </h1>

            <p className="mt-4 text-[15px] leading-[1.6] text-ink-secondary md:text-base">
              {project.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-accent px-5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-accent-hover"
                  >
                    <span>Lihat Demo</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                    />
                  </a>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border-subtle bg-canvas px-5 text-[14px] font-medium text-ink-primary transition-colors duration-200 hover:bg-elevated"
                    >
                      <span>Kode GitHub</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                      />
                    </a>
                  )}
                </>
              ) : (
                project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-accent px-5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-accent-hover"
                  >
                    <span>Lihat Kode di GitHub</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                    />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Kanan: Preview Visual */}
          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-elevated shadow-card">
            {hasScreenshot ? (
              <Image
                src={project.thumbnail}
                alt={`Pratinjau antarmuka ${project.title}`}
                width={1024}
                height={494}
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="block h-auto w-full"
              />
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col justify-between bg-[linear-gradient(135deg,#F8F7F4_0%,#EDE8DF_100%)] p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                  <span className="font-mono text-xs text-ink-muted">
                    {project.slug}
                  </span>
                  <span className="text-xs font-medium text-ink-muted tabular-nums">
                    {project.year}
                  </span>
                </div>
                <div>
                  <p className="font-serif text-[24px] font-medium leading-[1.2] tracking-[-0.015em] text-ink-primary">
                    {project.title}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-ink-secondary">
                    {project.tagline}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border-subtle bg-elevated px-2 py-0.5 text-[11px] font-medium text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Metadata Strip 3 Kolom */}
        <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-border-subtle pt-6 sm:grid-cols-[1fr_auto_1.5fr]">
          <div>
            <dt className="text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              Peran
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-ink-primary">
              {project.role}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              Tahun
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-ink-primary tabular-nums">
              {project.year}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              Teknologi yang Dipakai
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-ink-primary">
              {project.stack.join(", ")}
            </dd>
          </div>
        </dl>
      </header>
      </StoryReveal>

      {/* 3. Penjelasan Proyek */}
      <div className="mx-auto mt-12 max-w-[820px] space-y-10">
        <StoryReveal>
          <section>
            <h2 className="font-serif text-[26px] font-normal leading-[1.15] tracking-[-0.02em] text-ink-primary sm:text-[32px]">
              Tentang Proyek
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-ink-secondary">
              {project.overview}
            </p>
          </section>
        </StoryReveal>

        <section>
          <StoryReveal>
            <h2 className="font-serif text-[24px] font-normal leading-[1.2] tracking-[-0.015em] text-ink-primary sm:text-[28px]">
              Fitur &amp; Kemampuan Utama
            </h2>
          </StoryReveal>
          <StoryStagger className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.features.map((item, idx) => (
              <StoryItem
                key={item}
                className="rounded-2xl border border-border-subtle bg-elevated p-5 shadow-card"
              >
                <span className="font-mono text-xs font-medium text-accent-hover tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-primary">
                  {item}
                </p>
              </StoryItem>
            ))}
          </StoryStagger>
        </section>
      </div>

      {/* 4. Next Project Banner */}
      <StoryReveal>
      <nav aria-label="Navigasi studi kasus berikutnya" className="mt-12 md:mt-16">
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group flex flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-6 transition-colors duration-200 hover:bg-elevated sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              Studi Kasus Berikutnya
            </p>
            <h2 className="mt-1 font-serif text-[24px] font-normal leading-[1.15] tracking-[-0.02em] text-ink-primary sm:text-[28px]">
              {nextProject.title}
            </h2>
          </div>

          <span className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[14px] font-medium text-accent-hover">
            <span>Baca studi kasus</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
            />
          </span>
        </Link>
      </nav>
      </StoryReveal>
    </article>
  );
}
