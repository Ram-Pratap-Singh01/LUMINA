import { FadeIn } from '@/components/FadeIn'
import { SectionLabel } from '@/components/SectionLabel'
import { GoldLine } from '@/components/GoldLine'
import { FAQAccordion } from '@/components/FAQAccordion'
import { siteContent } from '@/data/content'

export function FAQSection() {
  return (
    <section id="faq" className="bg-terracotta section-padding">
      <div className="container-lumina">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <FadeIn className="text-center mb-14">
            <div className="flex flex-col items-center gap-4 mb-6">
              <SectionLabel className="text-warm-white/70">Common Questions</SectionLabel>
              <h2 className="font-display text-4xl md:text-5xl text-warm-white leading-tight">
                Frequently Asked
              </h2>
              <GoldLine width="80px" />
            </div>
            <p className="font-body text-warm-white/70 leading-relaxed">
              Everything you need to know before starting your design journey with us.
            </p>
          </FadeIn>

          {/* Accordion */}
          <FadeIn delay={0.1}>
            <div className="bg-warm-white/95 backdrop-blur-sm">
              <div className="px-8 py-2">
                <FAQAccordion items={siteContent.faq} />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
