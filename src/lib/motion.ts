import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Bewegungsvokabular: docs/MOTION.md. Eingefrorene Regeln (CLAUDE.md 1.6):
   - alles Bewegte in gsap.matchMedia('(prefers-reduced-motion: no-preference)')
   - Startzustände NUR per gsap.set(), nie per CSS opacity:0 —
     ohne JavaScript (und bei reduzierter Bewegung) steht sofort der Endzustand.
   - animiert werden nur transform, opacity und stroke-dashoffset. */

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

/** V1 + V2 (docs/MOTION.md): EIN Hook je Sektion.
    - [data-reveal]-Kinder treten beim Scroll-Eintritt gestaffelt an.
    - Jede svg[data-illu] zeichnet sich selbst: Striche per stroke-dashoffset
      in Markup-Reihenfolge, danach blenden [data-flaeche]/[data-akzent]/
      [data-fuell] (Tonflächen, Akzentfüllungen, Punktaugen) ein. */
export function useSektionMotion<T extends HTMLElement>() {
  const scope = useRef<T>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const el = scope.current
        if (!el) return
        const reveals = el.querySelectorAll('[data-reveal]')
        if (reveals.length) {
          gsap.set(reveals, { opacity: 0, y: 24 })
          gsap.to(reveals, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: 'top 75%', once: true },
          })
        }
        el.querySelectorAll<SVGSVGElement>('svg[data-illu]').forEach((svg) => {
          const striche = [
            ...svg.querySelectorAll<SVGGeometryElement>(
              'path:not([data-flaeche]):not([data-akzent]):not([data-fuell]), line, polyline, circle:not([data-fuell]), rect:not([data-akzent]), ellipse',
            ),
          ]
          const flaechen = svg.querySelectorAll('[data-flaeche], [data-akzent], [data-fuell]')
          const tl = gsap.timeline({
            scrollTrigger: { trigger: svg, start: 'top 78%', once: true },
          })
          striche.forEach((p, i) => {
            const laenge = p.getTotalLength()
            gsap.set(p, { strokeDasharray: laenge, strokeDashoffset: laenge })
            tl.to(p, { strokeDashoffset: 0, duration: 0.5, ease: 'power1.inOut' }, i * 0.07)
          })
          if (flaechen.length) {
            gsap.set(flaechen, { opacity: 0 })
            tl.to(flaechen, { opacity: 1, duration: 0.25 }, striche.length ? '>-0.15' : 0)
          }
        })
      })
    },
    { scope },
  )
  return scope
}
