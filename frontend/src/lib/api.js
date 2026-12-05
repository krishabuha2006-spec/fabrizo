const BACKEND_URL = (
  process.env.BACKEND_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://fabrizo-backend.vercel.app'
    : 'http://127.0.0.1:5000')
).replace(/\/$/, '');

export const DEFAULT_COMPANY = {
  name: 'Aadishiv Fabrizo',
  city: 'Surat',
  state: 'Gujarat',
  country: 'India',
  address: 'Plot 42, Textile Market Road, Ring Road, Surat - 395002',
  phone: '+91-9876543210',
  whatsapp: '919876543210',
  email: 'sales@aadishivfabrizo.com',
  gst: '24AABCU9603R1ZM',
};

async function safeFetchJson(path, fallback) {
  try {
    const res = await fetch(`${BACKEND_URL}${path}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return fallback;
    return await res.json();
  } catch {
    return fallback;
  }
}

export async function fetchInitialSiteData() {
  const [cfg, categories, products, blogs, faqs, testimonials] = await Promise.all([
    safeFetchJson('/api/public/site-config', null),
    safeFetchJson('/api/public/categories', []),
    safeFetchJson('/api/public/products', []),
    safeFetchJson('/api/public/blogs', []),
    safeFetchJson('/api/public/faqs', []),
    safeFetchJson('/api/public/testimonials', []),
  ]);

  return {
    company: cfg?.company || DEFAULT_COMPANY,
    siteUrl:
      cfg?.siteUrl || process.env.NEXT_PUBLIC_SITE_URL || 'https://fabrizo-frontend.vercel.app',
    categories: Array.isArray(categories) ? categories : [],
    products: Array.isArray(products) ? products : [],
    blogs: Array.isArray(blogs) ? blogs : [],
    faqs: Array.isArray(faqs) ? faqs : [],
    testimonials: Array.isArray(testimonials) ? testimonials : [],
  };
}
