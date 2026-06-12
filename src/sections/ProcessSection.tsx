import { FadeIn } from '@/components/FadeIn'
import { StaggerContainer } from '@/components/StaggerContainer'
import { SectionLabel } from '@/components/SectionLabel'
import { GoldLine } from '@/components/GoldLine'
import { siteContent } from '@/data/content'

export function ProcessSection() {
  const { process } = siteContent

  return (
    <section id="process" className="bg-dusty-rose section-padding">
      <div className="container-lumina">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-16 items-start">
          {/* Left */}
          <FadeIn className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <SectionLabel>{process.label}</SectionLabel>
              <GoldLine width="60px" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal leading-tight whitespace-pre-line">
              {process.heading}
            </h2>
            <p className="font-body text-charcoal/70 leading-relaxed">
              {process.description}
            </p>
          </FadeIn>

          {/* Right — Steps */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {process.steps.map((step) => (
              <div key={step.number} className="flex flex-col gap-4">
                <span className="font-display text-5xl text-gold/30">{step.number}</span>
                <div className="w-px h-8 bg-gold/40" />
                <h3 className="font-display text-xl text-charcoal">{step.title}</h3>
                <p className="font-body text-charcoal/70 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
