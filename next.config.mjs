let userConfig = undefined
try {
  userConfig = await import('./v0-user-next.config')
} catch (e) {
  // ignore error
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  skipTrailingSlashRedirect: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Bypass Vercel /_next/image (quota exhausted -> 402); Cloudflare Images serves optimized assets directly via CDN.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    remotePatterns: [
      { protocol: 'https', hostname: 'imagedelivery.net' },
      { protocol: 'https', hostname: 'indiacsr.in' },
      { protocol: 'https', hostname: 'travtalkindia.com' },
      { protocol: 'https', hostname: 'www.gstatic.com' },
      { protocol: 'https', hostname: '*.public.blob.vercel-storage.com' },
    ],
  },
  experimental: {
    webpackBuildWorker: true,
  },
  compiler: {
    // Remove React properties in production
    reactRemoveProperties: process.env.NODE_ENV === 'production',
  },
  reactStrictMode: true,
  outputFileTracingIncludes: {
    '/api/admin/categories': ['./data/products.ts'],
    '/api/admin/categories/*': ['./data/products.ts'],
    '/api/admin/products': ['./data/products.ts'],
    '/api/admin/products/*': ['./data/products.ts'],
    '/api/admin/blogs': ['./data/blogs.ts'],
    '/api/admin/blogs/*': ['./data/blogs.ts'],
    '/api/homepage-blogs': ['./data/blogs.ts'],
    '/api/admin/news-events': ['./data/news-events.json'],
    '/api/news-events': ['./data/news-events.json'],
    '/news-and-updates': ['./data/news-events.json'],
    '/awards-and-recognitions': ['./data/news-events.json'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/secret-cms-login',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive, nosnippet',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive, nosnippet',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
        ],
      },
      {
        source: '/api/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive, nosnippet',
          },
        ],
      },
    ]
  },
}

async function mergeConfig(nextConfig, userConfig) {
  if (!userConfig) {
    return nextConfig
  }
  // If the user has a webpack function in their config, merge it with ours
  if (userConfig.webpack) {
    const originalWebpack = userConfig.webpack
    userConfig.webpack = (config, options) => {
      return originalWebpack(nextConfig.webpack(config, options), options)
    }
  }
  return { ...nextConfig, ...userConfig }
}

export default mergeConfig(nextConfig, userConfig?.default || userConfig)
