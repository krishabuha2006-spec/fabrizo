'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function Footer() {
  const { data } = useApp();

  return (
    <footer className="bg-gradient-to-b from-[#490816] to-[#2B040D] text-white/80 border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full shadow-lg overflow-hidden flex items-center justify-center shrink-0">
              <img
                src="/images/logo-mark.png"
                alt={data.company.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-serif text-xl font-bold text-white leading-tight flex items-start gap-0.5 whitespace-nowrap">
                <span>{data.company.name}</span>
                <sup className="text-[9px] font-sans font-bold tracking-normal text-[#E9C86B] mt-0.5">
                  TM
                </sup>
              </h3>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-[#E9C86B] mt-1">
                Textile Raw Materials
              </span>
            </div>
          </div>
          <p className="text-sm text-white/75 leading-relaxed mb-4">
            B2B textile raw material trading house in {data.company.city}, supplying mill-grade
            Grey Material and Dyed Material to saree and dress manufacturers across India.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-[#D4AF37]/40 text-xs text-[#E9C86B]">
            <ShieldCheck className="w-4 h-4" />
            <span>GST Registered &amp; Export Ready</span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[#E9C86B] mb-4">
            Materials
          </h4>
          <ul className="space-y-2.5 text-sm">
            {data.categories.map((c) => (
              <li key={c._id}>
                <Link href={`/products/${c.slug}`} className="hover:text-[#E9C86B] transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
            {data.products.slice(0, 4).map((p) => (
              <li key={p._id}>
                <Link
                  href={`/products/${p.category?.slug || 'materials'}/${p.slug}`}
                  className="hover:text-[#E9C86B] transition-colors"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[#E9C86B] mb-4">
            Company &amp; Trade
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-[#E9C86B] transition-colors">About Us</Link></li>
            <li><Link href="/quality" className="hover:text-[#E9C86B] transition-colors">Quality Assurance</Link></li>
            <li><Link href="/delivery-payment" className="hover:text-[#E9C86B] transition-colors">Delivery &amp; Payment</Link></li>
            <li><Link href="/blog" className="hover:text-[#E9C86B] transition-colors">Industry Insights</Link></li>
            <li><Link href="/faq" className="hover:text-[#E9C86B] transition-colors">FAQs</Link></li>
            <li><Link href="/contact" className="hover:text-[#E9C86B] transition-colors">Contact &amp; Bulk Quote</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[#E9C86B] mb-4">
            Trade Desk
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{data.company.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href={`tel:${data.company.phone}`} className="hover:text-[#E9C86B] transition-colors">
                {data.company.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href={`mailto:${data.company.email}`} className="hover:text-[#E9C86B] transition-colors">
                {data.company.email}
              </a>
            </li>
            <li className="text-xs text-white/60 pt-1">GSTIN: {data.company.gst}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} {data.company.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Trade</Link>
            <Link href="/admin" className="hover:text-white">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
