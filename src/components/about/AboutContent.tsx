"use client";

import { ArrowUpRight, Download } from "lucide-react";
import {
  StoryItem,
  StoryReveal,
  StoryStagger,
} from "@/components/motion/StoryReveal";
import { profile } from "@/data/profile";

export function AboutContent() {
  return (
    <section
      id="tentang"
      className="scroll-mt-20 mx-auto w-full max-w-[1200px] border-t border-border-subtle px-6 py-16 md:px-10 md:py-24"
    >
      {/* Split 2 Kolom Bio + Unduh CV */}
      <StoryReveal className="grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_0.95fr] lg:items-start lg:gap-12">
        <div>
          <h2 className="font-serif text-[28px] font-normal leading-[1.12] tracking-[-0.02em] text-ink-primary sm:text-[38px]">
            Membangun aplikasi yang rapi,{" "}
            <span className="italic text-accent">
              dari alur data hingga tampilan.
            </span>
          </h2>
          <p className="mt-5 text-[15px] leading-[1.65] text-ink-secondary md:text-base">
            {profile.name}, {profile.education}. Berfokus pada pembuatan website,
            aplikasi HP Android dan iOS, perancangan alur sistem, serta integrasi
            asisten AI untuk kebutuhan nyata.
          </p>
        </div>

        {/* Kartu Ringkasan & Aksi */}
        <aside className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-card sm:p-8">
          <dl className="divide-y divide-border-subtle border-b border-border-subtle text-sm">
            <div className="flex items-baseline justify-between gap-4 pb-3.5">
              <dt className="text-ink-muted">Fokus</dt>
              <dd className="text-right font-medium text-ink-primary">
                Website, Aplikasi HP &amp; Sistem Data
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="text-ink-muted">Basis</dt>
              <dd className="text-right font-medium text-ink-primary">
                {profile.location}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="text-ink-muted">Status</dt>
              <dd className="text-right font-medium text-ink-primary">
                {profile.availability}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={profile.cvPath}
              target="_blank"
              rel="noreferrer"
              download
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-accent-hover"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              <span>Unduh CV</span>
            </a>

            <a
              href="#kontak"
              className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-canvas px-5 text-[14px] font-medium text-ink-primary transition-colors duration-200 hover:bg-elevated"
            >
              <span>Mari diskusi</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              />
            </a>
          </div>
        </aside>
      </StoryReveal>

      {/* Indeks Pengalaman & Pendidikan (1px Rows Bertahap) */}
      <div className="mt-16 md:mt-20">
        <StoryReveal>
          <h3 className="font-serif text-[26px] font-normal leading-[1.15] tracking-[-0.02em] text-ink-primary sm:text-[32px]">
            Pendidikan &amp; Pengalaman
          </h3>
        </StoryReveal>

        <StoryStagger className="mt-6 border-t border-border-subtle">
          {profile.experiences.map((exp) => (
            <StoryItem
              key={exp.id}
              className="grid grid-cols-1 gap-2 border-b border-border-subtle py-5 md:grid-cols-[180px_1fr] md:gap-8"
            >
              <p className="text-sm font-medium text-ink-muted tabular-nums">
                {exp.period}
              </p>

              <div>
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h4 className="font-serif text-[20px] font-medium leading-[1.25] tracking-[-0.015em] text-ink-primary">
                    {exp.role}
                  </h4>
                  <span className="text-sm font-medium text-accent-hover">
                    &middot; {exp.organization}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-ink-secondary">
                  {exp.summary}
                </p>
              </div>
            </StoryItem>
          ))}
        </StoryStagger>
      </div>

      {/* Matriks Teknologi (2x2 Bertahap) */}
      <div className="mt-16 md:mt-20">
        <StoryReveal>
          <h3 className="font-serif text-[26px] font-normal leading-[1.15] tracking-[-0.02em] text-ink-primary sm:text-[32px]">
            Teknologi yang Dipakai
          </h3>
        </StoryReveal>

        <StoryStagger className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {profile.techMatrix.map((group) => (
            <StoryItem
              key={group.category}
              className="rounded-2xl border border-border-subtle bg-elevated p-6 shadow-card"
            >
              <h4 className="font-serif text-[20px] font-medium leading-[1.2] tracking-[-0.015em] text-ink-primary">
                {group.category}
              </h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-subtle bg-canvas px-3 py-1.5 text-[13px] font-medium text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </StoryItem>
          ))}
        </StoryStagger>
      </div>
    </section>
  );
}
