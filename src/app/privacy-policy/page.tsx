import React from 'react';
import { Metadata } from 'next';
import { getSiteSettings } from '@/lib/firebase/firestore';
import { PrivacyPageClient } from './PrivacyPageClient';

export const metadata: Metadata = {
  title: 'Политика за поверителност | Сигма Строителство',
  description: 'Политика за поверителност, защита на личните данни и съответствие с GDPR на Сигма Строителство.',
};

export const revalidate = 60;

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();
  return <PrivacyPageClient content={settings.privacyPolicy} />;
}
