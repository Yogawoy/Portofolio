export type ProjectCategory = "Web" | "Mobile" | "Data & AI";

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  role: string;
  stack: string[];
  thumbnail: string;
  summary: string;
  overview: string;
  features: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location?: string;
  summary: string;
  highlights: string[];
}
