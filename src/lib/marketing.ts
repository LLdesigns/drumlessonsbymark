import { useEffect } from 'react'

export const STUDIO_PHONE_DISPLAY = '918-779-9878'
export const STUDIO_PHONE_TEL = 'tel:+19187799878'
export const STUDIO_EMAIL = 'mrkprctr@yahoo.com'
export const STUDIO_EMAIL_HREF = 'mailto:mrkprctr@yahoo.com'

export function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId)
  if (!element) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
}

export function useMarketingReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.home [data-reveal]'))
    if (nodes.length === 0) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      nodes.forEach((node) => node.classList.add('is-revealed'))
      return
    }

    const siblingIndex = new Map<Element, number>()
    nodes.forEach((node) => {
      const explicitDelay = node.dataset.revealDelay
      if (explicitDelay) {
        node.style.setProperty('--reveal-delay', `${explicitDelay}ms`)
        return
      }

      const parent = node.parentElement
      if (!parent) return

      const index = siblingIndex.get(parent) ?? 0
      siblingIndex.set(parent, index + 1)
      node.style.setProperty('--reveal-delay', `${Math.min(index, 6) * 80}ms`)
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}
