import React from 'react';
import { Metadata } from 'next';
import { getSiteSettings } from '@/lib/firebase/firestore';
import { CookiePageClient } from './CookiePageClient';

export const metadata: Metadata = {
  title: 'Политика за бисквитките | Сигма Строителство',
  description: 'Политика за бисквитките и управление на предпочитанията за поверителност на Сигма Строителство.',
};

export const revalidate = 60;

export default async function CookiePolicyPage() {
  const settings = await getSiteSettings();
  return <CookiePageClient content={settings.cookiePolicy} />;
}
