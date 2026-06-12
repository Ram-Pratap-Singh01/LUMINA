import { FadeIn } from './FadeIn'
import { UnderlineLink } from './UnderlineLink'

interface ServiceCardProps {
  image: string
  title: string
  description: string
  ctaText: string
  ctaHref: string
}

export function ServiceCard({ image, title, description, ctaText, ctaHref }: ServiceCardProps) {
  return (
    <FadeIn className="flex flex-col">
      {/* Image */}
      <div className="image-zoom-container aspect-[16/10] overflow-hidden mb-8">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4 flex-1">
        <h3 className="font-display text-2xl md:text-3xl text-charcoal">{title}</h3>
        <p className="font-body text-charcoal/70 leading-relaxed text-base">{description}</p>
        <div className="mt-auto pt-4">
          <UnderlineLink href={ctaHref}>{ctaText}</UnderlineLink>
        </div>
      </div>
    </FadeIn>
  )
}
