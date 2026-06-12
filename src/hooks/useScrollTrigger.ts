import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollTriggerOptions {
  trigger?: Element | null
  start?: string
  end?: string
  once?: boolean
  onEnter?: () => void
  onEnterBack?: () => void
  onLeave?: () => void
  onLeaveBack?: () => void
}

export function useScrollTrigger(
  callback: (trigger: Element) => gsap.core.Tween | gsap.core.Timeline | null,
  options: ScrollTriggerOptions = {}
) {
  const triggerRef = useRef<Element | null>(null)

  useEffect(() => {
    const el = triggerRef.current
    if (!el) return

    const animation = callback(el)

    return () => {
      if (animation) {
        animation.kill()
      }
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) {
          st.kill()
        }
      })
    }
  }, [])

  return triggerRef
}

export { ScrollTrigger }
