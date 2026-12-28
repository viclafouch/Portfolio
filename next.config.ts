import type { NextConfig } from 'next'

const IS_TYPECHECKED_BY_TSRS_BEFORE_BUILD = true

const SECURITY_HEADERS = [
  {
    key: 'Content-Security-Policy',
    value:
      "object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
  }
]

const nextConfig: NextConfig = {
  typescript: { ignoreBuildErrors: IS_TYPECHECKED_BY_TSRS_BEFORE_BUILD },
  cacheComponents: true,
  partialPrefetching: true,
  headers: () => {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.dev.to'
      },
      {
        protocol: 'https',
        hostname: 'media2.dev.to'
      }
    ]
  },
  trailingSlash: true
}

export default nextConfig
