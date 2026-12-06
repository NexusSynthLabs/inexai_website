import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import GlobalEffects from '@/components/GlobalEffects';
import Header from '@/components/Header';
import SvgSprite from '@/components/SvgSprite';
import { BRAND } from '@/lib/content';
import './globals.css';

export const metadata: Metadata = {
  title: BRAND.title,
  description: BRAND.description,
  formatDetection: { telephone: false },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: BRAND.name,
    title: BRAND.title,
    description: BRAND.ogDescription,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#05070a',
};

// Runs before first paint so scroll-reveal styles (.js .reveal) apply without a flash.
const markJs = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: markJs }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SvgSprite />
        <div className="grain" aria-hidden="true" />
        <Header />
        {children}
        <Footer />
        <GlobalEffects />
      </body>
    </html>
  );
}
