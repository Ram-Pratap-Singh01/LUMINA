import { cn } from '@/lib/utils'

interface DotPatternProps {
  className?: string
}

export function DotPattern({ className }: DotPatternProps) {
  return (
    <div
      className={cn('grid grid-cols-3 gap-2 w-fit', className)}
      aria-hidden="true"
    >
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          className="w-1 h-1 bg-charcoal/20"
        />
      ))}
    </div>
  )
}
