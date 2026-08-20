import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sektion } from '@/components/ui/Sektion'
import { Karte } from '@/components/ui/Karte'
import { Knopf } from '@/components/ui/Knopf'
import { IlluFigurCheckliste, IlluFunke, IlluSchraubenkopf } from '@/components/illustrationen'
import { useSektionMotion } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

/* Qualität (CONTENT_SOURCE B.7): Belegliste (8), Prüfkasten, Kennzahl-Kachel.
   Die 8× steht im Markup fertig ausgeschrieben — ohne JavaScript und bei
   reduzierter Bewegung sofort im Endzustand (eingefroren). Nur mit JS UND
   ohne reduced-motion zählt sie einmal von 0 hoch (MOTION.md: 800 ms,
   power1.inOut, genau einmal). Illustration folgt mit Prompt 11. */

const BELEGE = [
  'Qualifizierte Fachkräfte',
  'Nachweisliche Gewerbeberechtigung',
  'Versicherte Ausführung',
  'Kostenübersicht vor Arbeitsbeginn',
  'Termintreue Ausführung',
  'Laufende Qualitätskontrolle',
  'Eine feste Ansprechperson',
  'Unterstützung auch nach Abschluss',
] as const

const PRUEFPUNKTE = ['Gewerbeberechtigung', 'Qualifikationsnachweise', 'Haftpflichtversicherung'] as const

export function Qualitaet() {
  const scope = useSektionMotion<HTMLElement>()
  const zahlRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const el = zahlRef.current
      if (!el) return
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

  return (
    <Sektion
      id="qualitaet"
      ref={scope}
      randmarke="04 — Qualität"
      titel="Verlässlich. Nachvollziehbar. Ohne Überraschungen."
      lead="Bei Fixify zählt nicht nur fachliches Können, sondern auch, dass Sie jederzeit wissen, woran Sie sind."
      deko={
        <>
          {/* Die Figur hakt ab — die Sektionsaussage „geprüft" gezeichnet */}
          <IlluFigurCheckliste className="absolute top-32 right-[5%] hidden w-44 xl:block" />
          <IlluFunke className="absolute top-24 right-[22%] hidden w-5 xl:block" />
          <IlluSchraubenkopf className="absolute top-[52%] left-2 w-5 xl:left-[3%]" />
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_minmax(360px,26rem)] lg:gap-16">
        <div>
          {/* Mobil/Tablet arbeitet die Prüf-Figur über der Belegliste */}
          <div className="-mt-4 mb-4 flex justify-end xl:hidden" aria-hidden="true">
            <IlluFigurCheckliste className="w-36" />
          </div>
          <p className="randmarke">Acht Belege</p>
          <ol className="mt-4 grid gap-x-8 min-[520px]:grid-cols-2">
            {BELEGE.map((beleg, i) => (
              <li key={beleg} className="border-ink/25 flex items-baseline gap-4 border-b py-3">
                <span className="randmarke" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {/* Komposita („Gewerbeberechtigung") dürfen bei 320px trennen,
                    sonst treibt ihr min-content die Spalte über den Viewport */}
                <span className="min-w-0 font-bold [hyphens:auto] [overflow-wrap:anywhere]">{beleg}</span>
              </li>
            ))}
          </ol>

          <Karte className="mt-10 p-6 sm:p-8">
            <h3 className="font-display text-heading-sm">Was geprüft wird, bevor jemand für uns tätig wird</h3>
            <ol className="mt-4 grid gap-2">
              {PRUEFPUNKTE.map((punkt, i) => (
                <li key={punkt} className="flex items-baseline gap-4">
                  <span className="randmarke" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 font-bold [hyphens:auto] [overflow-wrap:anywhere]">{punkt}</span>
                </li>
              ))}
            </ol>
            <p className="text-caption border-ink/25 mt-5 border-t pt-4">
              Rückmeldungen und Qualitätsstandards werden laufend berücksichtigt.
            </p>
          </Karte>
        </div>

        {/* Kennzahl-Kachel: die einzige Zahl der Seite — 8 = die acht Belege */}
        <div
          data-surface="dark"
          data-cta-gruppe="qualitaet"
          className="band-dunkel rounded-karte border border-ink shadow-versatz flex flex-col justify-between p-8 sm:p-10"
        >
          <p>
            <span ref={zahlRef} className="font-display block text-[clamp(6rem,14vw,11.25rem)] leading-[0.8]">
              8×
            </span>
            <span className="text-subheading mt-3 block font-bold">
              geprüft – für ein gutes Gefühl bei jedem Auftrag.
            </span>
          </p>
          <div>
            <p className="text-caption mt-8">
              Unser Anspruch: Verlässlich erreichbar, transparent kommuniziert und fachgerecht
              ausgeführt.
            </p>
            <p className="mt-6">
              <Knopf href="#anfrage" data-cta="primaer">
                Jetzt anfragen
              </Knopf>
            </p>
          </div>
        </div>
      </div>
    </Sektion>
  )
}
