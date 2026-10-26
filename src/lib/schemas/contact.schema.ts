import { z } from 'zod';

export const PROJECT_TYPES = [
  'RoadConstruction',
  'Excavation',
  'Asphalting',
  'VerticalPlanning',
  'Infrastructure',
  'Commercial',
  'Residential',
  'Industrial',
  'Renovation',
  'Other',
] as const;

export const BUDGET_RANGES = [
  '< €500K',
  '€500K — €1M',
  '€1M — €3M',
  '€3M+',
] as const;

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
  company: z.string().max(100, 'Company name is too long').optional().or(z.literal('')),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(6, 'Please enter a valid phone number').max(30, 'Phone number is too long').optional().or(z.literal('')),
  projectType: z.enum(PROJECT_TYPES, {
    errorMap: () => ({ message: 'Please select a valid project type' }),
  }),
  estimatedBudget: z.string().optional().or(z.literal('')),
  message: z.string().min(10, 'Message must be at least 10 characters').max(3000, 'Message is too long'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
