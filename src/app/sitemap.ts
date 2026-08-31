import { MetadataRoute } from 'next';
import { getProjects } from '@/lib/firebase/firestore';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://sigmaconstruction.com';
  const projects = await getProjects();

  const projectUrls = projects
    .filter((p) => p.status === 'PUBLISHED')
    .map((p) => ({
      url: `${baseUrl}/projects/${p.slug}`,
      lastModified: new Date(p.updatedAt || p.createdAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

  const staticPages = [
    '',
    '/projects',
    '/services',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/cookie-policy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.7,
  }));

  return [...staticPages, ...projectUrls];
}
