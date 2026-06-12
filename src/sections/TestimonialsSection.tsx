import { FadeIn } from '@/components/FadeIn'
import { SectionLabel } from '@/components/SectionLabel'
import { GoldLine } from '@/components/GoldLine'
import { Carousel } from '@/components/Carousel'
import { TestimonialCard } from '@/components/TestimonialCard'
import { siteContent } from '@/data/content'
import { useIsDesktop, useIsTablet } from '@/hooks/useMediaQuery'

export function TestimonialsSection() {
  const isDesktop = useIsDesktop()
  const isTablet = useIsTablet()
  const slidesPerView = isDesktop ? 3 : isTablet ? 2 : 1

  return (
    <section id="testimonials" className="bg-sage-green section-padding">
      <div className="container-lumina">
        {/* Header */}
        <FadeIn className="mb-12">
          <div className="flex flex-col gap-4 mb-6">
            <SectionLabel>Client Stories</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl text-warm-white leading-tight">
              What Our Clients Say
            </h2>
            <GoldLine width="80px" />
          </div>
        </FadeIn>

        {/* Carousel */}
        <FadeIn delay={0.2}>
          <Carousel slidesPerView={slidesPerView} gap={24}>
            {siteContent.testimonials.map((testimonial, i) => (
              <TestimonialCard key={i} {...testimonial} />
            ))}
          </Carousel>
        </FadeIn>
      </div>
    </section>
  )
}
