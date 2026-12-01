"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EDITORIAL_EASE } from "@/components/motion/StoryReveal";
import { profile } from "@/data/profile";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const itemMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.28, delay, ease: EDITORIAL_EASE },
        };

  return (
    <section
      id="beranda"
      className="scroll-mt-20 relative mx-auto w-full max-w-[1200px] px-6 pt-2 pb-4 md:px-10 md:pt-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-12 bottom-0 -z-10 bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgba(255,255,255,0.72)_0%,rgba(217,84,30,0.04)_42%,transparent_75%)]"
      />
      <div className="relative rounded-3xl border border-[#DDD7CC] shadow-[0_4px_12px_rgba(24,23,21,0.06),0_24px_48px_-12px_rgba(24,23,21,0.12)]">
        {/* Full-Card Background Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#FAF8F4_0%,#EFECE5_52%,#E2DDD3_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(460px_circle_at_74%_44%,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.45)_38%,rgba(255,255,255,0)_72%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(340px_circle_at_82%_74%,rgba(217,84,30,0.10)_0%,rgba(217,84,30,0)_70%)]" />
        </div>

        <div className="relative z-10 grid grid-cols-1 items-end gap-6 lg:min-h-[540px] lg:grid-cols-[1.15fr_1fr] lg:gap-4">
          {/* Left Column: Staggered 60ms Entrance */}
          <div className="p-8 sm:p-10 lg:py-14 lg:pl-12 lg:pr-2">
            <motion.h1
              {...itemMotion(0)}
              className="font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.025em] text-ink-primary sm:text-[48px] lg:text-[60px]"
            >
              Portofolio
              <br />
              <span className="italic text-accent">Yoga Saputra.</span>
            </motion.h1>

            <motion.p
              {...itemMotion(0.06)}
              className="mt-5 max-w-lg text-[15px] leading-[1.6] text-ink-secondary md:text-base"
            >
              {profile.education}. Membangun website, aplikasi HP, dan sistem
              berbasis AI yang mudah digunakan.
            </motion.p>

            <motion.div
              {...itemMotion(0.12)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#proyek"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-accent px-6 text-[14px] font-semibold tracking-[-0.005em] text-white transition-colors duration-200 hover:bg-accent-hover"
              >
                Lihat proyek
              </a>

              <a
                href="#kontak"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-border-subtle bg-canvas px-6 text-[14px] font-medium tracking-[-0.005em] text-ink-primary transition-colors duration-200 hover:bg-elevated"
              >
                Hubungi saya
              </a>
            </motion.div>

            <motion.div
              {...itemMotion(0.18)}
              className="mt-12 grid max-w-md grid-cols-2 gap-6 border-t border-border-subtle pt-8"
            >
              {profile.heroMetrics.map((metric) => (
                <div key={metric.value}>
                  <p className="font-serif text-xl font-medium leading-[1.2] tracking-[-0.015em] text-ink-primary tabular-nums sm:text-2xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-[1.4] text-ink-secondary sm:text-[13px]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Portrait & Dark Status Card */}
          <motion.div
            {...itemMotion(0.24)}
            className="relative flex items-end justify-center bg-transparent px-4 pt-2 lg:justify-end lg:px-0 lg:pr-4 lg:pt-0"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[370px] lg:-mt-10 lg:max-w-[460px] xl:max-w-[480px]">
              <Image
                src={profile.portraitPath}
                alt={`${profile.name}, ${profile.role}`}
                width={936}
                height={1024}
                priority
                className="h-auto w-full select-none object-contain contrast-[1.06] drop-shadow-[0_24px_36px_rgba(24,23,21,0.16)]"
              />
            </div>

            <a
              href="#kontak"
              className="group absolute bottom-5 right-5 z-10 flex min-h-[44px] w-[244px] items-center justify-between gap-3 rounded-2xl border border-white/12 bg-ink-primary p-4 text-white shadow-[0_12px_30px_-8px_rgba(24,23,21,0.28)] transition-colors duration-200 hover:bg-[#22201D] sm:bottom-6 sm:right-6 sm:w-[260px]"
            >
              <div>
                <p className="text-[13px] font-medium leading-tight text-white">
                  {profile.availability}
                </p>
                <p className="mt-1 text-[12px] leading-[1.35] text-white/70">
                  {profile.availabilityNote}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-accent text-white transition-colors duration-200 group-hover:bg-accent-hover"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
