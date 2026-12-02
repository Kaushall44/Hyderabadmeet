import type { Metadata } from 'next';
import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import './dark-theme.css';
import { Header, Footer } from '@/components/site-chrome';
import { AgeGate } from '@/components/age-gate';
import { FloatingContact } from '@/components/floating-contact';
import { siteUrl } from '@/data/site';
import { GoogleAnalytics } from '@/components/analytics';
import { ScrollProgress } from '@/components/scroll-progress';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon.svg', shortcut: '/icon.svg' },
  applicationName: 'Hyderabad Meet',
  title: { default: 'Hyderabad Escorts & Companion Profiles | Hyderabad Meet', template: '%s | Hyderabad Meet' },
  description: 'Browse Hyderabad escort profiles and independent companion introductions in Banjara Hills, Jubilee Hills, Madhapur and Hitech City — with clear enquiry details.',
  authors: [{ name: 'Hyderabad Meet' }],
  creator: 'Hyderabad Meet',
  publisher: 'Hyderabad Meet',
  category: 'local services',
  openGraph: { type: 'website', siteName: 'Hyderabad Meet', locale: 'en_IN', url: siteUrl, title: 'Hyderabad Escorts & Companion Profiles | Hyderabad Meet', description: 'Browse Hyderabad escort profiles and independent companion introductions in Banjara Hills, Jubilee Hills, Madhapur and Hitech City — with clear enquiry details.' },
  twitter: { card: 'summary_large_image', title: 'Hyderabad Escorts & Companion Profiles | Hyderabad Meet', description: 'Browse Hyderabad escort profiles and independent companion introductions in Banjara Hills, Jubilee Hills, Madhapur and Hitech City — with clear enquiry details.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};
export const viewport: Viewport = { themeColor: '#3a131e', colorScheme: 'dark' };

export default function RootLayout({children}:{children:ReactNode}) {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: 'Hyderabad Meet', url: siteUrl, logo: `${siteUrl}/icon.svg`, telephone: '+91-69696-96969', areaServed: { '@type': 'City', name: 'Hyderabad' } },
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Hyderabad Meet', url: siteUrl, inLanguage: 'en-IN', publisher: { '@id': `${siteUrl}/#organization` } },
  ] };
  return <html lang="en-IN"><body><ScrollProgress/><Header/><main>{children}</main><Footer/><FloatingContact/><AgeGate/><GoogleAnalytics/><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g,'\\u003c')}}/></body></html>;
}
