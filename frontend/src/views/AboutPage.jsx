'use client';

import React from 'react';
import { Award, Building2, Globe2, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';

export default function AboutPage() {
  const { data } = useApp();

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: data.company.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: data.company.address,
      addressLocality: data.company.city,
      addressRegion: data.company.state,
      addressCountry: 'IN',
    },
    telephone: data.company.phone,
    email: data.company.email,
    url: data.siteUrl,
  };

  return (
    <>
      <SeoHead
        title="About Us"
        description={`Learn about ${data.company.name}, a leading B2B textile raw material trading company in ${data.company.city} supplying Grey & Dyed Material.`}
        canonicalPath="/about"
        jsonLd={[localBusinessSchema]}
      />

      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            About Our Trading House
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#5E0B1D] mt-2">
            Your Reliable Raw Material Backbone in {data.company.city}
          </h1>
          <p className="mt-4 text-stone-600 text-lg leading-relaxed">
            {data.company.name} specializes in trading mill-grade Grey Material and Dyed Material
            tailored for saree weavers, digital printing units, and dress manufacturers across
            India.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <img
            src="/images/hero-fabrics.jpg"
            alt="Textile warehouse and inspection"
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />
          <div className="space-y-4 text-stone-700 leading-relaxed text-sm sm:text-base">
            <h2 className="font-serif text-2xl font-bold text-[#5E0B1D]">
              From Loom-State Grey to Custom Soft-Flow Dyed Lots
            </h2>
            <p>
              We partner directly with modern air-jet and rapier weaving mills as well as
              certified process houses. By controlling yarn count consistency, EPI/PPI density,
              and soft-flow dyeing recipes, we eliminate costly production rejections for our
              buyers.
            </p>
            <p>
              Currently serving domestic manufacturing hubs across Gujarat, Maharashtra,
              Rajasthan, Delhi NCR, Tamil Nadu, and West Bengal, our operations are structured
              with HS-coded specifications and export-grade packaging to seamlessly support
              international buyers.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Building2, title: 'Direct Mill Sourcing', desc: 'Competitive B2B wholesale rates with zero middlemen.' },
            { icon: ShieldCheck, title: 'GST & Trade Compliant', desc: `Registered GSTIN (${data.company.gst}) with transparent invoicing.` },
            { icon: Award, title: 'Consistent GSM & Width', desc: 'Verified 44" and 58" fabric widths across repeat orders.' },
            { icon: Globe2, title: 'Export-Ready Ops', desc: 'HS 5407 documentation, EXW/FOB/CIF terms prepared.' },
          ].map((c, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs">
              <c.icon className="w-7 h-7 text-[#D4AF37] mb-3" />
              <h3 className="font-serif font-bold text-lg text-[#5E0B1D]">{c.title}</h3>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
