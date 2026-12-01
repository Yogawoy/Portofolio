"use client";

import { ArrowUpRight } from "lucide-react";
import {
  StoryItem,
  StoryReveal,
  StoryStagger,
} from "@/components/motion/StoryReveal";
import { services, workflowSteps } from "@/data/services";

export function ServicesSection() {
  return (
    <section
      id="layanan"
      className="scroll-mt-20 mx-auto w-full max-w-[1200px] border-t border-border-subtle px-6 pt-16 pb-8 md:px-10 md:pt-24 md:pb-10"
    >
      {/* Header Section */}
      <StoryReveal className="max-w-2xl">
        <h2 className="font-serif text-[28px] font-normal leading-[1.12] tracking-[-0.02em] text-ink-primary sm:text-[36px] lg:text-[42px]">
          Layanan <span className="italic text-accent">pembuatan aplikasi.</span>
        </h2>
        <p className="mt-3 text-[15px] leading-[1.6] text-ink-secondary md:text-base">
          Tiga layanan utama mulai dari diskusi kebutuhan hingga aplikasi siap dipakai.
        </p>
      </StoryReveal>

      {/* 3 Pilar Layanan Inti (Bertahap) */}
      <StoryStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {services.map((service) => (
          <StoryItem
            key={service.id}
            className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-7 shadow-card transition-colors duration-200 hover:border-[#181715]/25"
          >
            <div>
              <span className="font-mono text-xs font-medium text-accent tabular-nums">
                {service.number}
              </span>
              <h3 className="mt-3 font-serif text-[24px] font-medium leading-[1.2] tracking-[-0.015em] text-ink-primary">
                {service.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-secondary">
                {service.summary}
              </p>

              <div className="mt-5 border-t border-border-subtle pt-4">
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                  Hasil yang Didapat
                </p>
                <ul className="space-y-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-[13px] leading-[1.55] text-ink-secondary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-border-subtle pt-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                Teknologi yang Dipakai
              </p>
              <div className="flex flex-wrap gap-1.5">
                {service.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-subtle bg-canvas px-2.5 py-1 text-[12px] font-medium text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </StoryItem>
        ))}
      </StoryStagger>

      {/* Alur Kerja 4 Tahap */}
      <StoryReveal
        delay={0.08}
        className="mt-10 rounded-2xl border border-border-subtle bg-surface p-6 md:p-8"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((step) => (
            <div key={step.step}>
              <span className="font-mono text-xs font-medium text-accent tabular-nums">
                {step.step}
              </span>
              <h3 className="mt-2 font-serif text-[20px] font-medium leading-[1.2] tracking-[-0.015em] text-ink-primary">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-ink-secondary">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-border-subtle pt-5">
          <a
            href="#kontak"
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-medium text-accent-hover transition-colors hover:text-[#D9541E] hover:underline underline-offset-4"
          >
            <span>Diskusikan kebutuhan proyek</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
            />
          </a>
        </div>
      </StoryReveal>
    </section>
  );
}
