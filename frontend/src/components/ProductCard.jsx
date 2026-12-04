'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, PackageCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function ProductCard({ product }) {
  const { openQuoteModal, tradeMode } = useApp();
  const catSlug = product.category?.slug || 'materials';
  const detailUrl = `/products/${catSlug}/${product.slug}`;
  const img = product.images?.[0] || '/images/hero-fabrics.jpg';

  const gsmSpec = product.specs?.find((s) => s.label?.toLowerCase().includes('gsm'))?.value;
  const widthSpec = product.specs?.find((s) => s.label?.toLowerCase().includes('width'))?.value;

  return (
    <div className="group bg-white rounded-2xl border border-[#E6D8CC] hover:border-[#D4A62A] overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      <Link href={detailUrl} className="relative h-40 overflow-hidden bg-[#F1E7DD] block shrink-0">
        <img
          src={img}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#240710]/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        <div className="absolute top-2.5 left-2.5">
          <span className="px-2.5 py-0.5 rounded-full bg-[#240710]/85 text-[#F6E6A6] border border-[#D4A62A]/40 text-[10px] font-semibold backdrop-blur-md">
            {product.category?.name || 'Materials'}
          </span>
        </div>
      </Link>

      <div className="p-4 flex-1 flex flex-col">
        <Link href={detailUrl}>
          <h3 className="font-serif text-lg font-bold text-[#4F1020] group-hover:text-[#7C2D37] transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs text-[#6E5A5E] line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Dynamic Key Specs */}
        {(gsmSpec || widthSpec) && (
          <div className="mt-2.5 flex flex-wrap gap-1">
            {gsmSpec && (
              <span className="px-2 py-0.5 rounded bg-[#FBF5F0] border border-[#E6D8CC] text-[10px] font-medium text-[#2A171B]">
                {gsmSpec}
              </span>
            )}
            {widthSpec && (
              <span className="px-2 py-0.5 rounded bg-[#FBF5F0] border border-[#E6D8CC] text-[10px] font-medium text-[#2A171B]">
                {widthSpec.split('(')[0].trim()}
              </span>
            )}
          </div>
        )}

        {/* Shade swatches */}
        {product.shades?.length > 0 && (
          <div className="mt-2.5 flex items-center gap-1">
            <span className="text-[11px] text-[#6E5A5E] mr-0.5">Shades:</span>
            {product.shades.slice(0, 5).map((s, idx) => (
              <span
                key={idx}
                title={`${s.name} ${s.code ? `(${s.code})` : ''}`}
                className="w-3.5 h-3.5 rounded-full border border-stone-300 shadow-2xs"
                style={{ backgroundColor: s.hex }}
              />
            ))}
          </div>
        )}

        <div className="mt-auto pt-3">
          <div className="pt-2.5 border-t border-[#F1E7DD] flex items-center justify-between gap-2 text-[11px] text-[#6E5A5E]">
            <span className="inline-flex items-center gap-1 font-medium truncate">
              <PackageCheck className="w-3.5 h-3.5 text-[#A47A14] shrink-0" />
              <span className="truncate">MOQ: {product.moq}</span>
            </span>
            {tradeMode === 'export' && product.exportDetails?.hsCode && (
              <span className="px-1.5 py-0.5 rounded bg-[#F1E7DD] text-[#4F1020] font-mono text-[10px] font-semibold shrink-0">
                HS {product.exportDetails.hsCode}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => openQuoteModal(product.name, false)}
              className="shimmer-hover flex-1 py-2 px-3 rounded-lg bg-[#4F1020] hover:bg-[#240710] text-[#F6E6A6] text-xs font-semibold transition-colors cursor-pointer"
            >
              Enquire
            </button>
            <Link
              href={detailUrl}
              className="py-2 px-3 rounded-lg border border-[#DFD2C5] hover:border-[#4F1020] text-[#4F1020] text-xs font-semibold inline-flex items-center gap-1 transition-colors"
            >
              Specs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
