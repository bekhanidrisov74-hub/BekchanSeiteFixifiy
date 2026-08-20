import { useEffect, useRef } from 'react'
import { Sektion } from '@/components/ui/Sektion'
import {
  IlluGFigurAmRohr,
  IlluGFigurGehend,
  IlluGFigurGehendDef,
  IlluGFigurZeigtOben,
  IlluGHandHoerer,
  IlluGKlemmbrettHaken,
  IlluGSprechblasen,
  IlluGWolke,
} from '@/components/illu-g'

/* Je Station ihre generierte Vignette (A8 wurde genau dafür erzeugt):
   melden → Hörer · Rückmeldung → Sprechblasen · erledigen → Figur am Rohr ·
   bewerten → Klemmbrett mit Haken */
const STATIONS_VIGNETTEN = [IlluGHandHoerer, IlluGSprechblasen, IlluGFigurAmRohr, IlluGKlemmbrettHaken] as const
import { ladeMotion, useSektionMotion } from '@/lib/motion'

/* Ablauf (CONTENT_SOURCE B.6): vier Stationen, wortwörtlich. Bewusst OHNE
   eigenen Handlungsknopf — der Abschnitt mündet direkt in die Qualitätssektion.
   Bildsprache/Bewegung (MOTION.md V3): Unter den vier Stationen läuft eine
   Bodenlinie; die Techniker-Figur wandert mit dem Scroll von Station 01 zu 04
   (nur Desktop, nur ohne reduced-motion — sonst steht sie am Ziel). */

const STATIONEN = [
  ['Melden Sie sich', 'Anrufen, schreiben oder Formular ausfüllen. Ein Satz zum Anliegen genügt.', 'Sie erhalten: eine Ansprechperson'],
  ['Wir melden uns zurück', 'Sie erhalten Terminvorschlag und Kostenrahmen, bevor irgendetwas beginnt.', 'Sie erhalten: Termin und Kostenrahmen'],
  ['Wir erledigen es', 'Fachgerechte Ausführung zum vereinbarten Termin.', 'Sie erhalten: die erledigte Arbeit'],
  ['Sie bewerten uns', 'Ihre Rückmeldung hält die Qualität dauerhaft hoch.', 'Sie erhalten: Gehör bei uns'],
] as const

export function Ablauf() {
  const scope = useSektionMotion<HTMLElement>()
  const spurRef = useRef<HTMLDivElement>(null)
  const figurRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let aktiv = true
    let aufraeumen: (() => void) | undefined
    ladeMotion().then((m) => {
      if (aktiv && spurRef.current && figurRef.current)
        aufraeumen = m.starteWanderFigur(spurRef.current, figurRef.current)
    })
    return () => {
      aktiv = false
      aufraeumen?.()
    }
  }, [])

  return (
    <Sektion
      id="ablauf"
      ref={scope}
      randmarke="03 — Ablauf"
      titel="So funktioniert Fixify"
      lead="Sie sagen uns, worum es geht. Wir kümmern uns um alles Weitere. Vier Stationen – und an jeder steht, was Sie bekommen."
      deko={
        <>
          <IlluGWolke className="absolute top-24 right-[10%] hidden w-14 lg:block" />
          <IlluGWolke className="absolute top-16 right-4 w-10 lg:hidden" />
          {/* Die Figur weist nach oben — vier Stationen, ein Weg */}
          <IlluGFigurZeigtOben className="absolute top-36 right-[22%] hidden w-24 xl:block" />
        </>
      }
    >
      <ol className="grid gap-x-8 gap-y-10 min-[520px]:grid-cols-2 lg:grid-cols-4">
        {STATIONEN.map(([titel, text, abschluss], i) => {
          const Vignette = STATIONS_VIGNETTEN[i]
          return (
          <li key={titel} className="flex flex-col border-t-2 border-ink pt-4" data-reveal>
            <span className="flex items-end justify-between gap-3">
              <span className="font-display text-heading-lg-fluid" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <Vignette aria-hidden="true" className="mb-1 h-14 w-auto max-w-24 shrink-0" />
            </span>
            <h3 className="font-display text-heading-sm mt-3">{titel}</h3>
            <p className="text-caption mt-2">{text}</p>
            <p className="pille pille-papier text-caption mt-4 self-start py-1 font-bold">{abschluss}</p>
          </li>
          )
        })}
      </ol>

      {/* Bodenlinie mit wandernder Figur — der Weg durch die vier Stationen.
          Mobil steht die Figur ruhig am Ende des Weges. */}
      <IlluGFigurGehendDef />
      <div ref={spurRef} aria-hidden="true" className="relative mt-14 hidden border-b-2 border-ink lg:block">
        <div ref={figurRef} className="inline-block will-change-transform">
          <IlluGFigurGehend className="mb-[-2px] block w-16" />
        </div>
      </div>
      <div aria-hidden="true" className="mt-10 flex justify-end border-b-2 border-ink pr-4 lg:hidden">
        <IlluGFigurGehend className="mb-[-2px] block w-14" />
      </div>
    </Sektion>
  )
}
