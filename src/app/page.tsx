import fs from "node:fs";
import path from "node:path";
import { AboutContent } from "@/components/about/AboutContent";
import { ContactSection } from "@/components/contact/ContactSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TechStackMarquee } from "@/components/home/TechStackMarquee";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { projects } from "@/data/projects";

export default function HomePage() {
  const availableThumbnails = projects
    .filter((project) => {
      const filePath = path.join(
        process.cwd(),
        "public",
        project.thumbnail.replace(/^\//, "")
      );
      return fs.existsSync(filePath);
    })
    .map((project) => project.slug);

  return (
    <>
      <HeroSection />
      <TechStackMarquee />
      <AboutContent />
      <ProjectsSection availableThumbnails={availableThumbnails} />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
