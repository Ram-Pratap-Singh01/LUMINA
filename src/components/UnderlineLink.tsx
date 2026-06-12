import { cn } from '@/lib/utils'

interface UnderlineLinkProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  className?: string
}

export function UnderlineLink({ children, href, onClick, className }: UnderlineLinkProps) {
  const baseClass = cn(
    'underline-link font-display text-sm tracking-wider uppercase cursor-pointer transition-opacity duration-300 hover:opacity-80',
    className
  )

  if (href) {
    return (
      <a href={href} className={baseClass} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={baseClass}>
      {children}
    </button>
  )
}
