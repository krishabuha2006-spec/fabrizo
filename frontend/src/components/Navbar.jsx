'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Globe, ArrowRight, Phone, Mail, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';

export default function Navbar() {
  const { data, tradeMode, setTradeMode, lang, setLang, t, openQuoteModal } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/products', label: t.nav.products },
    { to: '/quality', label: t.nav.quality },
    { to: '/delivery-payment', label: t.nav.delivery },
    { to: '/about', label: t.nav.about },
    { to: '/blog', label: t.nav.blog },
    { to: '/faq', label: t.nav.faq },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 transition-all duration-300">
      {/* Top Deep Maroon Trade Ribbon */}
      <div
        className={`hidden md:block bg-gradient-to-r from-[#240710] via-[#390B17] to-[#240710] text-white/85 border-b border-[#D4A62A]/35 transition-all duration-300 ${
          scrolled ? 'h-0 overflow-hidden opacity-0 border-none' : 'h-10 opacity-100'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-10 flex items-center justify-between text-[11.5px]">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-[#D4A62A]/25 font-medium text-[#F6E6A6]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8101A] animate-pulse" aria-hidden="true" />
              {data.company.city}, {data.company.state}
            </span>
            <span className="w-px h-3.5 bg-[#D4A62A]/30" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-white/80">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4A62A]" />
              <span>GSTIN: {data.company.gst}</span>
            </span>
            <span className="w-px h-3.5 bg-[#D4A62A]/30" aria-hidden="true" />
            <a
              href={`tel:${data.company.phone}`}
              className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#F2D675] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#D4A62A]" />
              <span>{data.company.phone}</span>
            </a>
            <span className="hidden lg:inline-block w-px h-3.5 bg-[#D4A62A]/30" aria-hidden="true" />
            <a
              href={`mailto:${data.company.email}`}
              className="hidden lg:inline-flex items-center gap-1.5 text-white/80 hover:text-[#F2D675] transition-colors"
            >
              <Mail className="w-3 h-3 text-[#D4A62A]" />
              <span>{data.company.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            {/* Animated Segmented Trade Mode Switch */}
            <div className="inline-flex items-center bg-white/[0.06] border border-[#D4A62A]/30 rounded-full p-0.5">
              {[
                { key: 'domestic', label: t.tradeMode.domestic },
                { key: 'export', label: t.tradeMode.export },
              ].map((m) => {
                const active = tradeMode === m.key;
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setTradeMode(m.key)}
                    className={`relative px-3 py-0.5 rounded-full text-[10.5px] font-semibold transition-colors cursor-pointer ${
                      active ? 'text-[#240710]' : 'text-white/80 hover:text-[#F6E6A6]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="tradeModePill"
                        className="absolute inset-0 rounded-full bg-gold-gradient shadow-xs"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Rounded Pill Language Switcher */}
            <div className="inline-flex items-center gap-1 bg-white/[0.06] border border-[#D4A62A]/25 rounded-full px-2 py-0.5">
              <Globe className="w-3 h-3 text-[#F2D675] mr-0.5" />
              {['en', 'hi', 'gu'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-1.5 py-0.5 rounded-full text-[10px] uppercase cursor-pointer transition-all ${
                    lang === code
                      ? 'bg-[#D4A62A]/35 text-[#F6E6A6] font-bold'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Silk-Ivory Editorial Bar */}
      <div
        className={`bg-[#FBF5F0]/95 backdrop-blur-xl border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#D4A62A]/35 shadow-lg'
            : 'border-[#E6D8CC] shadow-sm'
        }`}
      >
        <nav className="max-w-[1240px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">
          {/* Logo (Seamlessly matched to Silk-Ivory background) */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C2D37] rounded-lg pr-2"
          >
            <div className="w-11 h-11 rounded-full shadow-sm overflow-hidden flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
              <img
                src="/images/logo-mark.png"
                alt={data.company.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-serif text-xl font-bold leading-none tracking-tight text-[#4F1020] inline-flex items-start gap-0.5">
                <span>{data.company.name}</span>
                <sup className="text-[9px] font-sans font-bold tracking-normal text-[#A47A14] mt-0.5">
                  TM
                </sup>
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#A47A14] font-bold mt-1">
                Grey &amp; Dyed Textiles
              </div>
            </div>
          </Link>

          {/* Clean Minimalist Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  className={`relative py-2 text-[13px] font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C2D37] rounded ${
                    active ? 'text-[#4F1020]' : 'text-[#6E5A5E] hover:text-[#7C2D37]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="navActiveBar"
                      className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#7C2D37] via-[#D4A62A] to-[#7C2D37]"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openQuoteModal('', false)}
              className="shimmer-hover px-5 py-2.5 rounded-lg bg-[#4F1020] hover:bg-[#240710] text-[#F6E6A6] border border-[#D4A62A]/50 text-xs font-bold tracking-wide shadow-md inline-flex items-center gap-1.5 cursor-pointer transition-colors min-h-[40px]"
            >
              <span>{t.nav.getQuote}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F2D675]" />
            </motion.button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden text-[#4F1020] p-2.5 rounded-lg bg-[#F1E7DD] border border-[#D4A62A]/40 hover:bg-[#E6D8CC] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#FBF5F0] border-b border-[#D4A62A]/40 px-4 py-5 space-y-4 overflow-hidden shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E6D8CC]">
              <div className="inline-flex bg-[#F1E7DD] rounded-lg p-0.5 border border-[#D4A62A]/30">
                {['domestic', 'export'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTradeMode(m)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold ${
                      tradeMode === m ? 'bg-[#4F1020] text-[#F2D675]' : 'text-[#6E5A5E]'
                    }`}
                  >
                    {t.tradeMode[m]}
                  </button>
                ))}
              </div>
              <div className="flex gap-1.5">
                {['en', 'hi', 'gu'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-2.5 py-1 rounded text-xs uppercase ${
                      lang === code
                        ? 'bg-[#4F1020] text-[#F2D675] font-bold'
                        : 'bg-[#F1E7DD] text-[#2A171B]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((item) => {
                const active =
                  item.to === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    href={item.to}
                    className={`px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#4F1020] text-[#F2D675]'
                        : 'text-[#2A171B] hover:bg-[#F1E7DD]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openQuoteModal('', false);
              }}
              className="w-full py-3 rounded-lg bg-[#4F1020] text-[#F2D675] border border-[#D4A62A]/40 font-bold text-sm shadow-md"
            >
              {t.nav.getQuote}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
