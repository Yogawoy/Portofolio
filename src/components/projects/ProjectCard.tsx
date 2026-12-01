import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCaseStudy } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  indexLabel: string;
  hasScreenshot: boolean;
  reversed?: boolean;
}

export function ProjectCard({
  project,
  indexLabel,
  hasScreenshot,
  reversed = false,
}: ProjectCardProps) {
  return (
    <article className="group/card border-b border-border-subtle py-10 last:border-b-0 md:py-12">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Kolom Preview Visual 16:10 */}
        <Link
          href={`/projects/${project.slug}`}
          className={`block overflow-hidden rounded-2xl border border-border-subtle bg-[#F5F3EE] shadow-card transition-colors duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:border-[#181715]/25 ${
            reversed ? "lg:order-2" : ""
          }`}
        >
          {hasScreenshot ? (
            <Image
              src={project.thumbnail}
              alt={`Pratinjau ${project.title}`}
              width={1024}
              height={494}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="block h-auto w-full transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.02] motion-reduce:transform-none"
            />
          ) : (
            <div className="flex aspect-[16/10] w-full flex-col justify-between bg-[linear-gradient(135deg,#F8F7F4_0%,#EDE8DF_100%)] p-6 transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.02] motion-reduce:transform-none sm:p-8">
              <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                <span className="font-mono text-xs text-ink-muted">
                  {project.slug}
                </span>
                <span className="text-xs font-medium text-ink-muted tabular-nums">
                  {project.year}
                </span>
              </div>

              <div>
                <p className="font-serif text-[24px] font-medium leading-[1.18] tracking-[-0.015em] text-ink-primary sm:text-[28px]">
                  {project.title}
                </p>
                <p className="mt-1.5 max-w-md text-[14px] leading-[1.55] text-ink-secondary">
                  {project.tagline}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-border-subtle pt-3">
                <span className="h-px bg-[#E3DFD7]" />
                <span className="h-px bg-[#E3DFD7]/70" />
                <span className="h-px bg-[#E3DFD7]/40" />
              </div>
            </div>
          )}
        </Link>

        {/* Kolom Detail Editorial */}
        <div className={reversed ? "lg:order-1" : ""}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
              {indexLabel}
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.06em] text-accent-hover">
              {project.category}
            </span>
            <span className="text-xs font-medium text-ink-muted tabular-nums">
              {project.year}
            </span>
          </div>

          <h3 className="mt-4 font-serif text-[26px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-primary sm:text-[32px]">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors duration-200 hover:text-accent-hover"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 line-clamp-3 text-[15px] leading-[1.6] text-ink-secondary md:text-base">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border-subtle bg-elevated px-2.5 py-1 text-[12px] font-medium text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-border-subtle pt-4">
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex min-h-[44px] items-center gap-1 text-[14px] font-medium text-accent-hover transition-colors hover:text-[#D9541E] hover:underline underline-offset-4"
            >
              <span>Baca studi kasus</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              />
            </Link>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1 text-[14px] font-medium text-ink-primary transition-colors hover:text-accent-hover hover:underline underline-offset-4"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1 text-[14px] font-medium text-ink-primary transition-colors hover:text-accent-hover hover:underline underline-offset-4"
              >
                <span>Demo</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
