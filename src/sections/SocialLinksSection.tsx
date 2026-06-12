import { FadeIn } from '@/components/FadeIn'
import { GoldLine } from '@/components/GoldLine'
import { SocialIcons } from '@/components/SocialIcons'
import { siteContent } from '@/data/content'

const mosaicImages = [
  '/images/social-mosaic-1.jpg',
  '/images/social-mosaic-2.jpg',
  '/images/social-mosaic-3.jpg',
  '/images/social-mosaic-4.jpg',
  '/images/social-mosaic-5.jpg',
  '/images/social-mosaic-6.jpg',
]

export function SocialLinksSection() {
  const { studio } = siteContent

  return (
    <section id="social" className="bg-warm-white section-padding">
      <div className="container-lumina">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-16 items-center">
          {/* Left — Image mosaic */}
          <FadeIn>
            <div className="grid grid-cols-3 gap-2">
              {mosaicImages.map((src, i) => (
                <div key={i} className="image-zoom-container aspect-square overflow-hidden">
                  <img
                    src={src}
                    alt={`Lumina Interiors project inspiration ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Right — CTA */}
          <FadeIn delay={0.2} className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <GoldLine width="60px" />
              <h2 className="font-display text-4xl md:text-5xl text-charcoal leading-tight">
                Follow Our Journey
              </h2>
            </div>
            <p className="font-body text-charcoal/70 leading-relaxed">
              Daily inspiration, behind-the-scenes moments, and finished spaces from our studio.
              Follow along for a window into our creative process.
            </p>
            <div className="flex flex-col gap-3">
              <p className="font-body text-xs uppercase tracking-widest text-charcoal/50">
                Find us on
              </p>
              <SocialIcons
                size={22}
                className="text-charcoal"
                links={{
                  instagram: studio.instagram,
                  pinterest: studio.pinterest,
                  facebook: studio.facebook,
                  linkedin: studio.linkedin,
                }}
              />
            </div>
            <p className="font-body text-sm text-gold">
              @luminainteriors
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
