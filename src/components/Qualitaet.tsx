import { useEffect, useRef } from 'react'
import { Sektion } from '@/components/ui/Sektion'
import { Karte } from '@/components/ui/Karte'
import { Knopf } from '@/components/ui/Knopf'
import {
  IlluGDunstabzug,
  IlluGFigurCheckliste,
  IlluGFigurChecklisteDef,
  IlluGFunke,
  IlluGGeschirrspueler,
  IlluGHaekchen,
  IlluGHoerer,
  IlluGKlemmbrettHaken,
  IlluGKuehlschrank,
  IlluGSanduhr,
  IlluGSchildHaken,
  IlluGSchraubenkopf,
  IlluGSprechblaseHaken,
  IlluGUhr,
  IlluGWasserwaageObjekt,
  IlluGWerkzeugkreuz,
} from '@/components/illu-g'
import type { ComponentType } from 'react'

/* Je Beleg sein Zeichen aus der generierten Bibliothek (dekorativ):
   Fachkräfte → Werkzeugkreuz · Berechtigung → Klemmbrett · versichert →
   Schild · Kostenübersicht vorab → Sanduhr · Termintreue → Uhr · Kontrolle →
   Häkchen · Ansprechperson → Hörer · Unterstützung → Sprechblase mit Haken */
const BELEG_ZEICHEN: ComponentType<{ className?: string }>[] = [
  IlluGWerkzeugkreuz,
  IlluGKlemmbrettHaken,
  IlluGSchildHaken,
  IlluGSanduhr,
  IlluGUhr,
  IlluGHaekchen,
  IlluGHoerer,
  IlluGSprechblaseHaken,
]
const PRUEF_ZEICHEN: ComponentType<{ className?: string }>[] = [IlluGKlemmbrettHaken, IlluGHaekchen, IlluGSchildHaken]
import { ladeMotion, useSektionMotion } from '@/lib/motion'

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

  useEffect(() => {
    let aktiv = true
    let aufraeumen: (() => void) | undefined
    ladeMotion().then((m) => {
      if (aktiv && zahlRef.current) aufraeumen = m.starteZaehler(zahlRef.current)
    })
    return () => {
      aktiv = false
      aufraeumen?.()
    }
  }, [])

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
          <IlluGFigurCheckliste className="absolute top-28 right-[5%] hidden w-40 xl:block" />
          <IlluGFunke className="absolute top-24 right-[24%] hidden w-5 xl:block" />
          <IlluGSchraubenkopf className="absolute top-[52%] left-2 w-5 xl:left-[3%]" />
          {/* Die Wasserwaage ruht am linken Rand — Werkzeug der Prüfung */}
          <IlluGWasserwaageObjekt className="absolute bottom-40 left-[1.5%] hidden w-32 min-[1360px]:block" />
        </>
      }
    >
      <IlluGFigurChecklisteDef />
      <div className="grid gap-10 lg:grid-cols-[1fr_minmax(360px,26rem)] lg:gap-16">
        <div>
          {/* Mobil/Tablet arbeitet die Prüf-Figur über der Belegliste */}
          <div className="-mt-4 mb-4 flex justify-end xl:hidden" aria-hidden="true">
            <IlluGFigurCheckliste className="w-32" />
          </div>
          <p className="randmarke">Acht Belege</p>
          <ol className="mt-4 grid gap-x-8 min-[520px]:grid-cols-2">
            {BELEGE.map((beleg, i) => {
              const Zeichen = BELEG_ZEICHEN[i]
              return (
                <li key={beleg} className="border-ink/25 flex items-center gap-4 border-b py-3">
                  <span className="randmarke" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Zeichen aria-hidden="true" className="h-6 w-6 shrink-0" />
                  {/* Komposita („Gewerbeberechtigung") dürfen bei 320px trennen,
                      sonst treibt ihr min-content die Spalte über den Viewport */}
                  <span className="min-w-0 font-bold [hyphens:auto] [overflow-wrap:anywhere]">{beleg}</span>
                </li>
              )
            })}
          </ol>

          <Karte className="mt-10 p-6 sm:p-8">
            <h3 className="font-display text-heading-sm">Was geprüft wird, bevor jemand für uns tätig wird</h3>
            <ol className="mt-4 grid gap-2">
              {PRUEFPUNKTE.map((punkt, i) => {
                const Zeichen = PRUEF_ZEICHEN[i]
                return (
                  <li key={punkt} className="flex items-center gap-4">
                    <span className="randmarke" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Zeichen aria-hidden="true" className="h-5 w-5 shrink-0" />
                    <span className="min-w-0 font-bold [hyphens:auto] [overflow-wrap:anywhere]">{punkt}</span>
                  </li>
                )
              })}
            </ol>
            <p className="text-caption border-ink/25 mt-5 border-t pt-4">
              Rückmeldungen und Qualitätsstandards werden laufend berücksichtigt.
            </p>
          </Karte>
        </div>

        {/* Kennzahl-Kachel: die einzige Zahl der Seite — 8 = die acht Belege.
            Sie nimmt ihre Höhe aus dem Inhalt (lg:self-start): gestreckt auf
            die Höhe der linken Spalte riss `justify-between` ein Loch von
            mehreren hundert Pixeln zwischen Kennzahl und Abbinder. */}
        <div
          data-surface="dark"
          data-cta-gruppe="qualitaet"
          className="band-dunkel rounded-karte border border-ink shadow-versatz flex flex-col p-8 sm:p-10 lg:self-start"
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

      {/* Gerätebord auf der Naht zu den Richtpreisen: die Küchen-Objekte des
          Haushaltsgeräte-Blatts ruhen in einer Reihe im Negativraum */}
      <div role="presentation" aria-hidden="true" className="mt-16 flex items-end justify-center gap-x-10">
        <IlluGGeschirrspueler className="h-14 w-auto" />
        <IlluGKuehlschrank className="h-16 w-auto" />
        <IlluGDunstabzug className="hidden h-12 w-auto min-[520px]:block" />
      </div>
    </Sektion>
  )
}
