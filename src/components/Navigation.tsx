import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { SocialIcons } from './SocialIcons'
import { MobileMenu } from './MobileMenu'
import { siteContent } from '@/data/content'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [navTheme, setNavTheme] = useState<'light' | 'dark'>('dark')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)

      // Simple section theme detection
      const heroSection = document.getElementById('hero')
      const beforeAfterSection = document.getElementById('before-after')

      const sections = [
        { id: 'hero', theme: 'dark' as const },
        { id: 'before-after', theme: 'dark' as const },
      ]

      const scrollY = window.scrollY + window.innerHeight / 2

      let currentTheme: 'light' | 'dark' = 'light'
      sections.forEach(({ id, theme }) => {
        const el = document.getElementById(id)
        if (!el) return
        const top = el.offsetTop
        const bottom = top + el.offsetHeight
        if (scrollY >= top && scrollY <= bottom) {
          currentTheme = theme
        }
      })

      setNavTheme(currentTheme)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const { studio } = siteContent

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-nav transition-all duration-300',
        isScrolled ? 'bg-charcoal shadow-md' : 'bg-transparent',
        isMobileMenuOpen && !isScrolled ? 'bg-charcoal' : ''
      )}
    >
      <div className="container-lumina">
        <div className="flex items-center justify-between px-6 md:px-10 h-18 py-5">
          {/* Left — Desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {navLinks.slice(0, 2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'font-body text-xs uppercase tracking-widest transition-colors duration-300 hover:text-gold',
                  isScrolled || navTheme === 'dark'
                    ? 'text-warm-white/80'
                    : 'text-charcoal/80'
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Center — Logo */}
          <a href="#hero" className="flex items-center gap-3 mx-auto md:mx-0" aria-label="Lumina Interiors — Home">
            <svg width="28" height="33" viewBox="0 0 28 33" fill="none" aria-hidden="true">
              <polygon
                points="0,0 28,16.5 0,33"
                fill={isScrolled || navTheme === 'dark' ? '#C9A96E' : '#2D2A26'}
              />
            </svg>
            <span
              className={cn(
                'font-display text-lg transition-colors duration-300',
                isScrolled || navTheme === 'dark' ? 'text-warm-white' : 'text-charcoal'
              )}
            >
              Lumina
            </span>
          </a>

          {/* Right — Social icons + remaining nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(2).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'font-body text-xs uppercase tracking-widest transition-colors duration-300 hover:text-gold',
                  isScrolled || navTheme === 'dark'
                    ? 'text-warm-white/80'
                    : 'text-charcoal/80'
                )}
              >
                {link.label}
              </a>
            ))}
            <SocialIcons
              size={16}
              className={cn(
                'ml-4 transition-colors duration-300',
                isScrolled || navTheme === 'dark' ? 'text-warm-white/60' : 'text-charcoal/60'
              )}
              links={{
                instagram: studio.instagram,
                pinterest: studio.pinterest,
                facebook: studio.facebook,
                linkedin: studio.linkedin,
              }}
            />
          </div>

          {/* Mobile hamburger */}
          <button
            className={cn(
              'md:hidden p-2 transition-colors duration-300',
              isScrolled || navTheme === 'dark' ? 'text-warm-white' : 'text-charcoal'
            )}
            onClick={() => setIsMobileMenuOpen((o) => !o)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        links={navLinks}
      />
    </header>
  )
}
