import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
  light?: boolean
}

export function SectionLabel({ children, className, light }: SectionLabelProps) {
  return (
    <p
      className={cn(
        'font-body text-xs uppercase tracking-[0.15em]',
        light ? 'text-warm-white/60' : 'text-charcoal/60',
        className
      )}
    >
      {children}
    </p>
  )
}
