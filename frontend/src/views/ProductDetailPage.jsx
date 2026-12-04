'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { PackageCheck, CheckCircle2, Globe2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductDetailPage() {
  const { category, product: productSlug } = useParams();
  const { data, tradeMode, openQuoteModal } = useApp();

  const product = data.products.find((p) => p.slug === productSlug);
  const [activeImg, setActiveImg] = useState(0);
  const [selectedShade, setSelectedShade] = useState('');

  if (!product) {
    return (
      <div className="pt-36 pb-24 text-center max-w-lg mx-auto px-4">
        <SeoHead title="Product Not Found" noIndex />
        <h1 className="font-serif text-3xl font-bold text-[#5E0B1D]">Material Not Found</h1>
        <Link
          href="/products"
          className="inline-block mt-6 px-6 py-3 rounded-xl bg-[#5E0B1D] text-white text-sm font-semibold"
        >
          Browse All Materials
        </Link>
      </div>
    );
  }

  const images =
    product.images?.length > 0
      ? product.images
      : ['/images/hero-fabrics.jpg'];

  const related = data.products.filter((p) => p._id !== product._id).slice(0, 3);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription || product.description,
    image: images,
    category: product.category?.name || 'Materials',
    brand: { '@type': 'Brand', name: data.company.name },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: data.siteUrl || '/' },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${data.siteUrl}/products` },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.category?.name || 'Materials',
        item: `${data.siteUrl}/products/${category || 'materials'}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: product.name,
        item: `${data.siteUrl}/products/${category || 'materials'}/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={product.seo?.title || `${product.name} Wholesaler`}
        description={product.seo?.description || product.shortDescription}
        canonicalPath={`/products/${category || 'materials'}/${product.slug}`}
        ogImage={images[0]}
        jsonLd={[productSchema, breadcrumbSchema]}
      />

      <div className="pt-28 pb-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-xs text-stone-500 mb-6">
          <Link href="/" className="hover:text-[#5E0B1D]">Home</Link> /{' '}
          <Link href="/products" className="hover:text-[#5E0B1D]">Products</Link> /{' '}
          <Link href={`/products/${product.category?.slug || 'materials'}`} className="hover:text-[#5E0B1D]">
            {product.category?.name || 'Materials'}
          </Link>{' '}
          / <span className="text-[#5E0B1D] font-medium">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-2xl overflow-hidden bg-white border border-stone-200 aspect-[4/3] shadow-sm">
              <img
                src={images[activeImg] || images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    className={`w-20 h-16 rounded-lg overflow-hidden border-2 cursor-pointer ${
                      activeImg === i ? 'border-[#D4AF37]' : 'border-stone-200'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-[#5E0B1D]/10 text-[#5E0B1D] text-xs font-semibold">
                {product.category?.name || 'Materials'}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5E0B1D] mt-3">
                {product.name}
              </h1>
              <p className="mt-3 text-stone-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-white border border-stone-200 text-sm">
              <div>
                <div className="text-xs text-stone-500">Minimum Order (MOQ)</div>
                <div className="font-semibold text-[#5E0B1D] flex items-center gap-1.5 mt-0.5">
                  <PackageCheck className="w-4 h-4 text-[#D4AF37]" />
                  {product.moq}
                </div>
              </div>
              <div>
                <div className="text-xs text-stone-500">Billing Unit</div>
                <div className="font-semibold text-[#5E0B1D] capitalize mt-0.5">{product.unit}</div>
              </div>
              <div className="col-span-2 pt-2 border-t border-stone-100">
                <div className="text-xs text-stone-500">Packaging</div>
                <div className="text-stone-700 mt-0.5">{product.packaging}</div>
              </div>
            </div>

            {/* Shade Card Swatches */}
            {product.shades?.length > 0 && (
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
                  Available Shade Card {selectedShade && `— Selected: ${selectedShade}`}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.shades.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedShade(`${s.name} (${s.code || s.hex})`)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs bg-white cursor-pointer transition ${
                        selectedShade.includes(s.name)
                          ? 'border-[#5E0B1D] ring-2 ring-[#D4AF37]/40'
                          : 'border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-stone-300"
                        style={{ backgroundColor: s.hex }}
                      />
                      <span className="font-medium text-[#1E232B]">{s.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Export Mode Fields */}
            {tradeMode === 'export' && product.exportDetails && (
              <div className="p-4 rounded-xl bg-[#5E0B1D]/5 border border-[#5E0B1D]/15 space-y-2 text-xs">
                <div className="font-semibold text-[#5E0B1D] flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#D4AF37]" /> Export Trade Specifications
                </div>
                <div className="grid grid-cols-2 gap-2 text-stone-700">
                  <div>HS Code: <strong>{product.exportDetails.hsCode}</strong></div>
                  <div>Incoterms: <strong>{product.exportDetails.incoterms}</strong></div>
                  <div>Currency: <strong>{product.exportDetails.currency}</strong></div>
                  <div>Port: <strong>{product.exportDetails.port}</strong></div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => openQuoteModal(product.name, false)}
                className="flex-1 min-w-[180px] py-3.5 px-6 rounded-xl bg-[#5E0B1D] hover:bg-[#3B0612] text-white font-semibold text-sm shadow-md cursor-pointer"
              >
                Product Enquiry
              </button>
              <button
                type="button"
                onClick={() => openQuoteModal(product.name, true)}
                className="flex-1 min-w-[180px] py-3.5 px-6 rounded-xl bg-[#D4AF37] hover:bg-[#E9C86B] text-[#3B0612] font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" /> Request Sample
              </button>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white p-7 rounded-2xl border border-stone-200">
            <h2 className="font-serif text-2xl font-bold text-[#5E0B1D] mb-5">
              Technical Specifications
            </h2>
            <div className="divide-y divide-stone-100">
              {(product.specs || []).map((s, idx) => (
                <div key={idx} className="py-3 grid grid-cols-3 gap-4 text-sm">
                  <div className="font-medium text-stone-500">{s.label}</div>
                  <div className="col-span-2 font-semibold text-[#1E232B]">{s.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white p-7 rounded-2xl border border-stone-200 space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#5E0B1D]">Ideal Applications</h2>
            <ul className="space-y-2.5">
              {(product.applications || []).map((app, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-sm text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl font-bold text-[#5E0B1D] mb-6">
              Related Materials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
