import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sektion } from '@/components/ui/Sektion'
import { IlluFigurGehend, IlluWolke } from '@/components/illustrationen'
import { useSektionMotion } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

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

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 64rem)', () => {
        const spur = spurRef.current
        const figur = figurRef.current
        if (!spur || !figur) return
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
    },
    { scope },
  )

  return (
    <Sektion
      id="ablauf"
      ref={scope}
      randmarke="03 — Ablauf"
      titel="So funktioniert Fixify"
      lead="Sie sagen uns, worum es geht. Wir kümmern uns um alles Weitere. Vier Stationen – und an jeder steht, was Sie bekommen."
      deko={
        <>
          <IlluWolke className="absolute top-24 right-[10%] hidden w-14 lg:block" />
          <IlluWolke className="absolute top-16 right-4 w-10 lg:hidden" />
        </>
      }
    >
      <ol className="grid gap-x-8 gap-y-10 min-[520px]:grid-cols-2 lg:grid-cols-4">
        {STATIONEN.map(([titel, text, abschluss], i) => (
          <li key={titel} className="flex flex-col border-t-2 border-ink pt-4" data-reveal>
            <span className="font-display text-heading-lg-fluid" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-display text-heading-sm mt-3">{titel}</h3>
            <p className="text-caption mt-2">{text}</p>
            <p className="pille pille-papier text-caption mt-4 self-start py-1 font-bold">{abschluss}</p>
          </li>
        ))}
      </ol>

      {/* Bodenlinie mit wandernder Figur — der Weg durch die vier Stationen.
          Mobil steht die Figur ruhig am Ende des Weges. */}
      <div ref={spurRef} aria-hidden="true" className="relative mt-14 hidden border-b-2 border-ink lg:block">
        <div ref={figurRef} className="inline-block will-change-transform">
          <IlluFigurGehend className="mb-[-3px] block w-24" />
        </div>
      </div>
      <div aria-hidden="true" className="mt-10 flex justify-end border-b-2 border-ink pr-4 lg:hidden">
        <IlluFigurGehend className="mb-[-3px] block w-20" />
      </div>
    </Sektion>
  )
}
