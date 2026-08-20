import { SERVICES } from '@/data/services'
import { Sektion } from '@/components/ui/Sektion'
import { Knopf } from '@/components/ui/Knopf'
import {
  IlluGFigurWasserwaage,
  IlluGFigurZeigend,
  IlluGHahn,
  IlluGHandtuchhalter,
  IlluGHeizSpule,
  IlluGKabelStecker,
  IlluGRohrbogen,
  IlluGSchraubenkopf,
  IlluGThermeObjekt,
  IlluGTropfen,
  IlluGUhr,
  IlluGWaschbeckenSpiegel,
  IlluGWaschmaschine,
  IlluGWolke,
} from '@/components/illu-g'
import { useSektionMotion } from '@/lib/motion'

/* Richtpreise (CONTENT_SOURCE B.8): 13 Zeilen aus services.ts in
   Datenreihenfolge — nie abgetippt. Rahmensätze VOR der Tabelle, primäres
   Handlungsziel direkt unter den Zahlen, Rechtstext in Lesegröße darunter
   (rechtliche Anforderung — nie einklappen, kürzen oder verkleinern).
   Tabellenrollen explizit; Kartenmodus <720px in index.css (.preistabelle). */

const RAHMENSAETZE = [
  'Richtwerte zur Orientierung, keine Endpreise.',
  'Kostenübersicht vor Arbeitsbeginn.',
  'Anfahrt transparent ausgewiesen.',
] as const

const RECHTSTEXT = [
  ['Richtpreise.', 'Fixify-Richtpreise dienen ausschließlich der Orientierung. Die tatsächlichen Kosten können abhängig von Auftrag, Aufwand, Qualifikation, Material, Zeitpunkt und Fachbetrieb abweichen.'],
  ['Maler-, Fliesenleger-, Bodenleger- und Montagearbeiten.', 'Die Abrechnung erfolgt je nach Leistung grundsätzlich nach m² (Quadratmeter) oder lfm (laufendem Meter). In vielen Fällen wird jedoch bereits vor Arbeitsbeginn ein individueller Pauschalpreis auf Basis des Aufwands und der Gegebenheiten vor Ort vereinbart.'],
  ['Anfahrt.', 'Anfahrt innerhalb Wiens: 19,90 € beim Schlüsseldienst, 39,90 € bei allen anderen Fixify-Leistungen. Für andere Bundesländer können abweichende Anfahrtskosten gelten.'],
  ['Zuschläge.', 'Außerhalb üblicher Geschäftszeiten können zusätzliche Zuschläge anfallen. Diese werden vor Arbeitsbeginn transparent kommuniziert.'],
  ['Diagnose und Besichtigung.', 'Je nach Leistung und Aufwand. Falls eine kostenpflichtige Diagnose oder Besichtigung erforderlich ist, wird der Preis vor Beginn der Leistung transparent kommuniziert.'],
] as const

export function Richtpreise() {
  const scope = useSektionMotion<HTMLElement>()
  return (
    <Sektion
      id="preise"
      ref={scope}
      randmarke="05 — Richtpreise"
      titel="Richtpreise auf einen Blick"
      lead="Fixify-Richtwerte zur Orientierung. Sie erhalten vor Arbeitsbeginn eine nachvollziehbare Kostenübersicht."
      deko={
        <>
          <IlluGWolke className="absolute top-24 right-[8%] hidden w-14 lg:block" />
          {/* Die Preisliste bekommt Ränder aus der Gerätewelt (B11/B12):
              links wäscht, rechts tropft es — beides Leistungen der Tabelle */}
          <IlluGWaschmaschine className="absolute top-[38%] left-[1.5%] hidden w-20 min-[1360px]:block" />
          <IlluGHahn className="absolute top-[58%] right-[2%] hidden w-16 min-[1360px]:block" />
        </>
      }
    >
      {/* Drei Rahmensätze — VOR der Tabelle (eingefroren) */}
      <ul className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
        {RAHMENSAETZE.map((satz) => (
          <li key={satz} className="text-caption font-bold">
            <span aria-hidden="true">✓ </span>
            {satz}
          </li>
        ))}
      </ul>

      <div className="relative">
        {/* Die Figur prüft die Übersicht — steht von außen auf der Kartenkante,
            das Karteninnere bleibt unberührt */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-[8.4rem] right-14 z-10 hidden w-24 min-[720px]:block">
          <IlluGFigurWasserwaage className="block w-full" />
        </div>
        <div className="preistabelle-huelle">
        <table className="preistabelle" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">
                Berufsgruppe
              </th>
              <th role="columnheader" scope="col">
                Fixify-Richtwert / Stunde
              </th>
              <th role="columnheader" scope="col">
                Anfahrt Wien
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {SERVICES.map((s) => (
              <tr key={s.id} role="row">
                <td role="cell">
                  <span className="font-display text-heading-sm block [hyphens:auto]" lang="de-AT">
                    {s.name}
                  </span>
                  <span className="block text-[0.875rem] leading-snug">{s.subline}</span>
                </td>
                <td role="cell">
                  <span data-kartenlabel>Richtwert/Std.</span>
                  <span>{s.richtwert}</span>
                </td>
                <td role="cell">
                  <span data-kartenlabel>Anfahrt Wien</span>
                  <span>{s.anfahrt}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>

      {/* Mobil: ein Tropfen setzt den Takt zwischen Tabelle und Abschluss */}
      <div className="mt-6 flex justify-end pr-2 min-[720px]:hidden" aria-hidden="true">
        <IlluGTropfen className="w-4" />
      </div>

      {/* Bad-Bord unter der Tabelle: die restlichen Objekte des Bad-Blatts
          (Sanitär ist die erste Zeile der Tabelle) */}
      <div role="presentation" aria-hidden="true" className="mt-12 flex items-end justify-center gap-x-10">
        <IlluGWaschbeckenSpiegel className="h-16 w-auto" />
        <IlluGHandtuchhalter className="hidden h-14 w-auto min-[520px]:block" />
        <IlluGThermeObjekt className="h-14 w-auto" />
      </div>
      {/* Abschluss — primäres Handlungsziel direkt unter den Zahlen;
          die präsentierende Figur weist auf den Weg zum Formular */}
      <div className="relative mt-8 max-w-[44rem] min-[720px]:mt-8" data-cta-gruppe="preise">
        <IlluGFigurZeigend
          aria-hidden="true"
          className="pointer-events-none absolute top-0 -right-4 hidden w-24 -scale-x-100 lg:block xl:-right-36"
        />
        <p>
          Was Ihr Auftrag konkret kostet, hängt von Aufwand, Arbeitszeit und Material ab. Sagen Sie
          uns kurz, worum es geht – die Kostenübersicht erhalten Sie vor Arbeitsbeginn.
        </p>
        <p className="mt-5">
          <Knopf href="#anfrage" pfeil data-cta="primaer">
            Anfrage starten
          </Knopf>
        </p>
      </div>

      {/* Rechtstext — Lesegröße, sichtbarer Teil der Seite (DESIGNRICHTUNG §2).
          Der Negativraum rechts gehört der Zeit: die Uhr steht für
          „vor Arbeitsbeginn", dazu sparsames Himmel-Vokabular. */}
      <div className="relative mt-16">
        <div className="illu-ebene" aria-hidden="true">
          <IlluGUhr className="absolute top-20 right-[9%] hidden w-24 xl:block" />
          <IlluGTropfen className="absolute top-64 right-[19%] hidden w-5 xl:block" />
          <IlluGSchraubenkopf className="absolute top-[70%] right-[8%] hidden w-5 xl:block" />
        </div>
        <div className="flex items-start justify-between gap-6">
          <h3 className="font-display text-[2.5rem] leading-[1.05]" data-reveal>Was diese Werte bedeuten</h3>
          {/* Mobil rückt die Uhr neben die Überschrift */}
          <IlluGUhr aria-hidden="true" className="w-14 shrink-0 xl:hidden" />
        </div>
        <div className="bg-ink mt-3 h-0.5 w-12" aria-hidden="true"></div>
        <div className="mt-6 grid max-w-[68ch] gap-5 text-[1.125rem] leading-[1.6]">
          {RECHTSTEXT.map(([anfang, text]) => (
            <p key={anfang}>
              <strong className="font-extrabold">{anfang}</strong> {text}
            </p>
          ))}
        </div>

        {/* Leitungs-Bord am Sektionsfuß: Rohre und Verbindungsstücke */}
        <div role="presentation" aria-hidden="true" className="mt-14 flex items-end justify-center gap-x-10">
          <IlluGRohrbogen className="h-12 w-auto" />
          <IlluGHeizSpule className="hidden h-12 w-auto min-[520px]:block" />
          <IlluGKabelStecker className="h-7 w-auto" />
        </div>
      </div>
    </Sektion>
  )
}
