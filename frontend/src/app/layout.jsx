import React from 'react';
import './globals.css';
import { fetchInitialSiteData } from '../lib/api.js';
import Providers from '../components/Providers.jsx';

export const dynamic = 'force-dynamic';

function getSafeMetadataBase() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    'https://fabrizo-frontend.vercel.app';
  try {
    return new URL(raw.startsWith('http') ? raw : `https://${raw}`);
  } catch {
    return new URL('https://fabrizo-frontend.vercel.app');
  }
}

export const metadata = {
  metadataBase: getSafeMetadataBase(),
  title: {
    default: 'Aadishiv Fabrizo',
    template: '%s | Aadishiv Fabrizo',
  },
  description:
    'Trusted B2B textile raw material trading house in Surat supplying mill-grade Grey Material and Dyed Material to saree and dress manufacturers across India.',
  icons: {
    icon: '/favicon.png',
    apple: '/images/logo-mark.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'Aadishiv Fabrizo',
    images: ['/images/hero-fabrics.jpg'],
  },
};

export default async function RootLayout({ children }) {
  const initialData = await fetchInitialSiteData();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#FBF5F0] text-[#2A171B] antialiased selection:bg-[#D4A62A]/25 selection:text-[#4F1020]"
      >
        <Providers initialData={initialData}>{children}</Providers>
      </body>
    </html>
  );
}
