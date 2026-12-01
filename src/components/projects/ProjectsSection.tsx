"use client";

import { useState } from "react";
import { StoryReveal } from "@/components/motion/StoryReveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import type { ProjectCategory } from "@/types/portfolio";

type FilterOption = "Semua" | ProjectCategory;

const filterOptions: FilterOption[] = ["Semua", "Web", "Mobile", "Data & AI"];

interface ProjectsSectionProps {
  availableThumbnails?: string[];
}

export function ProjectsSection({
  availableThumbnails = [],
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("Semua");

  const filteredProjects =
    activeCategory === "Semua"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="proyek"
      className="scroll-mt-20 mx-auto w-full max-w-[1200px] border-t border-border-subtle px-6 py-16 md:px-10 md:py-24"
    >
      {/* Editorial Split Header */}
      <StoryReveal className="flex flex-col gap-6 border-b border-border-subtle pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h2 className="font-serif text-[28px] font-normal leading-[1.12] tracking-[-0.02em] text-ink-primary sm:text-[36px] lg:text-[42px]">
            Proyek &amp; <span className="italic text-accent">Karya Pilihan.</span>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-ink-secondary md:text-base">
            Tiga proyek utama lengkap dengan manfaat dan hasil pembuatannya.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className="flex flex-wrap items-center gap-6 self-start md:self-auto"
        >
          {filterOptions.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[44px] px-1 text-[14px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-accent-hover"
                    : "text-ink-muted hover:text-ink-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </StoryReveal>

      {/* Zig-Zag Editorial Showcase */}
      <div>
        {filteredProjects.map((project, index) => (
          <StoryReveal key={project.slug} delay={index * 0.06}>
            <ProjectCard
              project={project}
              indexLabel={String(index + 1).padStart(2, "0")}
              hasScreenshot={availableThumbnails.includes(project.slug)}
              reversed={index % 2 === 1}
            />
          </StoryReveal>
        ))}
      </div>
    </section>
  );
}
