import React from 'react';
import { Metadata } from 'next';
import { getPublishedServices, getContentSection } from '@/lib/firebase/firestore';
import { INITIAL_SERVICES, INITIAL_PROCESS_STAGES } from '@/lib/initial-data';
import { ServicesPageClient } from './ServicesPageClient';

export const metadata: Metadata = {
  title: 'Услуги по Пътно Строителство, Изкопи и Асфалтиране | Сигма',
  description:
    'Цялостно пътно строителство, масови изкопни дейности, полагане на горещ асфалт, вертикална планировка, фрезоване и инфраструктурно оформление.',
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
