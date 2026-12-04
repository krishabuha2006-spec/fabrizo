'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import SeoHead from '../components/SeoHead.jsx';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const { data } = useApp();
  const post = data.blogs.find((b) => b.slug === slug);

  if (!post) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#5E0B1D]">Article Not Found</h1>
        <Link href="/blog" className="mt-4 inline-block text-sm text-[#D4AF37] font-semibold">
          &larr; Back to Insights
        </Link>
      </div>
    );
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.publishedAt || post.createdAt,
    author: { '@type': 'Organization', name: data.company.name },
    publisher: { '@type': 'Organization', name: data.company.name },
  };

  return (
    <>
      <SeoHead
        title={post.seo?.title || post.title}
        description={post.seo?.description || post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        type="article"
        ogImage={post.coverImage}
        jsonLd={articleSchema}
      />

      <article className="pt-28 pb-20 max-w-3xl mx-auto px-4 sm:px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-[#5E0B1D] mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Insights
        </Link>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5E0B1D] leading-tight">
          {post.title}
        </h1>
        <div className="mt-3 text-xs text-stone-500 flex items-center gap-3">
          <span>By {post.author || data.company.name}</span>
          <span>&bull;</span>
          <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString()}</span>
        </div>

        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-72 object-cover rounded-2xl my-8 shadow-md"
          />
        )}

        <div className="prose prose-stone max-w-none whitespace-pre-line text-stone-700 leading-relaxed">
          {post.content}
        </div>
      </article>
    </>
  );
}
