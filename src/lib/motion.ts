import { useEffect, useRef } from 'react'

/* Fassade der Bewegungsschicht: GSAP und alle Tweens leben in motion-lauf.ts
   und werden DYNAMISCH nachgeladen — nichts Bewegungsbezogenes steckt im
   Erstbündel (Lighthouse-Freigabe Punkt 2b). Ohne JavaScript und bei
   reduzierter Bewegung ist die Seite unverändert vollständig: die Hooks
   setzen Startzustände erst, wenn das Modul da ist (docs/MOTION.md). */

type MotionModul = typeof import('./motion-lauf')

let versprochen: Promise<MotionModul> | null = null

/* Erst wenn die Seite steht und der Hauptfaden frei ist: Der Motion-Chunk
   wird nach dem load-Ereignis im Idle geholt, damit seine Auswertung nicht
   ins TBT-Fenster fällt (Lighthouse-Freigabe 2b). */
function wennBereit(): Promise<void> {
  return new Promise((fertig) => {
    const imLeerlauf = () =>
      'requestIdleCallback' in window
        ? requestIdleCallback(() => fertig(), { timeout: 1500 })
        : setTimeout(fertig, 200)
    if (document.readyState === 'complete') imLeerlauf()
    else window.addEventListener('load', imLeerlauf, { once: true })
  })
}

/** Lädt die Bewegungsschicht genau einmal (geteilter Chunk, im Leerlauf). */
export function ladeMotion() {
  versprochen ??= wennBereit().then(() => import('./motion-lauf'))
  return versprochen
}

function nutzeMotion<T extends HTMLElement>(starte: (m: MotionModul, el: T) => () => void) {
  const scope = useRef<T>(null)
  useEffect(() => {
    let aktiv = true
    let aufraeumen: (() => void) | undefined
    ladeMotion().then((m) => {
      if (aktiv && scope.current) aufraeumen = starte(m, scope.current)
    })
    return () => {
      aktiv = false
      aufraeumen?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return scope
}

/** V1 + V2 (docs/MOTION.md): EIN Hook je Sektion — Reveal + Selbstzeichnen. */
export function useSektionMotion<T extends HTMLElement>() {
  return nutzeMotion<T>((m, el) => m.starteSektionMotion(el))
}

/** Einstands-Reveal ohne Scroll-Bindung (Styleguide). */
export function useReveal<T extends HTMLElement>() {
  return nutzeMotion<T>((m, el) => m.starteReveal(el))
}
