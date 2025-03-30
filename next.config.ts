import { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['placeholder.com'],
    // Agar Next.js Image Component memberikan warning ketika rasio aspek tidak sesuai
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    // Memperbaiki masalah dengan rasio aspek pada gambar
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  env: {
    NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY,
  },
  experimental: {
    // Fitur experimental Next.js 15+
    serverActions: {
      bodySizeLimit: '2mb',
      allowedOrigins: ['localhost:3000', 'your-production-domain.com'],
    },
    typedRoutes: true,
    webVitalsAttribution: ['CLS', 'LCP', 'FCP', 'FID', 'INP', 'TTFB'],
    // Tambahkan opsi lain yang mungkin diperlukan
    optimizePackageImports: ['framer-motion'],
  },
  // Mengatasi masalah dengan CDN dan preloaded resources
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, must-revalidate',
          },
        ],
      },
    ]
  },
}


export default nextConfig













// KODE LAMA
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   images: {
//     domains: ['eightheme.com'],
//   },
// };

// export default nextConfig;
