import type { MetadataRoute } from 'next'
import { PAGES, SITE_URL } from '~/constants/site'

const sitemap = (): MetadataRoute.Sitemap => {
  return PAGES.map((page) => {
    return { url: new URL(page.href, SITE_URL).toString() }
  })
}

export default sitemap
