import React from 'react';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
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
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.argstyle.com'),
  title: {
    default: 'ARG STYLE — A Colorful Universe For a Wonderful Life',
    template: '%s – ARG STYLE',
  },
  description:
    'ARG Style — GOTS & OCS certified organic apparel, footwear, knitwear, and multifunctional baby equipment crafted for color, comfort, and timeless durability.',
  openGraph: {
    title: 'ARG STYLE — A Colorful Universe For a Wonderful Life',
    description:
      'GOTS & OCS certified organic clothing, footwear, and nursery essentials by ARG Style.',
    siteName: 'ARG STYLE',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#7C94B4',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getAllCatalogProducts();

  return (
    <html lang="en" className={outfit.variable}>
      <body className="antialiased bg-white text-black font-sans min-h-screen flex flex-col">
        <StoreProvider initialProducts={products}>
          <SiteHeader />
          <AnnouncementBar />
          <main className="flex-1 w-full">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <SearchModal />
          <NewsletterPopup />
        </StoreProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
