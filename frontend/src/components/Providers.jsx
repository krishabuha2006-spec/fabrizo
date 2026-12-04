'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from '../context/AppContext.jsx';
import Preloader from './Preloader.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import QuoteModal from './QuoteModal.jsx';
import FloatingWidgets from './FloatingWidgets.jsx';

export default function Providers({ initialData, children }) {
  const pathname = usePathname() || '/';
  const isConsoleRoute = pathname.startsWith('/admin') || pathname.startsWith('/login');

  return (
    <MotionConfig reducedMotion="user">
      <AppProvider initialData={initialData}>
        {!isConsoleRoute && <Preloader />}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#F2D675] focus:text-[#240710] focus:font-bold"
        >
          Skip to main content
        </a>
        <div className="min-h-screen flex flex-col">
          {!isConsoleRoute && <Navbar />}
          <main id="main-content" className="flex-1">
            {children}
          </main>
          {!isConsoleRoute && <Footer />}
          <QuoteModal />
          {!isConsoleRoute && <FloatingWidgets />}
        </div>
      </AppProvider>
    </MotionConfig>
  );
}
