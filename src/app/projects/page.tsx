import React from 'react';
import { Metadata } from 'next';
import { getPublishedProjects } from '@/lib/firebase/firestore';
import { INITIAL_PROJECTS } from '@/lib/initial-data';
import { ProjectsPageClient } from './ProjectsPageClient';

export const metadata: Metadata = {
  title: 'Реализирани Пътни и Изкопни Обекти | Сигма Пътно Строителство',
  description:
    'Разгледайте нашето портфолио от реализирани автомагистрални участъци, масови изкопни площадки, градски булеварди и тежки индустриални настилки.',
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  const safeProjects = Array.isArray(projects) && projects.length > 0 ? projects : INITIAL_PROJECTS;

  return <ProjectsPageClient projects={safeProjects} />;
}
