import { Router } from 'express';
import { env } from '../config/env.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';
import { Blog } from '../models/Blog.js';
import { Faq } from '../models/Faq.js';

const router = Router();

router.get('/robots.txt', (_req, res) => {
  res.type('text/plain');
  res.send(`User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${env.siteUrl}/sitemap.xml
`);
});

router.get('/sitemap.xml', async (_req, res, next) => {
  try {
    const [categories, products, blogs] = await Promise.all([
      Category.find({ isActive: true }).select('slug updatedAt').lean(),
      Product.find({ status: 'published' })
        .populate('category', 'slug')
        .select('slug category updatedAt')
        .lean(),
      Blog.find({ status: 'published' }).select('slug updatedAt').lean(),
    ]);

    const staticPaths = [
      '/',
      '/about',
      '/products',
      '/quality',
      '/delivery-payment',
      '/blog',
      '/faq',
      '/contact',
      '/privacy',
      '/terms',
    ];

    const urls = [
      ...staticPaths.map((p) => ({ loc: `${env.siteUrl}${p}`, priority: p === '/' ? '1.0' : '0.8' })),
      ...categories.map((c) => ({
        loc: `${env.siteUrl}/products/${c.slug}`,
        lastmod: c.updatedAt?.toISOString().split('T')[0],
        priority: '0.8',
      })),
      ...products.map((p) => ({
        loc: `${env.siteUrl}/products/${p.category?.slug || 'materials'}/${p.slug}`,
        lastmod: p.updatedAt?.toISOString().split('T')[0],
        priority: '0.9',
      })),
      ...blogs.map((b) => ({
        loc: `${env.siteUrl}/blog/${b.slug}`,
        lastmod: b.updatedAt?.toISOString().split('T')[0],
        priority: '0.7',
      })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.type('application/xml').send(xml);
  } catch (err) {
    next(err);
  }
});

router.get('/llms.txt', async (_req, res, next) => {
  try {
    const products = await Product.find({ status: 'published' })
      .populate('category', 'name slug')
      .lean();

    const text = `# ${env.company.name}

> B2B textile raw material trading company in ${env.company.city}, ${env.company.state}, ${env.company.country}, supplying mill-grade Grey Material and Dyed Material to saree and dress manufacturers.

## Business Details
- Company: ${env.company.name}
- Location: ${env.company.address}
- Phone: ${env.company.phone}
- Email: ${env.company.email}
- GSTIN: ${env.company.gst}
- Website: ${env.siteUrl}

## Core Products
${products
  .map(
    (p) =>
      `- [${p.name}](${env.siteUrl}/products/${p.category?.slug || 'materials'}/${p.slug}): ${p.shortDescription} (MOQ: ${p.moq})`
  )
  .join('\n')}

## Key Pages
- [About Us](${env.siteUrl}/about)
- [Product Catalog](${env.siteUrl}/products)
- [Quality Assurance](${env.siteUrl}/quality)
- [Delivery & Payment](${env.siteUrl}/delivery-payment)
- [FAQ](${env.siteUrl}/faq)
- [Contact & Bulk Quote](${env.siteUrl}/contact)
- [Full Machine-Readable Catalog](${env.siteUrl}/llms-full.txt)
`;
    res.type('text/plain; charset=utf-8').send(text);
  } catch (err) {
    next(err);
  }
});

router.get('/llms-full.txt', async (_req, res, next) => {
  try {
    const [products, faqs] = await Promise.all([
      Product.find({ status: 'published' }).populate('category', 'name slug').lean(),
      Faq.find({ isActive: true }).sort({ order: 1 }).lean(),
    ]);

    const text = `# ${env.company.name} — Complete B2B Textile Catalog & Knowledge Base

Company: ${env.company.name}
Address: ${env.company.address}
Phone: ${env.company.phone}
Email: ${env.company.email}
GSTIN: ${env.company.gst}
Trade Coverage: Pan-India Domestic (Export Ready: HS Code 5407, EXW/FOB/CIF)

## Products & Technical Specifications
${products
  .map((p) => {
    const specs = (p.specs || []).map((s) => `  - ${s.label}: ${s.value}`).join('\n');
    const shades = (p.shades || []).map((s) => `${s.name} (${s.code || s.hex})`).join(', ');
    return `### ${p.name}
URL: ${env.siteUrl}/products/${p.category?.slug || 'materials'}/${p.slug}
Category: ${p.category?.name || 'Materials'}
Summary: ${p.shortDescription}
Description: ${p.description}
Unit: ${p.unit}
MOQ: ${p.moq}
Packaging: ${p.packaging}
Shades: ${shades}
Export HS Code: ${p.exportDetails?.hsCode || '5407'} | Incoterms: ${p.exportDetails?.incoterms || 'EXW/FOB/CIF'}
Specifications:
${specs}`;
  })
  .join('\n\n')}

## Frequently Asked Questions (AEO)
${faqs.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n')}
`;
    res.type('text/plain; charset=utf-8').send(text);
  } catch (err) {
    next(err);
  }
});

export default router;

