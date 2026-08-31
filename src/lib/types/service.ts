export interface Service {
  id: string;
  number: string; // e.g. "01"
  name: string;
  slug: string;
  description: string;
  longDescription?: string;
  icon: string; // Lucide icon name, e.g. "Building2", "HardHat", "Ruler", "Hammer", "Layers", "DraftingCompass"
  image: string;
  features: string[];
  published: boolean;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}
