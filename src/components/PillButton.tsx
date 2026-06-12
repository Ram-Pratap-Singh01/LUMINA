import { cn } from '@/lib/utils'

interface PillButtonProps {
  children: React.ReactNode
  variant?: 'outline' | 'filled'
  onClick?: () => void
  type?: 'button' | 'submit'
  className?: string
  disabled?: boolean
}

export function PillButton({
  children,
  variant = 'outline',
  onClick,
  type = 'button',
  className,
  disabled,
}: PillButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center px-8 py-3.5 rounded-full font-body text-sm tracking-widest uppercase transition-all duration-300 cursor-pointer',
        variant === 'outline' && [
          'border border-current bg-transparent',
          'hover:bg-light-taupe hover:border-light-taupe hover:text-charcoal',
        ],
        variant === 'filled' && [
          'bg-charcoal text-warm-white border border-charcoal',
          'hover:bg-gold hover:border-gold',
        ],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {children}
    </button>
  )
}
