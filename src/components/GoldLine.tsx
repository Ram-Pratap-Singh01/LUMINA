import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface GoldLineProps {
  width?: string
  className?: string
  animate?: boolean
}

export function GoldLine({ width = '120px', className, animate = true }: GoldLineProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animate) return
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const tween = gsap.from(el, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    })

    return () => {
      tween.kill()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill()
      })
    }
  }, [animate])

  return (
    <div
      ref={ref}
      style={{ width }}
      className={cn('h-px gold-gradient', className)}
    />
  )
}
