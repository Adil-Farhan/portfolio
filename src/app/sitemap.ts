import type { MetadataRoute } from 'next'
import { pageUrl, publicPaths } from './site-metadata'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: pageUrl(path) }))
}
