import { z } from 'zod';

export const projectFormSchema = z.object({
  name: z.string().min(2, 'Project name is required'),
  slug: z.string().min(2, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must only contain lowercase alphanumeric characters and hyphens'),
  projectNumber: z.string().min(1, 'Project number is required (e.g. SIGMA / 001)'),
  category: z.enum(['Road', 'Excavation', 'Asphalt', 'Infrastructure', 'Residential', 'Commercial', 'Industrial', 'Renovation']),
  location: z.string().min(2, 'Location is required'),
  year: z.string().min(4, 'Year is required'),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']),
  client: z.string().optional().or(z.literal('')),
  area: z.string().min(1, 'Area is required (e.g. 4,820 m²)'),
  duration: z.string().min(1, 'Duration is required (e.g. 18 MONTHS)'),
  teamSize: z.string().min(1, 'Team size is required (e.g. 32 SPECIALISTS)'),
  description: z.string().min(10, 'Full description is required'),
  shortDescription: z.string().min(5, 'Short summary is required'),
  mainImage: z.string().url('Must be a valid image URL'),
  gallery: z.array(
    z.object({
      id: z.string(),
      url: z.string().url(),
      caption: z.string().optional(),
      isCover: z.boolean().optional(),
    })
  ).default([]),
  architect: z.string().optional().or(z.literal('')),
  engineer: z.string().optional().or(z.literal('')),
  constructionManager: z.string().optional().or(z.literal('')),
  technologies: z.array(z.string()).default([]),
  materials: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  order: z.number().default(0),
  seoTitle: z.string().optional().or(z.literal('')),
  seoDescription: z.string().optional().or(z.literal('')),
  seoImage: z.string().optional().or(z.literal('')),
});

export type ProjectFormData = z.infer<typeof projectFormSchema>;
