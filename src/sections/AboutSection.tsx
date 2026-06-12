import { FadeIn } from '@/components/FadeIn'
import { SectionLabel } from '@/components/SectionLabel'
import { UnderlineLink } from '@/components/UnderlineLink'
import { GoldLine } from '@/components/GoldLine'
import { DotPattern } from '@/components/DotPattern'
import { siteContent } from '@/data/content'

export function AboutSection() {
  const { about } = siteContent

  return (
    <section id="about" className="bg-dusty-rose section-padding">
      <div className="container-lumina">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-16 lg:gap-24 items-center">
          {/* Left — Text */}
          <FadeIn className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <SectionLabel>{about.label}</SectionLabel>
              <GoldLine width="80px" />
            </div>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal leading-tight whitespace-pre-line">
              {about.heading}
            </h2>

            <div className="flex flex-col gap-5">
              {about.paragraphs.map((para, i) => (
                <p key={i} className="font-body text-charcoal/70 leading-relaxed text-base md:text-lg">
                  {para}
                </p>
              ))}
            </div>

            <UnderlineLink href={about.ctaHref}>{about.cta}</UnderlineLink>
          </FadeIn>

          {/* Right — Image */}
          <FadeIn delay={0.2} className="relative">
            <div className="relative">
              <div className="image-zoom-container aspect-[4/5] overflow-hidden">
                <img
                  src="/images/about-interior.jpg"
                  alt="Lumina Interiors studio designer working on a design concept"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative dot pattern */}
              <DotPattern className="absolute -bottom-6 -right-6 z-10" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
