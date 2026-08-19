import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

/* Bewegungskonzept: docs/MOTION.md. Eingefrorene Regeln (CLAUDE.md 1.6):
   - alles Bewegte in gsap.matchMedia('(prefers-reduced-motion: no-preference)')
   - Startzustände NUR per gsap.set(), nie per CSS opacity:0 —
     ohne JavaScript (und bei reduzierter Bewegung) steht sofort der Endzustand. */

/** Einstands-Reveal: alle [data-reveal]-Kinder des Scopes treten einmal an
    (opacity 0→1, y 24→0, 500 ms, power2.out, 80 ms Stagger). */
export function useReveal<T extends HTMLElement>() {
  const scope = useRef<T>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const ziele = scope.current?.querySelectorAll('[data-reveal]')
        if (!ziele?.length) return
        gsap.set(ziele, { opacity: 0, y: 24 })
        gsap.to(ziele, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.08, delay: 0.1 })
      })
    },
    { scope },
  )
  return scope
}
