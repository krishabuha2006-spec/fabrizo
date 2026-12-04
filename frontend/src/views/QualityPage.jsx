'use client';

import React from 'react';
import { ShieldCheck, CheckCircle2, Microscope, Droplets, Ruler } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';
import { FadeUp, HoverLiftCard, ScaleReveal } from '../components/MotionPrimitives.jsx';

export default function QualityPage() {
  const { data } = useApp();
  return (
    <>
      <SeoHead
        title="Quality Assurance & Fabric Testing"
        description={`4-point fabric inspection, GSM verification, and ISO colour-fastness standards at ${data.company.name}.`}
        canonicalPath="/quality"
      />
      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
          <FadeUp className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              Quality Control
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#5E0B1D] mt-2 leading-tight">
              Zero-Compromise Fabric Inspection
            </h1>
            <p className="mt-4 text-stone-600 leading-relaxed">
              Every grey and dyed lot at {data.company.name} is verified against strict mill
              tolerances—including digital GSM checks, reed-pick counting, and spectrophotometer
              shade verification—before bale or roll packing.
            </p>
          </FadeUp>
          <ScaleReveal className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-xl">
              <img
                src="/images/quality-inspection.jpg"
                alt="4-Point Fabric Quality Inspection Table at Aadishiv Fabrizo"
                className="w-full h-[300px] sm:h-[340px] object-cover"
              />
            </div>
          </ScaleReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: Ruler,
              title: 'GSM & Width Tolerance',
              desc: 'Digital GSM cutting checks across left, centre, and right selvedges with ±2% tolerance.',
            },
            {
              icon: Microscope,
              title: '4-Point Loom Inspection',
              desc: 'We screen out reed marks, broken picks, and loom oil stains before dispatching grey cloth.',
            },
            {
              icon: Droplets,
              title: 'ISO Colour Fastness',
              desc: 'Dyed lots are tested for Grade 4-5 wash & rub fastness using AZO-free reactive/disperse dyes.',
            },
          ].map((q, i) => (
            <HoverLiftCard
              key={i}
              className="bg-white p-7 rounded-2xl border border-stone-200 hover:border-[#D4AF37]/50 shadow-xs hover:shadow-md transition-all"
            >
              <q.icon className="w-8 h-8 text-[#D4AF37] mb-4" />
              <h2 className="font-serif text-xl font-bold text-[#5E0B1D]">{q.title}</h2>
              <p className="text-sm text-stone-600 mt-2 leading-relaxed">{q.desc}</p>
            </HoverLiftCard>
          ))}
        </div>

        <FadeUp className="bg-gradient-to-r from-[#5E0B1D] to-[#3B0612] text-white p-8 sm:p-10 rounded-2xl border border-[#D4AF37]/30 grid sm:grid-cols-2 gap-6 items-center shadow-xl">
          <div>
            <ShieldCheck className="w-8 h-8 text-[#E9C86B] mb-3" />
            <h3 className="font-serif text-2xl font-bold">Pre-Dispatch Swatch Verification</h3>
            <p className="text-sm text-white/80 mt-2">
              Need a lab-dip or shrinkage test before confirming a bulk order? We ship 1-meter
              cuttings within 48 hours.
            </p>
          </div>
          <ul className="space-y-2.5 text-sm">
            {[
              'Controlled < 3% post-processing shrinkage',
              'Spectrophotometer shade-card matching',
              'Moisture-barrier HDPE bale & roll wrapping',
            ].map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E9C86B]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>
    </>
  );
}
