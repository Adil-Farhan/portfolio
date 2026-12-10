import type { Metadata } from 'next'

export const siteUrl = 'https://www.adilfarhan.com'
export const linkedInUrl = 'https://www.linkedin.com/in/adil-farhan1453'
export const publicPaths = ['/', '/projects', '/about', '/contact'] as const

export function pageMetadata(path: typeof publicPaths[number], title: string, description: string): Metadata {
  const image = {
    url: siteUrl + '/adil-farhan-hero.jpg',
    width: 792,
    height: 1280,
    alt: 'Adil Farhan',
  }
  return {
    title,
    description,
    alternates: { canonical: siteUrl + path },
    openGraph: {
      type: 'website',
      siteName: 'Adil Farhan',
      url: siteUrl + path,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary', title, description, images: [image] },
  }
}
