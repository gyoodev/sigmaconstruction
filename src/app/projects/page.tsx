import React from 'react';
import { Metadata } from 'next';
import { getPublishedProjects } from '@/lib/firebase/firestore';
import { ProjectsPageClient } from './ProjectsPageClient';

export const metadata: Metadata = {
  title: 'Selected Architectural Projects | Sigma Construction',
  description: 'Explore our portfolio of landmark residential villas, commercial high-rise towers, and industrial logistics facilities built across Southeast Europe.',
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return <ProjectsPageClient projects={projects} />;
}
