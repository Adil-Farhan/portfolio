'use client'

import { useEffect } from 'react'

export default function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('is-visible')
          observer.unobserve(target)
        }
      })
    }, { threshold: 0.12 })

    const elements = document.querySelectorAll('[data-reveal]')
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        element.classList.add('will-reveal')
        observer.observe(element)
      }
    })

    return () => {
      observer.disconnect()
      elements.forEach((element) => element.classList.remove('will-reveal', 'is-visible'))
    }
  }, [])

  return null
}
