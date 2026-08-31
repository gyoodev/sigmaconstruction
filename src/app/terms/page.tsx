import React from 'react';
import { Metadata } from 'next';
import { getSiteSettings } from '@/lib/firebase/firestore';
import { TermsPageClient } from './TermsPageClient';

export const metadata: Metadata = {
  title: 'Условия за ползване | Сигма Строителство',
  description: 'Общи условия и правила за използване на дигиталните услуги и инженерни спецификации на Сигма Строителство.',
};

export const revalidate = 60;

export default async function TermsPage() {
  const settings = await getSiteSettings();
  return <TermsPageClient content={settings.termsOfService} />;
}
