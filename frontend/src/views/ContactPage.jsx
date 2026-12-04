'use client';

import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';
import InquiryForm from '../components/InquiryForm.jsx';

export default function ContactPage() {
  const { data } = useApp();

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: data.company.name,
    telephone: data.company.phone,
    email: data.company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: data.company.address,
      addressLocality: data.company.city,
      addressRegion: data.company.state,
      addressCountry: data.company.country,
    },
  };

  return (
    <>
      <SeoHead
        title={`Contact Us — Textile Raw Material Trader in ${data.company.city}`}
        description={`Contact ${data.company.name} in ${data.company.city} for bulk Grey Material and Dyed Material rates, sample swatches, and B2B inquiries.`}
        canonicalPath="/contact"
        jsonLd={localBusinessSchema}
      />

      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Trade Desk
          </span>
          <h1 className="font-serif text-4xl font-bold text-[#5E0B1D] mt-2">
            Contact {data.company.name}
          </h1>
          <p className="mt-3 text-stone-600">
            Reach out for mill rate cards, custom dyeing inquiries, or sample swatch requests.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#5E0B1D] text-white p-7 rounded-2xl space-y-5">
              <h2 className="font-serif text-2xl font-bold">Direct Contact</h2>
              <div className="space-y-4 text-sm text-white/85">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E9C86B] shrink-0 mt-0.5" />
                  <span>{data.company.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#E9C86B] shrink-0" />
                  <a href={`tel:${data.company.phone}`}>{data.company.phone}</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#E9C86B] shrink-0" />
                  <a href={`mailto:${data.company.email}`}>{data.company.email}</a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#E9C86B] shrink-0" />
                  <span>Mon – Sat: 9:30 AM – 7:00 PM IST</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/15 text-xs text-white/70">
                GSTIN: {data.company.gst}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-7 sm:p-8 rounded-2xl border border-stone-200 shadow-xs">
            <h2 className="font-serif text-2xl font-bold text-[#5E0B1D] mb-5">
              General Inquiry Form
            </h2>
            <InquiryForm type="general" sourcePage="/contact" />
          </div>
        </div>
      </div>
    </>
  );
}
