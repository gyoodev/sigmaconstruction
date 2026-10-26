export type ProjectCategory =
  | 'Road'
  | 'Excavation'
  | 'Asphalt'
  | 'Infrastructure'
  | 'Commercial'
  | 'Residential'
  | 'Industrial'
  | 'Renovation';

export type ProjectStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectGalleryItem {
  id: string;
  url: string;
  caption?: string;
  isCover?: boolean;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  projectNumber: string; // e.g. "SIGMA / 001" or "01"
  category: ProjectCategory;
  location: string;
  year: string;
  status: ProjectStatus;
  client?: string;
  area: string; // e.g. "4,820 m²"
  duration: string; // e.g. "18 MONTHS"
  teamSize: string; // e.g. "32 SPECIALISTS"
  description: string;
  shortDescription: string;
  mainImage: string;
  gallery: ProjectGalleryItem[];
  architect?: string;
  engineer?: string;
  constructionManager?: string;
  technologies: string[];
  materials: string[];
  featured: boolean;
  order: number;
  // SEO
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: string;
  // Timestamps
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}
