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
  title: 'Сигма Пътно Строителство — Изкопни дейности, Асфалтиране и Пътна Инфраструктура | Sigma Road Construction',
  description:
    'Сигма Пътно Строителство предоставя професионално пътно строителство, масови изкопни дейности, асфалтиране, вертикална планировка и фрезоване с модерна тежка механизация и 3D GPS нивелиране.',
  keywords: [
    'Сигма Пътно Строителство',
    'Sigma Road Construction',
    'Пътно строителство',
    'Изкопни дейности',
    'Асфалтиране',
    'Полагане на асфалт',
    'Масови изкопи',
    'Вертикална планировка',
    'Фрезоване на асфалт',
    'Пътна инфраструктура',
    'Тежка механизация',
    'Строителна техника',
  ],
  authors: [{ name: 'Sigma Road & Infrastructure Group' }],
  metadataBase: new URL('https://sigmaconstruction.com'),
  openGraph: {
    title: 'Сигма Пътно Строителство — Мащабна Пътна Инфраструктура & Асфалтиране',
    description:
      'Лидер в пътното строителство, масовите изкопи, полагането на асфалтови настилки и вертикалната планировка с високотехнологична тежка техника.',
    url: 'https://sigmaconstruction.com',
    siteName: 'Sigma Road Construction',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Sigma Road Construction and Paving Project',
      },
    ],
    locale: 'bg_BG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Сигма Пътно Строителство — Мащабна Пътна Инфраструктура & Асфалтиране',
    description:
      'Лидер в пътното строителство, масовите изкопи, полагането на асфалтови настилки и вертикалната планировка с високотехнологична тежка техника.',
    images: ['https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop'],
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
