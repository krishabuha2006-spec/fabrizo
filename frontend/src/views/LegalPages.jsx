'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';

export function PrivacyPage() {
  const { data } = useApp();
  return (
    <>
      <SeoHead title="Privacy Policy" canonicalPath="/privacy" />
      <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
        <h1 className="font-serif text-3xl font-bold text-[#5E0B1D]">Privacy Policy</h1>
        <p className="text-sm text-stone-600 leading-relaxed">
          {data.company.name} respects your business confidentiality. Information submitted through
          our inquiry forms or AI trade assistant (name, company, phone, email, city, and fabric
          requirements) is used solely to prepare quotations, dispatch sample swatches, and fulfill
          orders.
        </p>
        <p className="text-sm text-stone-600 leading-relaxed">
          We never sell or rent buyer data to third parties. For data deletion requests, email{' '}
          <a href={`mailto:${data.company.email}`} className="text-[#5E0B1D] underline">
            {data.company.email}
          </a>
          .
        </p>
      </div>
    </>
  );
}

export function TermsPage() {
  const { data } = useApp();
  return (
    <>
      <SeoHead title="Terms of Trade" canonicalPath="/terms" />
      <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
        <h1 className="font-serif text-3xl font-bold text-[#5E0B1D]">Terms of Trade</h1>
        <p className="text-sm text-stone-600 leading-relaxed">
          All B2B quotations issued by {data.company.name} are subject to raw yarn market validity
          and stock availability. Standard GSM tolerance is ±3% and dyed shade tolerance follows
          commercial Delta-E limits. Claims regarding grey or dyed defects must be reported prior to
          cutting or processing.
        </p>
      </div>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found" noIndex />
      <div className="pt-36 pb-24 text-center px-4">
        <h1 className="font-serif text-5xl font-bold text-[#5E0B1D]">404</h1>
        <p className="mt-3 text-stone-600">The page you are looking for does not exist.</p>
        <Link
          href="/"
          className="mt-6 inline-block px-6 py-3 rounded-xl bg-[#5E0B1D] text-white text-sm font-semibold"
        >
          Return Home
        </Link>
      </div>
    </>
  );
}
