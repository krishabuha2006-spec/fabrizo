'use client';

import React from 'react';
import { Truck, CreditCard, Globe2, Package } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';

export default function DeliveryPaymentPage() {
  const { data } = useApp();
  return (
    <>
      <SeoHead
        title="Delivery, Packaging & Payment Terms"
        description={`Pan-India textile transport dispatch, thaan/roll packaging, GST billing, and export-ready Incoterms from ${data.company.name}.`}
        canonicalPath="/delivery-payment"
      />
      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Logistics &amp; Trade Terms
          </span>
          <h1 className="font-serif text-4xl font-bold text-[#5E0B1D] mt-2">
            Delivery, Packaging &amp; Payment
          </h1>
          <p className="mt-3 text-stone-600">
            Transparent B2B terms designed for smooth factory replenishment across India and
            future international exports.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-7 rounded-2xl border border-stone-200 space-y-3">
            <Truck className="w-7 h-7 text-[#D4AF37]" />
            <h2 className="font-serif text-xl font-bold text-[#5E0B1D]">Pan-India Dispatch</h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Ready stock dispatches within 48–72 hours via trusted textile transport agencies
              with instant LR / Bilty sharing and e-Way Bill compliance.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-stone-200 space-y-3">
            <Package className="w-7 h-7 text-[#D4AF37]" />
            <h2 className="font-serif text-xl font-bold text-[#5E0B1D]">Packing Standards</h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Supplied in 20m / 25m folded thaans or 50m / 100m paper-tube rolls, double-wrapped
              in polybags and moisture-resistant HDPE bale cloth.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-stone-200 space-y-3">
            <CreditCard className="w-7 h-7 text-[#D4AF37]" />
            <h2 className="font-serif text-xl font-bold text-[#5E0B1D]">Payment &amp; GST</h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              NEFT / RTGS / IMPS bank transfer against proforma invoice. Full GST input-tax
              credit invoices issued under GSTIN {data.company.gst}.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-stone-200 space-y-3">
            <Globe2 className="w-7 h-7 text-[#D4AF37]" />
            <h2 className="font-serif text-xl font-bold text-[#5E0B1D]">Export-Ready Terms</h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Prepared for EXW, FOB (Hazira / Nhava Sheva JNPT), and CIF shipments with HS 5407
              documentation and USD/INR proforma support.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
