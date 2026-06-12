import { GoldLine } from './GoldLine'

interface TestimonialCardProps {
  quote: string
  name: string
  project: string
}

export function TestimonialCard({ quote, name, project }: TestimonialCardProps) {
  return (
    <div className="bg-warm-white p-8 md:p-10 shadow-sm flex flex-col gap-6 h-full">
      <GoldLine width="60px" animate={false} />

      <blockquote className="font-display italic text-lg md:text-xl text-charcoal leading-relaxed flex-1">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <div className="flex flex-col gap-1 mt-auto">
        <p className="font-body text-charcoal font-medium text-sm">{name}</p>
        <p className="font-body text-charcoal/50 text-xs uppercase tracking-wider">{project}</p>
      </div>
    </div>
  )
}
