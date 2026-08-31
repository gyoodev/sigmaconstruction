import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { SiteSettingsProvider } from '@/context/SiteSettingsContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { CookieConsent } from '@/components/layout/CookieConsent';
import { MaintenanceGuard } from '@/components/layout/MaintenanceGuard';

export const metadata: Metadata = {
  title: 'Сигма Строителство — Архитектура, Инженерство и Прецизност | Sigma Construction',
  description:
    'Сигма Строителство предоставя първокласно жилищно, търговско и индустриално строителство чрез инженерна прецизност, съвременни технологии и майсторство.',
  keywords: [
    'Сигма Строителство',
    'Sigma Construction',
    'Строителство София',
    'Строителство Варна',
    'Архитектура',
    'Инженерство',
    '3D BIM Моделиране',
    'Луксозни къщи',
    'Офис сгради',
    'Индустриални халета',
  ],
  authors: [{ name: 'Sigma Construction Group' }],
  metadataBase: new URL('https://sigmaconstruction.com'),
  openGraph: {
    title: 'Сигма Строителство — Ние строим бъдещето | Sigma Construction',
    description:
      'Високотехнологично строителство и конструктивно инженерство за пространства, проектирани да издържат изпитанието на времето.',
    url: 'https://sigmaconstruction.com',
    siteName: 'Sigma Construction',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Sigma Construction Architectural Project',
      },
    ],
    locale: 'bg_BG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Сигма Строителство — Ние строим бъдещето | Sigma Construction',
    description:
      'Високотехнологично строителство и конструктивно инженерство за пространства, проектирани да издържат изпитанието на времето.',
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bg" className="dark">
      <body className="bg-obsidian text-offwhite min-h-screen flex flex-col font-sans antialiased selection:bg-gold selection:text-obsidian">
        <LanguageProvider>
          <ThemeProvider>
            <AuthProvider>
              <SiteSettingsProvider>
                <MaintenanceGuard>
                  <CustomCursor />
                  <Navbar />
                  <main className="flex-1">{children}</main>
                  <Footer />
                  <CookieConsent />
                </MaintenanceGuard>
              </SiteSettingsProvider>
            </AuthProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
