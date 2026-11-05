import React from 'react';
import { Metadata } from 'next';
import { ContactPageClient } from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Запитване за ВиК или Асфалтов Обект | Сигма Строителство',
  description:
    'Изпратете запитване за оферта или заявете безплатен оглед за изграждане на общински и частни водопроводни мрежи, подземна ВиК инфраструктура и асфалтиране.',
};

export default function ContactPage() {
  return <ContactPageClient />;
}
