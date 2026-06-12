import { cn } from '@/lib/utils'

interface MobileMenuLink {
  label: string
  href: string
}

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  links: MobileMenuLink[]
}

export function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  return (
    <div
      className={cn(
        'absolute top-full left-0 right-0 bg-charcoal overflow-hidden transition-all duration-300 ease-in-out',
        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      )}
      aria-hidden={!isOpen}
    >
      <nav className="flex flex-col py-4">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="font-body text-warm-white/80 hover:text-gold px-8 py-4 text-sm uppercase tracking-widest transition-colors duration-200 border-b border-warm-white/10 last:border-b-0"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  )
}
