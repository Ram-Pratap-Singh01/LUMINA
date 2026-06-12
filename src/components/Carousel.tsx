import { useState, useRef, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CarouselProps {
  children: React.ReactNode[]
  slidesPerView?: number
  gap?: number
}

export function Carousel({ children, slidesPerView = 1, gap = 24 }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const totalSlides = children.length
  const maxIndex = Math.max(0, totalSlides - slidesPerView)

  const prev = useCallback(() => {
    setCurrentIndex((i) => (i <= 0 ? maxIndex : i - 1))
  }, [maxIndex])

  const next = useCallback(() => {
    setCurrentIndex((i) => (i >= maxIndex ? 0 : i + 1))
  }, [maxIndex])

  const slideWidth = `calc((100% - ${gap * (slidesPerView - 1)}px) / ${slidesPerView})`
  const translateX = `calc(-${currentIndex} * (${slideWidth} + ${gap}px))`

  return (
    <div className="relative w-full" aria-live="polite" aria-label="Testimonials carousel">
      {/* Track */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ gap: `${gap}px`, transform: `translateX(${translateX})` }}
        >
          {children.map((child, i) => (
            <div
              key={i}
              style={{ minWidth: slideWidth, maxWidth: slideWidth }}
              aria-label={`Slide ${i + 1} of ${totalSlides}`}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-4 mt-8">
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="w-12 h-12 border border-charcoal/30 flex items-center justify-center transition-all duration-200 hover:border-gold hover:text-gold"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="w-12 h-12 border border-charcoal/30 flex items-center justify-center transition-all duration-200 hover:border-gold hover:text-gold"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <span className="font-body text-sm text-charcoal/50 ml-2">
          {currentIndex + 1} / {maxIndex + 1}
        </span>
      </div>
    </div>
  )
}
