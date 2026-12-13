import React from 'react';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { Toaster } from 'sonner';
import './globals.css';
import { getAllCatalogProducts } from '@/lib/data/products';
import { StoreProvider } from '@/lib/context/store-context';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { SearchModal } from '@/components/layout/SearchModal';
import { NewsletterPopup } from '@/components/layout/NewsletterPopup';

const outfit = localFont({
  src: '../public/fonts/outfit-latin.woff2',
  weight: '100 900',
  variable: '--font-outfit',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.argstyle.com'),
  title: {
    default: 'ARG STYLE Pakistan — Contemporary Clothing & Footwear',
    template: '%s – ARG STYLE',
  },
  description:
    'ARG Style Pakistan — contemporary everyday clothing, sweatshirts, tees, outerwear, denim, and footwear for men, women, and youth with Cash on Delivery, JazzCash, Easypaisa, and nationwide shipping across Pakistan.',
  manifest: '/manifest.json',
  alternates: {
    canonical: 'https://www.argstyle.com/',
  },
  openGraph: {
    title: 'ARG STYLE Pakistan — Contemporary Clothing & Footwear',
    description:
      'Shop men’s, women’s, and youth apparel in Pakistani Rupees (PKR) with fast nationwide delivery across Pakistan.',
    url: 'https://www.argstyle.com',
    siteName: 'ARG STYLE',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ARG Style Pakistan — Contemporary Apparel & Footwear',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARG STYLE Pakistan — Contemporary Clothing & Footwear',
    description:
      'Shop men’s, women’s, and youth clothing in PKR with nationwide delivery across Pakistan.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
};

export const revalidate = 30;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#7C94B4',
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ARG Style Pakistan',
  url: 'https://www.argstyle.com',
  logo: 'https://www.argstyle.com/arg-style-logo.png',
  email: 'support@argstyle.com',
  description:
    'Contemporary everyday clothing and footwear for men, women, and youth across Pakistan.',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'ARG Style',
  url: 'https://www.argstyle.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://www.argstyle.com/search?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getAllCatalogProducts();

  return (
    <html lang="en" className={outfit.variable}>
      <body className="antialiased bg-white text-[#141413] font-sans min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#7C94B4] focus:text-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.16em]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <StoreProvider initialProducts={products}>
          <SiteHeader />
          <AnnouncementBar />
          <main id="main-content" className="flex-1 w-full">
            {children}
          </main>
          <SiteFooter />
          <CartDrawer />
          <SearchModal />
          <NewsletterPopup />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#FFFFFF',
                color: '#1C1D1D',
                border: '1px solid #E8E8E1',
                borderRadius: '6px',
                fontFamily: 'var(--font-outfit), sans-serif',
                fontSize: '13px',
                boxShadow: '0 12px 32px -12px rgba(28, 29, 29, 0.16)',
              },
            }}
          />
        </StoreProvider>
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  );
}
