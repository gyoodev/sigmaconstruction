import { z } from 'zod';

export const serviceFormSchema = z.object({
  number: z.string().min(1, 'Number is required (e.g. 01)'),
  name: z.string().min(2, 'Service name is required'),
  slug: z.string().min(2, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must only contain lowercase alphanumeric characters and hyphens'),
  description: z.string().min(10, 'Description is required'),
  longDescription: z.string().optional().or(z.literal('')),
  icon: z.string().min(1, 'Icon selection is required'),
  image: z.string().url('Must be a valid image URL'),
  features: z.array(z.string()).default([]),
  published: z.boolean().default(true),
  order: z.number().default(0),
  seoTitle: z.string().optional().or(z.literal('')),
  seoDescription: z.string().optional().or(z.literal('')),
});

export type ServiceFormData = z.infer<typeof serviceFormSchema>;
