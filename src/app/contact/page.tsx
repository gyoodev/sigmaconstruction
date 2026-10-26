import React from 'react';
import { Metadata } from 'next';
import { ContactPageClient } from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Запитване за пътен или изкопен обект | Сигма Пътно Строителство',
  description:
    'Изпратете запитване за оферта (RFP) или заявете инженерна консултация със Сигма Пътно Строителство. Главно изпълнение на пътища, масови изкопи и асфалтови настилки.',
};

export default function ContactPage() {
  return <ContactPageClient />;
}
