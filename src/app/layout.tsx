import Footer from '@/components/layouts/Footer';
import Navbar from '@/components/menu/Navbar';
import { getAppUrl } from '@/functions/config.functions';

import { Metadata } from 'next';
import { Dosis } from 'next/font/google';
import { PropsWithChildren } from 'react';

import './globals.css';

// Font definition
const dosis = Dosis({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-dosis',
});

// Web metadata
export const metadata: Metadata = {
  title: 'Zmrzlina na kolech',
  description:
    'Pojízdná zmrzlina na svatby, firemní akce i festivaly. Poctivá řemeslná zmrzlina z kvalitních surovin, stylový stánek a spolehlivý servis kdekoliv v ČR.',
  keywords: [
    'zmrzlina',
    'zmrzlina na kolech',
    'pojízdná zmrzlina',
    'zmrzlina na svatby',
    'zmrzlina na firemní akce',
    'zmrzlina na festivaly',
    'řemeslná zmrzlina',
    'kvalitní zmrzlina',
    'zmrzlina ČR',
  ],
  openGraph: {
    title: 'Zmrzlina na kolech',
    type: 'website',
    url: getAppUrl(),
    siteName: 'Zmrzlina na kolech',
    description:
      'Pojízdná zmrzlina na svatby, firemní akce i festivaly. Poctivá řemeslná zmrzlina z kvalitních surovin, stylový stánek a spolehlivý servis kdekoliv v ČR.',
    images: [
      {
        url: `${getAppUrl()}/seo/og_image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Zmrzlina na kolech',
      },
    ],
  },
  twitter: {
    title: 'Zmrzlina na kolech',
    description:
      'Pojízdná zmrzlina na svatby, firemní akce i festivaly. Poctivá řemeslná zmrzlina z kvalitních surovin, stylový stánek a spolehlivý servis kdekoliv v ČR.',
    images: [
      {
        url: `${getAppUrl()}/seo/og_image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Zmrzlina na kolech',
      },
    ],
    card: 'summary_large_image',
  },
};

/**
 * Root layout component
 */
export default function RootLayout({ children }: Readonly<PropsWithChildren>) {
  return (
    <html lang='en'>
      <head>
        <meta name='apple-mobile-web-app-title' content='Zmrzlina na kolech' />
      </head>
      <body className={`antialiased ${dosis.className}`}>
        <Navbar />
        <div>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
