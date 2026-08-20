import { useState } from 'react'
import { SERVICES_GRID } from '@/data/services'
import { gruppeFuer } from '@/data/gruppen'
import { waehleLeistung } from '@/hooks/useRequestForm'
import { Sektion } from '@/components/ui/Sektion'
import { GruppenMarker } from '@/components/ui/GruppenMarker'
import { IlluFigurKoffer, IlluFunke, IlluTropfen, IlluWerkzeugRuhe } from '@/components/illustrationen'
import { useSektionMotion } from '@/lib/motion'

/* Leistungsraster (CONTENT_SOURCE B.5): alle 13 Leistungen aus services.ts —
   nie abgetippt. Rein typografische Zellen (Entscheidung: keine 13 Bilder;
   Bildsprache kommt in Prompt 11 in den Negativraum, nie in Karten).
   Jede Zelle ist EIN echter Link auf #anfrage — funktioniert ohne JavaScript;
   die Vorbelegung der Leistung ist Zugabe per Fensterereignis (waehleLeistung).
   Serienelemente tragen keinen Versatzschatten (Kontrastregel 5) → .listenzeile.
   Die Farbgruppe (Handwerk/Technik) läuft nie über Farbe allein: Label + Icon. */

export function Leistungsraster() {
  const [nurKurzfristig, setNurKurzfristig] = useState(false)
  const sichtbar = nurKurzfristig ? SERVICES_GRID.filter((s) => s.chip) : SERVICES_GRID
  const scope = useSektionMotion<HTMLElement>()

  return (
    <Sektion
      id="leistungen"
      ref={scope}
      randmarke="02 — Leistungen"
      titel="Das erledigen wir für Sie"
      lead="Vom akuten Gebrechen bis zum geplanten Projekt – 13 Leistungsbereiche aus einer Hand. Jede Zeile nennt ihren eigenen Richtwert; angefragt wird überall gleich."
      deko={
        <>
          {/* Die Figur trägt den Koffer ins Raster — „Das erledigen wir" */}
          <IlluFigurKoffer className="absolute top-28 right-[6%] hidden w-36 lg:block" />
          {/* Mobil: kleine Zeichen setzen Takt in der langen Kartenkolonne */}
          <IlluTropfen className="absolute top-[38%] right-2 w-5 lg:hidden" />
          <IlluFunke className="absolute top-[72%] left-2 w-5 lg:hidden" />
        </>
      }
    >
      {/* Filter — Checkbox nie vorausgewählt; Zähler höflich vorlesend */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <label htmlFor="filter-kurzfristig" className="flex min-h-11 cursor-pointer items-center gap-3 font-bold">
          <input
            id="filter-kurzfristig"
            type="checkbox"
            checked={nurKurzfristig}
            onChange={(e) => setNurKurzfristig(e.target.checked)}
            className="accent-ink h-5 w-5"
          />
          Nur kurzfristig verfügbare Leistungen
        </label>
        <p aria-live="polite" className="randmarke">
          {nurKurzfristig ? `${sichtbar.length} von 13 Leistungsbereichen` : '13 Leistungsbereiche'}
        </p>
      </div>

      <ul className="grid gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {sichtbar.map((s) => (
          <li key={s.id} className="h-full">
            <a
              href="#anfrage"
              onClick={() => waehleLeistung(s.id)}
              className="group listenzeile flex h-full flex-col gap-3 p-5 no-underline sm:p-6"
            >
              <span className="flex items-start justify-between gap-2">
                <span className="randmarke">{String(s.gridPos).padStart(2, '0')}</span>
                {s.chip && <span className="pille pille-papier py-0.5 text-[0.8125rem]">Auch kurzfristig</span>}
              </span>
              {/* Marker VOR dem Namen: hält in der Textfolge „Schlüsseldienst"
                  und „19,90 €" nah beieinander (Seriositäts-Fensterprüfung) */}
              <GruppenMarker gruppe={gruppeFuer(s.id)} className="self-start py-0.5 text-[0.8125rem]" />
              <span className="block">
                <span className="font-display text-heading-sm block [hyphens:auto]" lang="de-AT">
                  {s.name}
                </span>
                <span className="text-caption block">{s.subline}</span>
              </span>
              <span className="text-caption border-ink/25 mt-auto flex flex-wrap justify-between gap-x-4 gap-y-1 border-t pt-3">
                <span className="font-extrabold">Richtwert {s.richtwert}/Std.</span>
                <span>Anfahrt Wien {s.anfahrt}</span>
              </span>
              <span className="text-caption inline-flex items-center gap-1.5 font-extrabold underline-offset-4 group-hover:underline">
                Anfragen
                <span aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </a>
          </li>
        ))}
        {/* Die zwei leeren Rasterplätze der letzten Reihe gehören der
            gezeichneten Welt: Werkzeug ruht im Negativraum, nie in einer Karte */}
        {!nurKurzfristig && (
          <li role="presentation" aria-hidden="true" className="hidden items-end justify-center pb-2 lg:col-span-2 lg:flex">
            <IlluWerkzeugRuhe className="w-[22rem] max-w-full" />
          </li>
        )}
      </ul>
    </Sektion>
  )
}
