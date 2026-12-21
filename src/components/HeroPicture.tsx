import { heroImages, heroImageSize, type HeroImage } from '@/data/profile'

export default function HeroPicture({ variant, eager = false, decorative = false }: {
  variant: HeroImage
  eager?: boolean
  decorative?: boolean
}) {
  const image = heroImages[variant]

  return (
    <picture>
      <source media="(max-width: 780px)" type="image/avif" srcSet={image.mobileAvif} width={720} height={534} />
      <source media="(max-width: 780px)" type="image/webp" srcSet={image.mobileWebp} width={720} height={534} />
      <source type="image/avif" srcSet={image.avif} />
      {/* The supplied AVIF/WebP crops are pre-optimized for the static export. */}
      <img
        src={image.webp}
        {...heroImageSize}
        alt={decorative ? '' : image.alt}
        fetchPriority={eager ? 'high' : 'low'}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  )
}
