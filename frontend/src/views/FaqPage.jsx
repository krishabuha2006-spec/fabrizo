'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';

export default function FaqPage() {
  const { data } = useApp();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions — Grey & Dyed Material"
        description={`Answers about grey fabric, dyed vs grey difference, MOQ, sample swatch dispatch, and bulk delivery from ${data.company.name}.`}
        canonicalPath="/faq"
        jsonLd={faqSchema}
      />

      <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Buyer Knowledge Base
          </span>
          <h1 className="font-serif text-4xl font-bold text-[#5E0B1D] mt-2">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="space-y-4">
          {data.faqs.map((faq) => (
            <details
              key={faq._id}
              open={faq.isAeoFeatured}
              className="group bg-white rounded-2xl border border-stone-200 p-6 shadow-xs"
            >
              <summary className="font-serif text-lg font-bold text-[#5E0B1D] cursor-pointer list-none flex items-center justify-between gap-4">
                <span>{faq.question}</span>
                <ChevronDown className="w-5 h-5 text-[#D4AF37] shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-3 text-sm text-stone-600 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
