'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';

export default function BlogPage() {
  const { data } = useApp();

  return (
    <>
      <SeoHead
        title="Textile Industry Insights & Sourcing Guides"
        description={`Technical articles on Grey Material inspection, Soft-Flow Dyeing, GSM selection, and saree fabric sourcing by ${data.company.name}.`}
        canonicalPath="/blog"
      />
      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            Knowledge Hub
          </span>
          <h1 className="font-serif text-4xl font-bold text-[#5E0B1D] mt-2">
            Textile Sourcing Insights
          </h1>
          <p className="mt-3 text-stone-600">
            Practical guides for saree weavers, digital printers, and dress manufacturers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.blogs.map((post) => (
            <article
              key={post._id}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
            >
              <Link href={`/blog/${post.slug}`} className="h-52 bg-stone-100 block overflow-hidden">
                <img
                  src={
                    post.coverImage ||
                    '/images/hero-fabrics.jpg'
                  }
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-stone-500 mb-2">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString()}</span>
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <h2 className="font-serif text-xl font-bold text-[#5E0B1D] hover:text-[#D4AF37]">
                    {post.title}
                  </h2>
                </Link>
                <p className="mt-2 text-sm text-stone-600 line-clamp-3 flex-1">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5E0B1D] hover:text-[#D4AF37]"
                >
                  Read Article <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
