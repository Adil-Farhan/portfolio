export const restorationTagline = ['An engineer by profession.', 'A restorer by nature.'] as const

export const personalSummary = 'I bring the precision of engineering, the mindset of restoration, and the discipline of fitness to transforming legacy .NET systems into modern, efficient, high-performing solutions.'

export const heroImages = {
  engineer: {
    avif: '/heroes/engineer-v1.avif',
    webp: '/heroes/engineer-v1.webp',
    mobileAvif: '/heroes/engineer-sm-v1.avif',
    mobileWebp: '/heroes/engineer-sm-v1.webp',
    alt: 'Adil Farhan working at his software engineering workstation',
  },
  lead: {
    avif: '/heroes/lead-v1.avif',
    webp: '/heroes/lead-v1.webp',
    mobileAvif: '/heroes/lead-sm-v1.avif',
    mobileWebp: '/heroes/lead-sm-v1.webp',
    alt: 'Adil Farhan seated in a warmly lit office wearing a black suit',
  },
} as const

export const heroImageSize = { width: 1254, height: 626 }
export type HeroImage = keyof typeof heroImages
