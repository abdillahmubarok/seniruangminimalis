import type { NextConfig } from "next";

/**
 * Next.js configuration optimized for Next.js 15+, React 19, and App Router
 * with focus on caching and performance
 */
const nextConfig: NextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // Server External Packages (moved from experimental in Next.js 15+)
  serverExternalPackages: ["sharp"],

  // App Router specific settings
  experimental: {
    // Enable optimized bundle splitting
    optimizePackageImports: ["react", "react-dom", "@heroicons/react"],
    // Speed up Next.js runtime if your server supports it
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },

  // Static image optimization
  images: {
    domains: ["eightheme.com"],
    // Modern image formats for better performance
    formats: ["image/avif", "image/webp"],
    // Cache optimization for images (30 days)
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Disable image optimization in development for faster builds
    unoptimized: process.env.NODE_ENV === "development",
    // Set reasonable image size limits
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },

  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Cache configuration
  staticPageGenerationTimeout: 120,
  // Enable compression for better performance
  compress: true,
  // Configure HTTP caching
  headers: async () => {
    return [
      {
        // Apply these headers to all routes
        source: "/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
      {
        // Special caching for static assets
        source: "/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // API routes with shorter cache time
        source: "/api/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=60, s-maxage=3600, stale-while-revalidate=3600",
          },
        ],
      },
    ];
  },

  // Output static HTML files when possible
  output: "standalone",

  // Configure redirects for moved content
  async redirects() {
    return [];
  },

  // Configure rewrites for cleaner URLs
  async rewrites() {
    return [];
  },

  // Webpack configuration for additional optimizations
  webpack: (config, { dev, isServer }) => {
    // Add your custom webpack configurations here if needed
    
    // Optimize CSS
    if (!dev && !isServer) {
      // Ensure unused CSS is removed in production
      config.optimization.splitChunks.cacheGroups = {
        ...config.optimization.splitChunks.cacheGroups,
        styles: {
          name: 'styles',
          test: /\.(css|scss)$/,
          chunks: 'all',
          enforce: true,
        },
      };
    }

    return config;
  },

  // Enable source maps in production for error tracking
  productionBrowserSourceMaps: false,

  // Configure environment variables that should be available to the browser
  env: {
    NEXT_PUBLIC_APP_STAGE: process.env.NEXT_PUBLIC_APP_STAGE || 'development',
  },
};

export default nextConfig;