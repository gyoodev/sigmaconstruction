import { z } from 'zod';

export const siteSettingsSchema = z.object({
  siteName: z.string().min(2, 'Site name is required'),
  tagline: z.string().min(2, 'Tagline is required'),
  supportingPhrase: z.string().min(2, 'Supporting phrase is required'),
  siteDescription: z.string().min(10, 'Site description is required'),
  logoText: z.string().min(1, 'Logo text is required'),
  favicon: z.string().optional().or(z.literal('')),
  maintenanceMode: z.boolean().default(false),

  contactEmail: z.string().email('Valid contact email is required'),
  contactPhone: z.string().min(5, 'Valid phone number is required'),
  contactAddress: z.string().min(3, 'Address is required'),
  googleMapsUrl: z.string().optional().or(z.literal('')),

  instagramUrl: z.string().optional().or(z.literal('')),
  facebookUrl: z.string().optional().or(z.literal('')),
  linkedinUrl: z.string().optional().or(z.literal('')),
  youtubeUrl: z.string().optional().or(z.literal('')),

  defaultSeoTitle: z.string().min(5, 'SEO title is required'),
  defaultSeoDescription: z.string().min(10, 'SEO description is required'),
  defaultOgImage: z.string().optional().or(z.literal('')),
  googleVerification: z.string().optional().or(z.literal('')),

  googleAnalyticsId: z.string().optional().or(z.literal('')),
  googleTagManagerId: z.string().optional().or(z.literal('')),

  privacyPolicy: z.string().min(20, 'Privacy policy content is required'),
  termsOfService: z.string().min(20, 'Terms content is required'),
  cookiePolicy: z.string().min(20, 'Cookie policy content is required'),
});

export type SiteSettingsFormData = z.infer<typeof siteSettingsSchema>;
