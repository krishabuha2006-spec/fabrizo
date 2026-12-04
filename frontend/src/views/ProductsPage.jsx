'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Search, ChevronDown, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductsPage() {
  const { category } = useParams();
  const { data } = useApp();
  const [search, setSearch] = useState('');
  const [unitFilter, setUnitFilter] = useState('all');
  const [unitMenuOpen, setUnitMenuOpen] = useState(false);
  const unitMenuRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (unitMenuRef.current && !unitMenuRef.current.contains(e.target)) {
        setUnitMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const unitOptions = [
    { value: 'all', label: 'All Units' },
    { value: 'meter', label: 'Meter' },
    { value: 'thaan', label: 'Thaan' },
    { value: 'kg', label: 'Kg' },
  ];
  const activeUnitLabel = unitOptions.find((u) => u.value === unitFilter)?.label || 'All Units';

  const activeCategory = category
    ? data.categories.find((c) => c.slug === category)
    : null;

  const filtered = useMemo(() => {
    return data.products.filter((p) => {
      if (category && p.category?.slug !== category) return false;
      if (unitFilter !== 'all' && p.unit !== unitFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const inName = p.name.toLowerCase().includes(q);
        const inDesc = (p.shortDescription || '').toLowerCase().includes(q);
        const inSpecs = (p.specs || []).some((s) => s.value.toLowerCase().includes(q));
        if (!inName && !inDesc && !inSpecs) return false;
      }
      return true;
    });
  }, [data.products, category, unitFilter, search]);

  const pageTitle = activeCategory
    ? activeCategory.seo?.title || `${activeCategory.name} — Wholesale Textile Materials`
    : 'Grey & Dyed Textile Raw Materials';

  const pageDesc = activeCategory
    ? activeCategory.seo?.description || activeCategory.description
    : `Browse mill-grade Grey Material and Dyed Material from ${data.company.name} in ${data.company.city}.`;

  return (
    <>
      <SeoHead
        title={pageTitle}
        description={pageDesc}
        canonicalPath={category ? `/products/${category}` : '/products'}
      />

      <div className="pt-28 pb-14 bg-[#5E0B1D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-xs text-[#E9C86B] mb-2">
            <Link href="/" className="hover:underline">Home</Link> /{' '}
            <Link href="/products" className="hover:underline">Products</Link>
            {activeCategory && ` / ${activeCategory.name}`}
          </div>
          <h1 className="font-serif text-4xl font-bold">
            {activeCategory ? activeCategory.name : 'Textile Raw Materials'}
          </h1>
          <p className="mt-3 text-white/80 max-w-2xl text-sm sm:text-base">{pageDesc}</p>
        </div>
      </div>

      <section className="py-12 max-w-[1240px] mx-auto px-4 sm:px-6">
        {/* Stylish Theme-Matched Filter Bar */}
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E6D8CC] shadow-xs mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/products"
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                !category
                  ? 'bg-[#4F1020] text-[#F6E6A6] shadow-xs'
                  : 'bg-[#FBF5F0] text-[#6E5A5E] border border-[#E6D8CC] hover:border-[#D4A62A] hover:text-[#4F1020]'
              }`}
            >
              All Categories
            </Link>
            {data.categories.map((c) => (
              <Link
                key={c._id}
                href={`/products/${c.slug}`}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  category === c.slug
                    ? 'bg-[#4F1020] text-[#F6E6A6] shadow-xs'
                    : 'bg-[#FBF5F0] text-[#6E5A5E] border border-[#E6D8CC] hover:border-[#D4A62A] hover:text-[#4F1020]'
                }`}
              >
                {c.name}
              </Link>
            ))}
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-[#F1E7DD] text-[#4F1020] text-[11px] font-bold ml-1">
              {filtered.length} {filtered.length === 1 ? 'Fabric' : 'Fabrics'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {/* Custom Animated Maroon & Gold Unit Dropdown */}
            <div ref={unitMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setUnitMenuOpen((v) => !v)}
                aria-expanded={unitMenuOpen}
                className="w-full sm:w-36 px-4 py-2 rounded-full border border-[#DFD2C5] hover:border-[#D4A62A] bg-[#FBF5F0]/70 text-xs font-semibold text-[#2A171B] flex items-center justify-between gap-2 cursor-pointer transition-colors"
              >
                <span>{activeUnitLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#A47A14] transition-transform duration-200 ${
                    unitMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {unitMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-full sm:w-40 rounded-2xl bg-white border border-[#D4A62A]/45 shadow-xl py-1.5 z-30 overflow-hidden"
                  >
                    {unitOptions.map((opt) => {
                      const active = unitFilter === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setUnitFilter(opt.value);
                            setUnitMenuOpen(false);
                          }}
                          className={`w-full px-3.5 py-2 text-left text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#4F1020] text-[#F6E6A6]'
                              : 'text-[#2A171B] hover:bg-[#FBF5F0] hover:text-[#4F1020]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {active && <Check className="w-3.5 h-3.5 text-[#F2D675]" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Search Input */}
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#A47A14] absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search GSM, weave, fabric..."
                className="pl-9 pr-8 py-2 rounded-full border border-[#DFD2C5] bg-[#FBF5F0]/70 text-xs text-[#2A171B] placeholder:text-[#9A878B] w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-[#D4A62A]/60 focus:border-[#D4A62A] focus:bg-white transition-all"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 text-[#6E5A5E] hover:text-[#4F1020] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
            <p className="text-stone-600">No materials matched your filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

