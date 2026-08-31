import React from 'react';
import { Metadata } from 'next';
import { ContactPageClient } from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Запитване за проект и консултация | Сигма Строителство',
  description: 'Изпратете запитване за оферта (RFP) или заявете инженерна консултация със Сигма Строителство. Главно изпълнение на жилищни комплекси, търговски кули и индустриални сгради.',
};

export default function ContactPage() {
  return <ContactPageClient />;
}
