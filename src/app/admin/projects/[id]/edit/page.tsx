'use client';

import React, { useEffect, useState } from 'react';
import { notFound } from 'next/navigation';
import { ProjectForm } from '@/components/admin/ProjectForm';
import { getProjectById } from '@/lib/firebase/firestore';
import { Project } from '@/lib/types/project';

interface EditProjectPageProps {
  params: {
    id: string;
  };
}

export default function EditProjectPage({ params }: EditProjectPageProps) {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const proj = await getProjectById(params.id);
      setProject(proj);
      setLoading(false);
    }
    load();
  }, [params.id]);

  if (loading) {
    return (
      <div className="py-20 text-center font-mono text-xs text-gold uppercase">
        LOADING PROJECT ASSETS...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="py-20 text-center text-concrete space-y-3 font-mono text-xs">
        <div>PROJECT RECORD NOT FOUND</div>
      </div>
    );
  }

  return <ProjectForm initialProject={project} isEdit={true} />;
}
