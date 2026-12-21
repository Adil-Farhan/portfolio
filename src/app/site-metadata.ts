import type { Metadata } from 'next'
import { heroImages, heroImageSize } from '@/data/profile'

export const siteUrl = 'https://adilfarhan.com'
export const linkedInUrl = 'https://www.linkedin.com/in/adil-farhan1453'
export const publicPaths = ['/', '/projects', '/about', '/contact'] as const

type PublicPath = typeof publicPaths[number]

export function pageUrl(path: PublicPath): string {
  return path === '/' ? siteUrl : siteUrl + path
}

export function pageMetadata(path: PublicPath, title: string, description: string): Metadata {
  const url = pageUrl(path)
  const hero = path === '/about' ? heroImages.lead : heroImages.engineer
  const image = {
    url: siteUrl + hero.webp,
    ...heroImageSize,
    alt: 'Adil Farhan',
  }
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website',
      siteName: 'Adil Farhan',
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
