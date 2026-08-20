import { SERVICES } from '@/data/services'
import { Sektion } from '@/components/ui/Sektion'
import { Knopf } from '@/components/ui/Knopf'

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
  return (
    <Sektion
      id="preise"
      randmarke="05 — Richtpreise"
      titel="Richtpreise auf einen Blick"
      lead="Fixify-Richtwerte zur Orientierung. Sie erhalten vor Arbeitsbeginn eine nachvollziehbare Kostenübersicht."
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

      {/* Abschluss — primäres Handlungsziel direkt unter den Zahlen */}
      <div className="mt-8 max-w-[44rem]" data-cta-gruppe="preise">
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

      {/* Rechtstext — Lesegröße, sichtbarer Teil der Seite (DESIGNRICHTUNG §2) */}
      <div className="mt-16">
        <h3 className="font-display text-[2.5rem] leading-[1.05]">Was diese Werte bedeuten</h3>
        <div className="bg-ink mt-3 h-0.5 w-12" aria-hidden="true"></div>
        <div className="mt-6 grid max-w-[68ch] gap-5 text-[1.125rem] leading-[1.6]">
          {RECHTSTEXT.map(([anfang, text]) => (
            <p key={anfang}>
              <strong className="font-extrabold">{anfang}</strong> {text}
            </p>
          ))}
        </div>
      </div>
    </Sektion>
  )
}
