import React from 'react';
import { Metadata } from 'next';
import { getPublishedServices, getContentSection } from '@/lib/firebase/firestore';
import { INITIAL_SERVICES, INITIAL_PROCESS_STAGES } from '@/lib/initial-data';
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

  const safeServices = Array.isArray(services) && services.length > 0 ? services : INITIAL_SERVICES;
  const safeProcess = Array.isArray(processStages) && processStages.length > 0 ? processStages : INITIAL_PROCESS_STAGES;

  return <ServicesPageClient services={safeServices} processStages={safeProcess} />;
}
