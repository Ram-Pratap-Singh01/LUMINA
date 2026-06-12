import { FadeIn } from '@/components/FadeIn'
import { SectionLabel } from '@/components/SectionLabel'
import { GoldLine } from '@/components/GoldLine'
import { ServiceCard } from '@/components/ServiceCard'
import { siteContent } from '@/data/content'

export function ServicesSection() {
  return (
    <section id="services" className="bg-warm-white section-padding">
      <div className="container-lumina">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <div className="flex flex-col items-center gap-4 mb-6">
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal">
              Our Services
            </h2>
            <GoldLine width="80px" />
          </div>
          <p className="font-body text-charcoal/60 max-w-xl mx-auto leading-relaxed">
            From concept through to final styling, we offer a comprehensive suite of design services
            tailored to each client's unique vision and requirements.
          </p>
        </FadeIn>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {siteContent.services.map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}
