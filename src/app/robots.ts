import type { MetadataRoute } from 'next'
import { SITE_URL } from '~/constants/site'

const robots = (): MetadataRoute.Robots => {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', SITE_URL).toString()
  }
}

export default robots
