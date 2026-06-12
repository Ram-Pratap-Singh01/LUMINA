import { useState, useRef, useCallback, useEffect } from 'react'
import gsap from 'gsap'
import { Plus } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  items: FAQItem[]
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const answerRefs = useRef<(HTMLDivElement | null)[]>([])
  const iconRefs = useRef<(SVGSVGElement | null)[]>([])

  const close = useCallback((index: number) => {
    const answerEl = answerRefs.current[index]
    const iconEl = iconRefs.current[index]
    if (!answerEl) return

    gsap.to(answerEl, { height: 0, duration: 0.3, ease: 'power2.inOut' })
    if (iconEl) gsap.to(iconEl, { rotation: 0, duration: 0.3, ease: 'power2.inOut' })
  }, [])

  const open = useCallback((index: number) => {
    const answerEl = answerRefs.current[index]
    const iconEl = iconRefs.current[index]
    if (!answerEl) return

    gsap.to(answerEl, {
      height: answerEl.scrollHeight,
      duration: 0.3,
      ease: 'power2.inOut',
    })
    if (iconEl) gsap.to(iconEl, { rotation: 45, duration: 0.3, ease: 'power2.inOut' })
  }, [])

  const toggle = useCallback(
    (index: number) => {
      if (openIndex === index) {
        close(index)
        setOpenIndex(null)
      } else {
        if (openIndex !== null) close(openIndex)
        setOpenIndex(index)
        // Open after state updates
        setTimeout(() => open(index), 0)
      }
    },
    [openIndex, close, open]
  )

  // Initialize heights to 0
  useEffect(() => {
    answerRefs.current.forEach((el) => {
      if (el) gsap.set(el, { height: 0 })
    })
  }, [])

  return (
    <div className="flex flex-col divide-y divide-charcoal/10" role="list">
      {items.map((item, index) => (
        <div key={index} role="listitem">
          <button
            className="w-full flex items-center justify-between py-6 text-left gap-4 group"
            onClick={() => toggle(index)}
            aria-expanded={openIndex === index}
            aria-controls={`faq-answer-${index}`}
            id={`faq-question-${index}`}
          >
            <span className="font-display text-lg md:text-xl text-charcoal group-hover:text-gold transition-colors duration-300">
              {item.question}
            </span>
            <Plus
              ref={(el) => { iconRefs.current[index] = el }}
              className="w-5 h-5 text-gold flex-shrink-0 transition-colors duration-200"
              aria-hidden="true"
            />
          </button>
          <div
            ref={(el) => { answerRefs.current[index] = el }}
            id={`faq-answer-${index}`}
            role="region"
            aria-labelledby={`faq-question-${index}`}
            className="overflow-hidden"
            style={{ height: 0 }}
          >
            <p className="font-body text-charcoal/70 leading-relaxed pb-6 text-base">
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
