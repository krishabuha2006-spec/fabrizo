const backendUrl = (
  process.env.BACKEND_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://fabrizo-backend.vercel.app'
    : 'http://127.0.0.1:5000')
).replace(/\/$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      { source: '/api/:path*', destination: `${backendUrl}/api/:path*` },
      { source: '/uploads/:path*', destination: `${backendUrl}/uploads/:path*` },
      { source: '/sitemap.xml', destination: `${backendUrl}/sitemap.xml` },
      { source: '/robots.txt', destination: `${backendUrl}/robots.txt` },
      { source: '/llms.txt', destination: `${backendUrl}/llms.txt` },
      { source: '/llms-full.txt', destination: `${backendUrl}/llms-full.txt` },
    ];
  },
};

export default nextConfig;
