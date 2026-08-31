import React from 'react';
import { Metadata } from 'next';
import { getPublishedServices } from '@/lib/firebase/firestore';
import { getContentSection } from '@/lib/firebase/firestore';
import { INITIAL_PROCESS_STAGES } from '@/lib/initial-data';
import { ServicesPageClient } from './ServicesPageClient';

export const metadata: Metadata = {
  title: 'Engineering & Construction Services | Sigma Construction',
  description: 'Comprehensive general contracting, residential building, commercial towers, industrial logistics facilities, structural retrofits, and 3D BIM management.',
};

export const revalidate = 60;

export default async function ServicesPage() {
  const [services, processStages] = await Promise.all([
    getPublishedServices(),
    getContentSection('process', INITIAL_PROCESS_STAGES),
  ]);

  return <ServicesPageClient services={services} processStages={processStages} />;
}
