import { useEffect, useState } from 'react'
import gsap from 'gsap'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const minDisplayTime = 800
    const startTime = Date.now()

    const complete = () => {
      const elapsed = Date.now() - startTime
      const remaining = Math.max(0, minDisplayTime - elapsed)

      setTimeout(() => {
        gsap.to('.loading-overlay', {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          onComplete: () => {
            setVisible(false)
            onComplete()
          },
        })
      }, remaining)
    }

    // Wait for page assets
    if (document.readyState === 'complete') {
      complete()
    } else {
      window.addEventListener('load', complete, { once: true })
    }

    return () => window.removeEventListener('load', complete)
  }, [onComplete])

  if (!visible) return null

  return (
    <div
      className="loading-overlay fixed inset-0 z-loader bg-charcoal flex items-center justify-center"
      aria-label="Loading Lumina Interiors"
      role="status"
    >
      <div className="flex flex-col items-center gap-6">
        {/* Logo */}
        <svg width="48" height="56" viewBox="0 0 48 56" fill="none" aria-hidden="true">
          <polygon points="0,0 48,28 0,56" fill="#C9A96E" />
        </svg>
        <p className="font-body text-xs uppercase tracking-[0.3em] text-warm-white/60 animate-pulse">
          Lumina Interiors
        </p>
      </div>
    </div>
  )
}
