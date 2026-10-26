import React from 'react';
import { Metadata } from 'next';
import { getContentSection } from '@/lib/firebase/firestore';
import { INITIAL_TIMELINE, INITIAL_TEAM } from '@/lib/initial-data';
import { AboutPageClient } from './AboutPageClient';

export const metadata: Metadata = {
  title: 'За Сигма Пътно Строителство | Тежка Механизация, Опит и Стандарти',
  description:
    'Повече от 15 години опит в пътното строителство, масовите изкопи и асфалтирането. Запознайте се с нашия инженерен екип, модерен машинен парк и европейски стандарти.',
};

export const revalidate = 60;

export default async function AboutPage() {
  const [timeline, team] = await Promise.all([
    getContentSection('timeline', INITIAL_TIMELINE),
    getContentSection('team', INITIAL_TEAM),
  ]);

  const safeTimeline = Array.isArray(timeline) && timeline.length > 0 ? timeline : INITIAL_TIMELINE;
  const safeTeam = Array.isArray(team) && team.length > 0 ? team : INITIAL_TEAM;

  return <AboutPageClient timeline={safeTimeline} team={safeTeam} />;
}
