import { useEffect, useRef } from 'react'
import { ladeMotion } from '@/lib/motion'
import { IlluGSiphonSzeneDef } from '@/components/illu-g'

/* Die Bildsprache der Seite sind die GENERIERTEN Vektoren (Recraft V4.1,
   aufbereitet via tools/_illu-aufbereitung.mjs → src/components/illu-g.tsx).
   Die früher hier lebenden, von Hand nachgezeichneten stroke-Assets sind mit
   dem Kurswechsel „Qualität der Zeichnung vor Animationstechnik" entfernt —
   Vorlagen und Rezeptur: docs/fortschritt/motive-vorlagen{,-2}/, docs/MOTION.md.
   Hier lebt nur noch, was Verhalten mit einer Zeichnung verdrahtet: */

/* Siphon-Pfade EINMAL je Seite (Symbol-Def) + die EINE Endlosschleife: die
   drei getaggten Tropfen fallen als gestaffelte Tropffolge; die Schleife
   pausiert, sobald die umgebende Sektion das Sichtfeld verlässt. Instanzen
   rendern <IlluGSiphonSzene> (per <use>). */
export function SiphonSzeneDefMitLoop() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    let aktiv = true
    let aufraeumen: (() => void) | undefined
    ladeMotion().then((m) => {
      const wurzel = ref.current?.closest('section') ?? ref.current
      if (aktiv && wurzel) aufraeumen = m.starteTropfenLoop(wurzel)
    })
    return () => {
      aktiv = false
      aufraeumen?.()
    }
  }, [])
  return (
    <span ref={ref} className="contents">
      <IlluGSiphonSzeneDef />
    </span>
  )
}
