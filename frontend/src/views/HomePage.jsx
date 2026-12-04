'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Factory,
  Globe,
  Layers,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  ChevronDown,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';
import ProductCard from '../components/ProductCard.jsx';
import HeroSwatchStack from '../components/HeroSwatchStack.jsx';
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
  ScaleReveal,
  HoverLiftCard,
  AnimatedCounter,
} from '../components/MotionPrimitives.jsx';

const TRUST_BADGES = [
  '100% Mill-Grade Quality',
  'Zero-Defect 4-Point Inspection',
  '120+ Ready Dyed Shades',
  '48-Hour Sample Dispatch',
  'Pan-India Transport Network',
  'GST Compliant B2B Billing',
  'Export-Ready Packaging (HS 5407)',
];

export default function HomePage() {
  const { data, t, openQuoteModal } = useApp();
  const [openFaqId, setOpenFaqId] = useState(null);

  const featuredProducts = data.products.filter((p) => p.featured).length
    ? data.products.filter((p) => p.featured)
    : data.products.slice(0, 4);

  const aeoFaqs = data.faqs.slice(0, 4);

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: data.company.name,
    url: data.siteUrl,
    telephone: data.company.phone,
    email: data.company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: data.company.address,
      addressLocality: data.company.city,
      addressRegion: data.company.state,
      addressCountry: 'IN',
    },
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: data.company.name,
    url: data.siteUrl,
  };

  const faqSchema = aeoFaqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: aeoFaqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }
    : null;

  return (
    <>
      <SeoHead
        title={`Grey & Dyed Fabric Supplier in ${data.company.city}`}
        description={`Trusted textile raw material trader in ${data.company.city}. Bulk Grey Material & Dyed Material for saree and dress manufacturers across India.`}
        canonicalPath="/"
        jsonLd={[orgSchema, websiteSchema, faqSchema]}
      />

      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-[#240710] via-[#390B17] to-[#4F1020] text-white overflow-hidden pt-28 pb-20">
        {/* Ambient radial gold glow */}
        <div
          className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #F2D675 0%, transparent 70%)' }}
        />

        {/* Fabric-wave decorative SVG */}
        <svg
          className="absolute inset-0 w-full h-full opacity-25 fabric-wave pointer-events-none"
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="url(#goldGrad)"
            d="M0,192L80,208C160,224,320,256,480,245.3C640,235,800,181,960,176C1120,171,1280,213,1360,234.7L1440,256L1440,600L0,600Z"
          />
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#240710" />
              <stop offset="50%" stopColor="#D4A62A" />
              <stop offset="100%" stopColor="#240710" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="font-serif font-bold leading-[1.08] tracking-tight"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.85rem)' }}
            >
              The fabric behind every{' '}
              <span className="text-[#F2D675] italic">saree</span> and{' '}
              <span className="text-[#F2D675] italic">dress</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="text-base sm:text-lg text-white/85 max-w-[62ch] leading-relaxed"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="/products"
                className="shimmer-hover px-6 py-3.5 rounded-xl bg-gold-gradient hover:brightness-105 text-[#240710] font-bold text-sm inline-flex items-center gap-2 shadow-xl transition-all min-h-[44px]"
              >
                {t.hero.ctaPrimary} <ArrowRight className="w-4 h-4" />
              </Link>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => openQuoteModal('Grey Material', true)}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-[#D4A62A]/45 text-white font-semibold text-sm transition-colors cursor-pointer backdrop-blur-sm min-h-[44px]"
              >
                {t.hero.ctaSecondary}
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Floating stack of three realistic fabric swatches with 3D tilt & interactive swap */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="lg:col-span-5"
          >
            <HeroSwatchStack city={data.company.city} />
          </motion.div>
        </div>
      </section>

      {/* MARQUEE TRUST BADGES */}
      <div className="bg-[#5E0B1D] border-y border-[#D4AF37]/40 py-3.5 overflow-hidden text-white/95 text-xs font-medium tracking-wide">
        <div className="animate-marquee flex items-center gap-10">
          {[...TRUST_BADGES, ...TRUST_BADGES].map((badge, i) => (
            <span key={i} className="inline-flex items-center gap-2 shrink-0">
              <CheckCircle2 className="w-4 h-4 text-[#E9C86B]" />
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT & LIVE TRADE METRICS */}
      <section className="py-20 max-w-[1240px] mx-auto px-4 sm:px-6">
        <FadeUp className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-[#D4A62A] rounded-full" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A47A14]">
                About {data.company.name}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4F1020] leading-[1.15]">
              Precision Raw Material Sourcing for India&apos;s Saree &amp; Dress Makers
            </h2>

            <p className="text-[#6E5A5E] leading-relaxed max-w-[60ch]">
              Headquartered in {data.company.city}, we bridge premier weaving looms and soft-flow
              dyeing houses with saree manufacturers, digital printers, and ethnic garment brands.
              Every lot undergoes strict GSM, reed-pick, and shrinkage verification before dispatch.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F1E7DD]/70 border border-[#D4A62A]/25">
                <ShieldCheck className="w-4 h-4 text-[#7C2D37] shrink-0" />
                <span className="text-xs font-semibold text-[#2A171B]">4-Point Loom Inspection</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F1E7DD]/70 border border-[#D4A62A]/25">
                <Truck className="w-4 h-4 text-[#7C2D37] shrink-0" />
                <span className="text-xs font-semibold text-[#2A171B]">Pan-India LR Dispatch</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4F1020] hover:bg-[#240710] text-[#F6E6A6] text-xs font-bold tracking-wide shadow-sm transition-colors"
              >
                <span>Read our full story</span>
                <ArrowRight className="w-4 h-4 text-[#F2D675]" />
              </Link>
            </div>
          </div>

          <StaggerContainer className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: Palette,
                label: 'Curated Dyed Shades',
                sub: 'Soft-flow AZO-free',
                value: 120,
                suffix: '+',
              },
              {
                icon: Layers,
                label: 'Mill-Grade Widths',
                sub: '44" & 58" Grey / Dyed',
                value: 2,
                suffix: ' Widths',
              },
              {
                icon: Clock,
                label: 'Trade Desk Reply',
                sub: 'Quotes & Rate Cards',
                value: 24,
                suffix: ' Hrs',
              },
              {
                icon: Truck,
                label: 'Sample Dispatch',
                sub: '1m Cuttings & Swatches',
                value: 48,
                suffix: ' Hrs',
              },
            ].map((stat, idx) => (
              <StaggerItem key={idx}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="group relative overflow-hidden bg-white p-5 sm:p-6 rounded-2xl border border-[#E6D8CC] hover:border-[#D4A62A] shadow-xs hover:shadow-lg transition-all h-full"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full bg-gold-gradient transition-all duration-500 ease-out"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-3xl font-bold tracking-tight flex items-baseline gap-1 text-[#4F1020]">
                        <span className="font-serif">
                          <AnimatedCounter target={stat.value} />
                        </span>
                        <span className="text-sm font-bold text-[#A47A14]">{stat.suffix}</span>
                      </div>
                      <div className="mt-2 text-sm font-bold text-[#2A171B]">{stat.label}</div>
                      <div className="text-xs text-[#6E5A5E] mt-0.5">{stat.sub}</div>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-[#F1E7DD] border border-[#D4A62A]/30 text-[#7C2D37] group-hover:bg-[#4F1020] group-hover:text-[#F2D675] flex items-center justify-center shrink-0 transition-colors duration-300">
                      <stat.icon className="w-5 h-5" />
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </FadeUp>
      </section>

      {/* CATEGORIES */}
      <section className="py-16 bg-white border-y border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                Product Categories
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#5E0B1D] mt-1">
                Core Raw Material Divisions
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[#5E0B1D] hover:text-[#D4AF37] inline-flex items-center gap-1 transition-colors"
            >
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.categories.map((cat) => (
              <StaggerItem key={cat._id}>
                <Link
                  href={`/products/${cat.slug}`}
                  className="group relative rounded-2xl overflow-hidden h-64 border border-[#D4AF37]/30 shadow-sm hover:shadow-xl transition-all block"
                >
                  <img
                    src={cat.image || '/images/hero-fabrics.jpg'}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3B0612]/90 via-[#5E0B1D]/40 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <h3 className="font-serif text-2xl font-bold group-hover:text-[#E9C86B] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-white/85 line-clamp-2 mt-1">{cat.description}</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Featured Inventory
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#5E0B1D] mt-2">
            Mill-Grade Grey &amp; Dyed Materials
          </h2>
          <p className="text-sm text-stone-600 mt-3">
            Available in standard 44&quot; and 58&quot; widths with transparent GSM specs and
            fast swatch dispatch.
          </p>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.map((product) => (
            <StaggerItem key={product._id} className="h-full">
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* WHY US & SIMPLE 4-STEP FLOW (Warm Linen & Gold Theme) */}
      <section className="py-20 bg-[#F1E7DD]/75 border-y border-[#E6D8CC]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-16">
          {/* 4 Strengths */}
          <div>
            <FadeUp className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A47A14]">
                Why Manufacturers Choose Us
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4F1020] mt-2">
                Built for Bulk Consistency &amp; Zero-Surprise Billing
              </h2>
            </FadeUp>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: ShieldCheck,
                  title: '4-Point Loom Inspection',
                  desc: 'Every grey lot is checked for reed marks, oil stains, and selvedge tension.',
                },
                {
                  icon: Award,
                  title: 'Batch Shade Continuity',
                  desc: 'Spectrophotometer-verified dyeing ensures repeat orders match your shade card.',
                },
                {
                  icon: Truck,
                  title: 'Pan-India Logistics',
                  desc: 'Daily LR dispatches to Surat, Mumbai, Delhi, Jaipur, Kolkata & Erode.',
                },
                {
                  icon: Layers,
                  title: 'Export-Ready Docs',
                  desc: 'HS-coded packing lists, GST invoices, and FOB/CIF readiness for global buyers.',
                },
              ].map((item, i) => (
                <StaggerItem key={i}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="group bg-white p-6 rounded-2xl border border-[#E6D8CC] hover:border-[#D4A62A] shadow-xs hover:shadow-md transition-all h-full"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FBF5F0] border border-[#D4A62A]/40 text-[#A47A14] group-hover:bg-[#4F1020] group-hover:text-[#F2D675] flex items-center justify-center mb-4 transition-colors duration-300">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#4F1020] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6E5A5E] leading-relaxed">{item.desc}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Simple Horizontal 4-Step Ordering Flow */}
          <div className="pt-10 border-t border-[#DFD2C5]">
            <FadeUp className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A47A14]">
                How Ordering Works
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4F1020] mt-1.5">
                4-Step B2B Procurement Flow
              </h2>
            </FadeUp>

            <StaggerContainer className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  step: '01',
                  title: 'Share Requirement',
                  desc: 'Select Grey or Dyed Material, specify GSM, width, and quantity.',
                },
                {
                  step: '02',
                  title: '48h Sample & Rate',
                  desc: 'Receive physical 1m cuttings and shade cards via courier.',
                },
                {
                  step: '03',
                  title: 'Lot & GST Invoice',
                  desc: 'Confirm shade/GSM approval and transparent GST billing.',
                },
                {
                  step: '04',
                  title: 'Transport Dispatch',
                  desc: 'Moisture-proof HDPE packing with instant LR tracking.',
                },
              ].map((p) => (
                <StaggerItem key={p.step}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="bg-white/90 p-5 rounded-2xl border border-[#E6D8CC] hover:border-[#D4A62A] shadow-2xs transition-all h-full"
                  >
                    <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FBF5F0] border border-[#D4A62A]/60 font-serif text-sm font-bold text-[#A47A14] mb-3">
                      {p.step}
                    </div>
                    <h3 className="font-semibold text-sm text-[#2A171B]">{p.title}</h3>
                    <p className="text-xs text-[#6E5A5E] mt-1 leading-relaxed">{p.desc}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Industries Served
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#5E0B1D] mt-2">
            Who Buys From Us
          </h2>
        </FadeUp>
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Saree Manufacturers', desc: 'RFD grey base & dyed saree lots' },
            { title: 'Digital & Rotary Printers', desc: 'Uniform-shrinkage grey fabrics' },
            { title: 'Dress & Kurti Makers', desc: 'Colour-fast dyed rolls & thaans' },
            { title: 'Job-Work Dyeing Houses', desc: 'Bulk loom-state grey cloth' },
          ].map((item, i) => (
            <StaggerItem key={i}>
              <HoverLiftCard className="p-6 rounded-2xl bg-white border border-stone-200 hover:border-[#D4AF37]/50 text-center shadow-xs hover:shadow-md transition-all h-full">
                <Factory className="w-7 h-7 text-[#D4AF37] mx-auto mb-3" />
                <h3 className="font-serif font-bold text-[#5E0B1D] text-lg">{item.title}</h3>
                <p className="text-xs text-stone-600 mt-1">{item.desc}</p>
              </HoverLiftCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* TESTIMONIALS */}
      {data.testimonials.length > 0 && (
        <section className="py-16 bg-white border-y border-stone-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <FadeUp className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                Client Trust
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#5E0B1D] mt-2">
                What Textile Buyers Say
              </h2>
            </FadeUp>
            <StaggerContainer className="grid md:grid-cols-3 gap-6">
              {data.testimonials.slice(0, 3).map((item) => (
                <StaggerItem key={item._id}>
                  <HoverLiftCard className="p-6 rounded-2xl bg-[#FBF8F3] border border-[#D4AF37]/25 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex gap-1 text-[#D4AF37] mb-3">
                        {Array.from({ length: item.rating || 5 }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm text-stone-700 italic leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-stone-200">
                      <div className="font-semibold text-sm text-[#5E0B1D]">{item.name}</div>
                      <div className="text-xs text-stone-500">
                        {item.role}, {item.company} ({item.city})
                      </div>
                    </div>
                  </HoverLiftCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* AEO FAQ BLOCKS */}
      {aeoFaqs.length > 0 && (
        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
          <FadeUp className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              Quick Answers
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#5E0B1D] mt-2">
              Frequently Asked Questions
            </h2>
          </FadeUp>
          <div className="space-y-3">
            {aeoFaqs.map((faq) => {
              const isOpen = openFaqId === faq._id;
              return (
                <div
                  key={faq._id}
                  className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq._id)}
                    className="w-full p-5 text-left font-semibold text-[#5E0B1D] text-sm sm:text-base cursor-pointer flex items-center justify-between gap-4"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#D4AF37] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-stone-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-6">
            <Link
              href="/faq"
              className="text-sm font-semibold text-[#5E0B1D] hover:text-[#D4AF37] transition-colors"
            >
              View all FAQs &rarr;
            </Link>
          </div>
        </section>
      )}

      {/* EXPORT READINESS BAND */}
      <section className="py-14 bg-[#F1E7DD] border-y border-[#D4A62A]/25">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 rounded-2xl bg-[#4F1020] text-[#F2D675] flex items-center justify-center shrink-0 shadow-md"
            >
              <Globe className="w-6 h-6" />
            </motion.div>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A47A14]">
                Global Roadmap
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4F1020] mt-0.5">
                Export supply is on the roadmap
              </h2>
              <p className="text-sm text-[#6E5A5E] mt-1 max-w-2xl">
                Built for international saree, dress, and garment buyers with HS Code 5407
                documentation, EXW/FOB/CIF readiness, and port dispatch support.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal('Grey Material', false)}
            className="shimmer-hover px-6 py-3 rounded-xl bg-[#7C2D37] hover:bg-[#4F1020] text-white font-semibold text-sm shrink-0 cursor-pointer transition-colors min-h-[44px]"
          >
            Discuss Export Supply
          </button>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 px-4 sm:px-6">
        <ScaleReveal>
          <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-[#5E0B1D] via-[#490816] to-[#3B0612] text-white p-8 sm:p-14 text-center shadow-2xl border border-[#D4AF37]/40">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Ready to Source Consistent Grey or Dyed Material?
            </h2>
            <p className="mt-3 text-white/85 max-w-2xl mx-auto text-sm sm:text-base">
              Request today&apos;s mill rate card or order a 1-meter sample swatch delivered to your
              factory in 24–48 hours.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => openQuoteModal('Grey Material', false)}
                className="shimmer-hover px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E9C86B] text-[#3B0612] font-bold text-sm cursor-pointer shadow-lg"
              >
                Get Bulk Quote
              </motion.button>
              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-[#D4AF37]/40 text-white font-semibold text-sm transition-colors"
              >
                Contact Trade Desk
              </Link>
            </div>
          </div>
        </ScaleReveal>
      </section>
    </>
  );
}
