'use client'

import { useEffect } from 'react'

export default function SiteMotion() {
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)')
    let card: HTMLElement | null = null
    let bounds: DOMRect | undefined
    let frame = 0

    function reset() {
      card?.removeAttribute('data-depth-active')
      card = null
      bounds = undefined
    }

    function pointer(event: PointerEvent) {
      if (!motion.matches || event.pointerType === 'touch' || !(event.target instanceof Element)) return
      const next = event.target.closest<HTMLElement>('.panel, .code-window, .proof-strip')
      if (next !== card) {
        reset()
        card = next
        bounds = card?.getBoundingClientRect()
      }
      const active = card
      const rect = bounds
      if (!active || !rect || active.matches(':focus-within')) return

      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (card !== active) return
        const x = (event.clientX - rect.left) / rect.width - .5
        const y = (event.clientY - rect.top) / rect.height - .5
        active.style.setProperty('--depth-x', `${-y * 6}deg`)
        active.style.setProperty('--depth-y', `${x * 6}deg`)
        active.style.setProperty('--light-x', `${(x + .5) * 100}%`)
        active.style.setProperty('--light-y', `${(y + .5) * 100}%`)
        active.setAttribute('data-depth-active', '')
      })
    }

    function updateListeners() {
      reset()
      if (motion.matches) {
        window.addEventListener('pointermove', pointer, { passive: true })
        window.addEventListener('scroll', reset, { passive: true })
        document.documentElement.addEventListener('pointerleave', reset)
        document.addEventListener('focusin', reset)
      } else {
        removeListeners()
      }
    }

    function removeListeners() {
      window.removeEventListener('pointermove', pointer)
      window.removeEventListener('scroll', reset)
      document.documentElement.removeEventListener('pointerleave', reset)
      document.removeEventListener('focusin', reset)
    }

    updateListeners()
    motion.addEventListener('change', updateListeners)
    return () => {
      cancelAnimationFrame(frame)
      reset()
      removeListeners()
      motion.removeEventListener('change', updateListeners)
    }
  }, [])

  return null
}
