import type { MetadataRoute } from 'next'
import { publicPaths, siteUrl } from './site-metadata'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: siteUrl + path }))
}
