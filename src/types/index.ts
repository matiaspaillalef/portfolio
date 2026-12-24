export type ProjectCategory =
  | "React & Next.js"
  | "WordPress + React / Next.js"
  | "WordPress"
  | "Shopify"
  | "Laravel";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectGalleryItem {
  url: string;
  caption: string;
  device?: "desktop" | "mobile" | "editorial";
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string; // "2024", "2023", etc. o campo editable si no está confirmado
  category: ProjectCategory;
  featured: boolean;
  order: number;
  tagline: string;
  description: string;
  role: string;
  responsibilities: string[];
  technologies: string[];
  liveUrl?: string; // Solo URLs confirmadas oficialmente (ej: https://delify.cl)
  inDevelopment?: boolean;
  coverImage: string;
  gallery: ProjectGalleryItem[];
  challenge: string;
  solution: string;
  technicalHighlights: string[];
  metrics?: ProjectMetric[]; // Solo si existen datos verificables
  accentColor?: string;
}

export interface ProfileData {
  name: string;
  role: string;
  headline: string;
  subtitle: string;
  bio: string[];
  location: {
    city: string;
    region: string;
    country: string;
    timezone: string;
  };
  availability: {
    status: "available" | "limited" | "busy";
    label: string;
    description: string;
  };
  experienceYears: number;
  contact: {
    email: string;
    github?: string;
    linkedin?: string;
    phone?: string;
  };
  stats: {
    value: string;
    label: string;
    detail?: string;
  }[];
}

export interface SkillItem {
  name: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location?: string;
  type: string; // "Full-time", "Freelance / Consultoría", etc.
  description: string;
  highlights: string[];
  technologies: string[];
}

export type DocumentCategory =
  | "Currículum"
  | "Académico"
  | "Certificados";

export type DocumentFileType = "pdf" | "png";

export interface DocumentItem {
  id: string;
  title: string;
  category: DocumentCategory;
  description: string;
  filePath: string;
  downloadName: string;
  fileType: DocumentFileType;
  fileSize: string;
  updatedAt?: string;
}
