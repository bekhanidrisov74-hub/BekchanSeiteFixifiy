import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Die eigentliche Bewegungsschicht (docs/MOTION.md) — bewusst ein EIGENES,
   dynamisch importiertes Modul: GSAP gehört nicht ins Erstbündel, denn die
   Seite ist ohne JavaScript vollständig lesbar; Bewegung ist per Definition
   nicht kritisch (Lighthouse-Freigabe Punkt 2b). Alle Regeln unverändert:
   matchMedia(no-preference), Startzustände nur per gsap.set, nur
   transform/opacity/stroke-dashoffset. Jede Funktion räumt sich selbst auf. */

const OHNE_REDUKTION = '(prefers-reduced-motion: no-preference)'

/** V1 + V2: Sektionseintritt + Entstehen aller Illustrationen im Scope.
    V1 „Aufdecken" (svg[data-illu-g], gefüllte generierte Vektoren): der
    Clip-Rechteck-Deckel steht ohne JavaScript auf voller viewBox — erst hier
    wird er per gsap.set zugezogen und beim Eintritt seitlich aufgezogen
    (nur transform, GPU). Übergangsweise zeichnen sich verbliebene
    Strich-Assets (svg[data-illu]) weiter selbst. */
export function starteSektionMotion(el: HTMLElement) {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(OHNE_REDUKTION, () => {
      const reveals = el.querySelectorAll('[data-reveal]')
      if (reveals.length) {
        gsap.set(reveals, { opacity: 0, y: 24 })
        gsap.to(reveals, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: 'top 75%', once: true },
        })
      }
      /* Erst ALLE Deckel zuziehen, dann EIN Trigger je Sektion mit Stagger.
         Der Ursprung (links, vertikal mittig) kommt als svgOrigin aus den
         Rect-ATTRIBUTEN — kein getBBox je Element. Ein Trigger je SVG wäre
         schöner granular, kostete aber ~90 Layout-Messungen bei der
         Einrichtung (192 ms Blockierzeit auf gedrosseltem Mobilgerät);
         die Sektion staffelt ihre Zeichnungen stattdessen selbst
         (Ausnahme Formularkarte: [data-buehne-frei] bleibt unanimiert). */
      const deckel = [...el.querySelectorAll<SVGSVGElement>('svg[data-illu-g]')]
        .filter((svg) => !svg.closest('[data-buehne-frei]'))
        .map((svg) => svg.querySelector<SVGRectElement>('[data-aufdeck]'))
        .filter((r): r is SVGRectElement => r !== null)
      if (deckel.length) {
        gsap.set(deckel, {
          scaleX: 0,
          svgOrigin: (_i: number, d: SVGRectElement) =>
            `${d.getAttribute('x')} ${Number(d.getAttribute('y')) + Number(d.getAttribute('height')) / 2}`,
        })
        gsap.to(deckel, {
          scaleX: 1,
          duration: 0.7,
          ease: 'power2.inOut',
          stagger: 0.05,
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
        /* Erst ALLE Längen lesen, dann schreiben — die Wechselfolge
           read/write erzwang pro Pfad ein Layout (TBT-Fresser) */
        const laengen = striche.map((p) => p.getTotalLength())
        striche.forEach((p, i) => {
          gsap.set(p, { strokeDasharray: laengen[i], strokeDashoffset: laengen[i] })
          tl.to(p, { strokeDashoffset: 0, duration: 0.5, ease: 'power1.inOut' }, i * 0.07)
        })
        if (flaechen.length) {
          gsap.set(flaechen, { opacity: 0 })
          tl.to(flaechen, { opacity: 1, duration: 0.25 }, striche.length ? '>-0.15' : 0)
        }
      })
    })
  })
  return () => ctx.revert()
}

/** V5: die 8×-Kennzahl zählt einmal hoch (Markup steht statisch auf 8×). */
export function starteZaehler(el: HTMLElement) {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(OHNE_REDUKTION, () => {
      const stand = { n: 8 }
      gsap.fromTo(
        stand,
        { n: 0 },
        {
          n: 8,
          duration: 0.8,
          ease: 'power1.inOut',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(stand.n)}×`
          },
        },
      )
    })
  })
  return () => ctx.revert()
}

/** V3: die Figur wandert scrollgebunden auf der Ablauf-Bodenlinie (nur ≥lg). */
export function starteWanderFigur(spur: HTMLElement, figur: HTMLElement) {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(`${OHNE_REDUKTION} and (min-width: 64rem)`, () => {
      gsap.fromTo(
        figur,
        { x: 0 },
        {
          x: () => spur.offsetWidth - figur.offsetWidth,
          ease: 'none',
          scrollTrigger: { trigger: spur, start: 'top 95%', end: 'top 35%', scrub: 0.5 },
        },
      )
    })
  })
  return () => ctx.revert()
}

/** Die EINE Endlosschleife: Tropfen am Siphon, pausiert außerhalb des Sichtfelds.
    Nimmt die SEKTION als Wurzel: die Szene liegt als <symbol> einmal je Seite
    vor, die getaggten Tropfen-Pfade leben im Def — alle <use>-Instanzen
    (Desktop/Mobil) tropfen gemeinsam, sichtbar ist je Breakpoint nur eine. */
export function starteTropfenLoop(wurzel: Element) {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(OHNE_REDUKTION, () => {
      /* Drei Tropfen ([data-tropfen-loop="1|2|3"], je Umriss + Aussparung)
         fallen als EINE Tropffolge auf EINER Zeitleiste — oben, mitte, unten
         nacheinander; y in viewBox-Einheiten (1098 breit). */
      const gruppen = ['1', '2', '3']
        .map((wert) => wurzel.querySelectorAll(`[data-tropfen-loop="${wert}"]`))
        .filter((g) => g.length)
      if (!gruppen.length) return
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.8,
        scrollTrigger: {
          trigger: wurzel,
          start: 'top bottom',
          end: 'bottom top',
          toggleActions: 'play pause resume pause',
        },
      })
      gruppen.forEach((g, i) => {
        const start = i * 0.55
        tl.fromTo(g, { y: 0, opacity: 0 }, { opacity: 1, duration: 0.15 }, start)
          .to(g, { y: 70, duration: 0.75, ease: 'power1.in' }, start)
          .to(g, { opacity: 0, duration: 0.15 }, start + 0.62)
      })
    })
  })
  return () => ctx.revert()
}

/** V5: Erfolgsmoment des Formulars — Häkchen zeichnet sich, Zeilen treten an. */
export function starteErfolg(karte: HTMLElement) {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(OHNE_REDUKTION, () => {
      const haken = karte.querySelector<SVGPathElement>('[data-erfolgs-haken]')
      const zeilen = karte.querySelectorAll('[data-erfolg-zeile]')
      const tl = gsap.timeline()
      if (haken) {
        const laenge = haken.getTotalLength()
        gsap.set(haken, { strokeDasharray: laenge, strokeDashoffset: laenge })
        tl.to(haken, { strokeDashoffset: 0, duration: 0.4, ease: 'power1.inOut' })
      }
      gsap.set(zeilen, { opacity: 0, y: 16 })
      tl.to(zeilen, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, 0.15)
    })
  })
  return () => ctx.revert()
}
