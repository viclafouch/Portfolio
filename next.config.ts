import type { NextConfig } from 'next'

const IS_TYPECHECKED_BY_TSRS_BEFORE_BUILD = true

const nextConfig: NextConfig = {
  typescript: { ignoreBuildErrors: IS_TYPECHECKED_BY_TSRS_BEFORE_BUILD },
  cacheComponents: true,
  partialPrefetching: true,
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
