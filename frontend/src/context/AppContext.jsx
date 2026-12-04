'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { translations } from '../i18n/translations.js';

const AppContext = createContext(null);

const DEFAULT_COMPANY = {
  name: 'Aadishiv Fabrizo',
  city: 'Surat',
  state: 'Gujarat',
  country: 'India',
  address: 'Plot 42, Textile Market Road, Ring Road, Surat - 395002',
  phone: '+91-9876543210',
  whatsapp: '919876543210',
  email: 'sales@aadishivfabrizo.com',
  gst: '24AABCU9603R1ZM',
};

export function AppProvider({ initialData = {}, children }) {
  const [data, setData] = useState({
    company: initialData.company || DEFAULT_COMPANY,
    siteUrl: initialData.siteUrl || '',
    categories: initialData.categories || [],
    products: initialData.products || [],
    blogs: initialData.blogs || [],
    faqs: initialData.faqs || [],
    testimonials: initialData.testimonials || [],
  });

  // Fallback client-side hydration when running Vite dev standalone (without SSR __INITIAL_DATA__)
  useEffect(() => {
    if (initialData.products && initialData.products.length > 0) return;

    let cancelled = false;
    async function loadPublicData() {
      try {
        const [cfgRes, catRes, prodRes, blogRes, faqRes, testRes] = await Promise.all([
          fetch('/api/public/site-config'),
          fetch('/api/public/categories'),
          fetch('/api/public/products'),
          fetch('/api/public/blogs'),
          fetch('/api/public/faqs'),
          fetch('/api/public/testimonials'),
        ]);

        const [cfg, categories, products, blogs, faqs, testimonials] = await Promise.all([
          cfgRes.ok ? cfgRes.json() : null,
          catRes.ok ? catRes.json() : [],
          prodRes.ok ? prodRes.json() : [],
          blogRes.ok ? blogRes.json() : [],
          faqRes.ok ? faqRes.json() : [],
          testRes.ok ? testRes.json() : [],
        ]);

        if (!cancelled) {
          setData((prev) => ({
            ...prev,
            company: cfg?.company || prev.company,
            siteUrl: cfg?.siteUrl || prev.siteUrl,
            categories: Array.isArray(categories) ? categories : prev.categories,
            products: Array.isArray(products) ? products : prev.products,
            blogs: Array.isArray(blogs) ? blogs : prev.blogs,
            faqs: Array.isArray(faqs) ? faqs : prev.faqs,
            testimonials: Array.isArray(testimonials) ? testimonials : prev.testimonials,
          }));
        }
      } catch (err) {
        console.error('[AppContext] Failed to fetch public catalog:', err);
      }
    }

    loadPublicData();
    return () => {
      cancelled = true;
    };
  }, [initialData.products]);

  const [tradeMode, setTradeMode] = useState('domestic'); // 'domestic' | 'export'
  const [lang, setLang] = useState('en'); // 'en' | 'hi' | 'gu'
  const [quoteModal, setQuoteModal] = useState({ open: false, product: '', requestSample: false });
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 5000);
  }, []);

  const openQuoteModal = useCallback((productName = '', requestSample = false) => {
    setQuoteModal({ open: true, product: productName, requestSample });
  }, []);

  const closeQuoteModal = useCallback(() => {
    setQuoteModal((prev) => ({ ...prev, open: false }));
  }, []);

  const t = translations[lang] || translations.en;

  return (
    <AppContext.Provider
      value={{
        data,
        setData,
        tradeMode,
        setTradeMode,
        lang,
        setLang,
        t,
        quoteModal,
        openQuoteModal,
        closeQuoteModal,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
