import { FadeIn } from '@/components/FadeIn'
import { SectionLabel } from '@/components/SectionLabel'
import { GoldLine } from '@/components/GoldLine'
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider'
import { siteContent } from '@/data/content'

export function BeforeAfterSection() {
  const { beforeAfter } = siteContent

  return (
    <section id="before-after" className="bg-charcoal section-padding">
      <div className="container-lumina">
        {/* Header */}
        <FadeIn className="text-center mb-12">
          <div className="flex flex-col items-center gap-4 mb-6">
            <SectionLabel light>{beforeAfter.label}</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl text-warm-white leading-tight whitespace-pre-line">
              {beforeAfter.heading}
            </h2>
            <GoldLine width="80px" />
          </div>
          <p className="font-body text-warm-white/60 max-w-xl mx-auto leading-relaxed">
            {beforeAfter.description}
          </p>
        </FadeIn>

        {/* Slider */}
        <FadeIn delay={0.2}>
          <div className="max-w-5xl mx-auto">
            <BeforeAfterSlider
              beforeImage={beforeAfter.beforeImage}
              afterImage={beforeAfter.afterImage}
            />
            <p className="font-body text-xs uppercase tracking-widest text-warm-white/40 text-center mt-6">
              {beforeAfter.caption}
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
