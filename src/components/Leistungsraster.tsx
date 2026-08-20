import { Fragment, useState, type ComponentType } from 'react'
import { SERVICES_GRID } from '@/data/services'
import { gruppeFuer } from '@/data/gruppen'
import { waehleLeistung } from '@/hooks/useRequestForm'
import { Sektion } from '@/components/ui/Sektion'
import { GruppenMarker } from '@/components/ui/GruppenMarker'
import {
  IlluGBohrer,
  IlluGFigurKofferStehend,
  IlluGFigurLeiterSchulter,
  IlluGFliese,
  IlluGFunke,
  IlluGHammer,
  IlluGHerd,
  IlluGKlingelknopf,
  IlluGParkett,
  IlluGPinsel,
  IlluGPlatine,
  IlluGPoseKniendBoden,
  IlluGRohrzange,
  IlluGSatSchuessel,
  IlluGSchluessel,
  IlluGSchraubenkopf,
  IlluGSchraubenzieher,
  IlluGSiphonObjekt,
  IlluGSteckdose,
  IlluGSzeneLeiterLampe,
  IlluGSzeneRohrreinigung,
  IlluGSzeneTherme,
  IlluGSzeneTuerschloss,
  IlluGTropfen,
  IlluGVentilator,
  IlluGWanne,
  IlluGWerkzeugPaar,
  IlluGWolke,
} from '@/components/illu-g'

/* Je Leistung EIN inhaltlich passendes Motiv aus der generierten Bibliothek
   (Auftraggeber-Zuordnung: „inhaltlich richtig statt dekorativ") */
const KARTEN_MOTIVE: Record<string, ComponentType<{ className?: string }>> = {
  installateur: IlluGWanne,
  rohrreinigung: IlluGSiphonObjekt,
  schluessel: IlluGSchluessel,
  elektrotechniker: IlluGSteckdose,
  maler: IlluGPinsel,
  fliesenleger: IlluGFliese,
  bodenleger: IlluGParkett,
  montage: IlluGBohrer,
  haushaltsgeraete: IlluGHerd,
  klima: IlluGVentilator,
  it: IlluGPlatine,
  sat: IlluGSatSchuessel,
  smarthome: IlluGKlingelknopf,
}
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
        /* Die Figur trägt den Koffer ins Raster — „Das erledigen wir" */
        <IlluGFigurKofferStehend className="absolute top-24 right-[6%] hidden w-32 lg:block" />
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
        {sichtbar.map((s, i) => (
          <Fragment key={s.id}>
            {/* Mobil setzen zwei kleine Szenen Takt in der langen Kartenkolonne
                (Fluss-Elemente VOR der Karte, nie auf einer Karte) */}
            {!nurKurzfristig && i === 5 && (
              <li role="presentation" aria-hidden="true" className="flex justify-center py-1 min-[520px]:hidden">
                <IlluGSzeneTherme className="w-32" />
              </li>
            )}
            {!nurKurzfristig && i === 7 && (
              <li role="presentation" aria-hidden="true" className="flex justify-center py-1 min-[520px]:hidden">
                <IlluGPoseKniendBoden className="w-32" />
              </li>
            )}
            {!nurKurzfristig && i === 10 && (
              <li role="presentation" aria-hidden="true" className="flex justify-center py-1 min-[520px]:hidden">
                <IlluGSzeneLeiterLampe className="w-28" />
              </li>
            )}
          <li className="relative h-full">
            {/* Mobil: kleine Zeichen setzen Takt ZWISCHEN den Kartenreihen —
                fest an der Liste verankert, nie auf einer Karte */}
            {!nurKurzfristig && i === 3 && (
              <IlluGTropfen aria-hidden="true" className="absolute -top-4 right-1 w-4 min-[520px]:hidden" />
            )}
            {!nurKurzfristig && i === 6 && (
              <IlluGSchraubenkopf aria-hidden="true" className="absolute -top-4 left-1 w-4 min-[520px]:hidden" />
            )}
            {!nurKurzfristig && i === 9 && (
              <IlluGFunke aria-hidden="true" className="absolute -top-4 right-1 w-4 min-[520px]:hidden" />
            )}
            {!nurKurzfristig && i === 12 && (
              <IlluGWolke aria-hidden="true" className="absolute -top-5 left-1 w-9 min-[520px]:hidden" />
            )}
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
              {/* Motiv im DOM VOR dem Namen (flex-row-reverse stellt es optisch
                  nach rechts): sein SVG-Markup darf das ±90-Zeichen-Fenster
                  der Seriositäts-Prüfung zwischen Leistungsname und
                  Anfahrtspreis nicht auseinanderschieben */}
              <span className="flex flex-row-reverse items-start justify-between gap-3">
                {(() => {
                  const Motiv = KARTEN_MOTIVE[s.id]
                  return Motiv ? <Motiv className="mt-1 h-12 w-14 shrink-0" /> : null
                })()}
                <span className="block min-w-0">
                  <span className="font-display text-heading-sm block [hyphens:auto]" lang="de-AT">
                    {s.name}
                  </span>
                  <span className="text-caption block">{s.subline}</span>
                </span>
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
          </Fragment>
        ))}
        {/* Die zwei leeren Rasterplätze der letzten Reihe gehören der
            gezeichneten Welt: Gewerke-Szenen im Negativraum (Schlüsseldienst
            und Rohrreinigung — beide aus den 13 Leistungen), nie in einer Karte */}
        {!nurKurzfristig && (
          <li role="presentation" aria-hidden="true" className="hidden items-end justify-center gap-8 pb-2 min-[520px]:flex lg:col-span-2">
            <IlluGSzeneTuerschloss className="w-52 max-w-full" />
            <IlluGFigurLeiterSchulter className="hidden w-40 max-w-full min-[900px]:block" />
            <IlluGSzeneRohrreinigung className="hidden w-64 max-w-full lg:block" />
          </li>
        )}
      </ul>

      {/* Werkzeugbord auf der Naht zum Ablauf: das restliche Werkzeugblatt
          ruht in einer Reihe im Negativraum (mobil eine Auswahl) */}
      <div role="presentation" aria-hidden="true" className="mt-14 flex flex-wrap items-end justify-center gap-x-10 gap-y-4 lg:mt-16">
        <IlluGRohrzange className="h-12 w-auto" />
        <IlluGHammer className="hidden h-12 w-auto min-[520px]:block" />
        <IlluGSchraubenzieher className="h-7 w-auto" />
        <IlluGWerkzeugPaar className="hidden h-14 w-auto min-[720px]:block" />
      </div>
    </Sektion>
  )
}
