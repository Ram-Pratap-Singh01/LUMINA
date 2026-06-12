import { Instagram, Pinterest, Facebook, Linkedin } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SocialIconsProps {
  size?: number
  className?: string
  links?: {
    instagram?: string
    pinterest?: string
    facebook?: string
    linkedin?: string
  }
}

export function SocialIcons({ size = 20, className, links }: SocialIconsProps) {
  const iconClass =
    'text-current transition-colors duration-200 hover:text-gold cursor-pointer'

  return (
    <div className={cn('flex items-center gap-5', className)}>
      <a
        href={links?.instagram ?? '#'}
        aria-label="Follow us on Instagram"
        target="_blank"
        rel="noopener noreferrer"
        className={iconClass}
      >
        <Instagram size={size} />
      </a>
      <a
        href={links?.pinterest ?? '#'}
        aria-label="Follow us on Pinterest"
        target="_blank"
        rel="noopener noreferrer"
        className={iconClass}
      >
        <Pinterest size={size} />
      </a>
      <a
        href={links?.facebook ?? '#'}
        aria-label="Follow us on Facebook"
        target="_blank"
        rel="noopener noreferrer"
        className={iconClass}
      >
        <Facebook size={size} />
      </a>
      <a
        href={links?.linkedin ?? '#'}
        aria-label="Follow us on LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
        className={iconClass}
      >
        <Linkedin size={size} />
      </a>
    </div>
  )
}
