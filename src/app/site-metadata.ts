import type { Metadata } from 'next'

export const siteUrl = 'https://www.adilfarhan.com'
export const linkedInUrl = 'https://www.linkedin.com/in/adil-farhan1453'
export const publicPaths = ['/', '/projects', '/about', '/contact'] as const
export const profileImage = { src: '/adil-farhan-cinematic-hero.png', width: 1672, height: 941 }

export function pageMetadata(path: typeof publicPaths[number], title: string, description: string): Metadata {
  const image = {
    url: siteUrl + profileImage.src,
    width: profileImage.width,
    height: profileImage.height,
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
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
