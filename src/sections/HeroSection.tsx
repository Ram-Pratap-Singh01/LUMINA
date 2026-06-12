import { useEffect } from 'react'
import gsap from 'gsap'
import { PillButton } from '@/components/PillButton'
import { ScrollIndicator } from '@/components/ScrollIndicator'
import { siteContent } from '@/data/content'

export function HeroSection() {
  const { hero } = siteContent

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const tl = gsap.timeline({ delay: 0.3 })
    tl.from('.hero-logo', { opacity: 0, scale: 0.8, duration: 0.8, ease: 'power2.out' })
      .from('.hero-heading', { opacity: 0, y: 30, duration: 0.8, ease: 'power2.out' }, '-=0.4')
      .from('.hero-sub', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' }, '-=0.5')
      .from('.hero-cta', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.4')
      .from('.hero-scroll', { opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.2')

    return () => { tl.kill() }
  }, [])

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-background.jpg"
          alt="Luxurious interior living room"
          className="w-full h-full object-cover"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-deep-black/60 via-deep-black/40 to-deep-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-6 max-w-4xl mx-auto">
        {/* Logo mark */}
        <div className="hero-logo">
          <svg width="40" height="48" viewBox="0 0 40 48" fill="none" aria-hidden="true">
            <polygon points="0,0 40,24 0,48" fill="#C9A96E" />
          </svg>
        </div>

        <h1 className="hero-heading font-display text-4xl md:text-6xl lg:text-7xl text-warm-white leading-tight whitespace-pre-line">
          {hero.heading}
        </h1>

        <p className="hero-sub font-body text-warm-white/70 text-base md:text-lg max-w-xl leading-relaxed">
          {hero.subheading}
        </p>

        <div className="hero-cta">
          <PillButton
            variant="outline"
            className="text-warm-white border-warm-white/60 hover:text-charcoal"
            onClick={() => {
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            {hero.cta}
          </PillButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <ScrollIndicator />
      </div>
    </section>
  )
}
