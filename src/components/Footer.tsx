import { FadeIn } from './FadeIn'
import { GoldLine } from './GoldLine'
import { SocialIcons } from './SocialIcons'
import { siteContent } from '@/data/content'

export function Footer() {
  const { studio, footer } = siteContent

  return (
    <footer className="bg-deep-black text-warm-white" id="footer">
      <div className="container-lumina section-padding">
        <FadeIn>
          <div className="flex flex-col md:flex-row justify-between gap-12 pb-12">
            {/* Brand */}
            <div className="flex flex-col gap-6 max-w-xs">
              <div className="flex items-center gap-3">
                <svg width="24" height="28" viewBox="0 0 24 28" fill="none" aria-hidden="true">
                  <polygon points="0,0 24,14 0,28" fill="#C9A96E" />
                </svg>
                <span className="font-display text-xl text-warm-white">Lumina</span>
              </div>
              <p className="font-body text-warm-white/50 text-sm leading-relaxed">
                Refined interior design for exceptional living and working environments.
              </p>
              <SocialIcons
                size={18}
                className="text-warm-white/60"
                links={{
                  instagram: studio.instagram,
                  pinterest: studio.pinterest,
                  facebook: studio.facebook,
                  linkedin: studio.linkedin,
                }}
              />
            </div>

            {/* Nav */}
            <nav aria-label="Footer navigation" className="flex flex-col gap-3">
              <p className="font-body text-xs uppercase tracking-widest text-warm-white/40 mb-2">
                Navigation
              </p>
              {footer.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm text-warm-white/60 hover:text-gold transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Contact */}
            <div className="flex flex-col gap-3">
              <p className="font-body text-xs uppercase tracking-widest text-warm-white/40 mb-2">
                Studio
              </p>
              <p className="font-body text-sm text-warm-white/60 whitespace-pre-line leading-relaxed">
                {studio.address}
              </p>
              <a
                href={`mailto:${studio.email}`}
                className="font-body text-sm text-warm-white/60 hover:text-gold transition-colors duration-200"
              >
                {studio.email}
              </a>
              <p className="font-body text-sm text-warm-white/60">{studio.phone}</p>
            </div>
          </div>

          <GoldLine className="mb-8" width="100%" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-xs text-warm-white/30">{footer.copyright}</p>
            <div className="flex gap-6">
              {footer.legal.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-body text-xs text-warm-white/30 hover:text-warm-white/60 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  )
}
