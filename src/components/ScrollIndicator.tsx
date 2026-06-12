import { ChevronDown } from 'lucide-react'

export function ScrollIndicator() {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="font-body text-xs uppercase tracking-widest text-warm-white/60">
        Scroll
      </span>
      <ChevronDown
        className="w-5 h-5 text-warm-white/60 animate-bounce-gentle"
        aria-hidden="true"
      />
    </div>
  )
}
