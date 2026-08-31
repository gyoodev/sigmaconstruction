import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProjects, getProjectBySlug } from '@/lib/firebase/firestore';
import { ProjectDetailClient } from './ProjectDetailClient';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) {
    return {
      title: 'Project Not Found | Sigma Construction',
    };
  }

  return {
    title: project.seoTitle || `${project.name} | Sigma Construction`,
    description: project.seoDescription || project.shortDescription,
    openGraph: {
      title: `${project.name} — Sigma Construction Portfolio`,
      description: project.shortDescription,
      images: [
        {
          url: project.mainImage,
          width: 1200,
          height: 630,
          alt: project.name,
        },
      ],
    },
  };
}

export const revalidate = 60;

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = await getProjectBySlug(params.slug);
  if (!project) {
    notFound();
  }

  const allProjects = await getProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === params.slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  return (
    <ProjectDetailClient
      project={project}
      nextProject={nextProject}
      prevProject={prevProject}
    />
  );
}
