import { useState, useRef, useCallback, useEffect } from 'react'

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  aspectRatio?: string
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  aspectRatio = '16/10',
}: BeforeAfterSliderProps) {
  const [dividerPosition, setDividerPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const position = ((clientX - rect.left) / rect.width) * 100
    setDividerPosition(Math.min(Math.max(position, 2), 98))
  }, [])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true)
    updatePosition(e.touches[0].clientX)
  }, [updatePosition])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      updatePosition(e.clientX)
    }
    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return
      updatePosition(e.touches[0].clientX)
    }
    const handleEnd = () => setIsDragging(false)

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleEnd)
    window.addEventListener('touchmove', handleTouchMove)
    window.addEventListener('touchend', handleEnd)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleEnd)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleEnd)
    }
  }, [isDragging, updatePosition])

  return (
    <div
      ref={containerRef}
      className="relative select-none overflow-hidden cursor-col-resize"
      style={{ aspectRatio }}
      aria-label="Before and after image comparison slider"
    >
      {/* After image (full) */}
      <img
        src={afterImage}
        alt="After renovation"
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* Before image (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${dividerPosition}%` }}
      >
        <img
          src={beforeImage}
          alt="Before renovation"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: `${100 / (dividerPosition / 100)}%`, maxWidth: 'none' }}
          draggable={false}
        />
        {/* "Before" label */}
        <div className="absolute top-4 left-4 bg-charcoal/70 text-warm-white font-body text-xs uppercase tracking-widest px-3 py-1.5">
          Before
        </div>
      </div>

      {/* After label */}
      <div className="absolute top-4 right-4 bg-charcoal/70 text-warm-white font-body text-xs uppercase tracking-widest px-3 py-1.5">
        After
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-px bg-warm-white/80"
        style={{ left: `${dividerPosition}%` }}
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-warm-white shadow-lg flex items-center justify-center cursor-col-resize transition-transform duration-150 hover:scale-110"
        style={{ left: `${dividerPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        aria-label="Drag to compare before and after"
        role="slider"
        aria-valuenow={Math.round(dividerPosition)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M6 10L2 7V13L6 10Z" fill="#2D2A26" />
          <path d="M14 10L18 7V13L14 10Z" fill="#2D2A26" />
        </svg>
      </div>
    </div>
  )
}
