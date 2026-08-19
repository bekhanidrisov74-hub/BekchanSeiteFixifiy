export type Hinweis = 'diagnose' | 'flaeche'

export interface Service {
  /** Select-Value; ids wie im Prototyp */
  id: string
  name: string
  subline: string
  /** z. B. '75–130 €' */
  richtwert: string
  /** '39,90 €' — nur Schlüsseldienst '19,90 €' */
  anfahrt: string
  hinweis: Hinweis
  /** „AUCH KURZFRISTIG"-Chip = breite Zelle (3 Spalten, 124px-Figur) */
  chip: boolean
  /** Anzeigenummer im Leistungsraster (Prototyp-Reihenfolge ≠ Datenreihenfolge!) */
  gridPos: number
}

/** Array-Reihenfolge = Daten-/Tabellen-/Select-Reihenfolge (CLAUDE.md-Tabelle).
    Das Leistungsraster sortiert nach gridPos: 01 Installateur, 02 Rohrreinigung,
    03 Schlüsseldienst, 04 Elektrotechniker, dann 05–13 wie hier. */
export const SERVICES: Service[] = [
  { id: 'installateur', name: 'Installateur', subline: 'Sanitär, Heizung & Gas', richtwert: '75–130 €', anfahrt: '39,90 €', hinweis: 'diagnose', chip: true, gridPos: 1 },
  { id: 'elektrotechniker', name: 'Elektrotechniker', subline: 'Strom, Leitungen & Anlagen', richtwert: '80–140 €', anfahrt: '39,90 €', hinweis: 'diagnose', chip: true, gridPos: 4 },
  { id: 'rohrreinigung', name: 'Rohrreinigung', subline: 'Abfluss & Kanal', richtwert: '85–150 €', anfahrt: '39,90 €', hinweis: 'diagnose', chip: true, gridPos: 2 },
  { id: 'schluessel', name: 'Schlüsseldienst', subline: 'Türöffnung & Schlösser', richtwert: '70–120 €', anfahrt: '19,90 €', hinweis: 'diagnose', chip: true, gridPos: 3 },
  { id: 'maler', name: 'Maler', subline: 'Innen & Außen', richtwert: '55–90 €', anfahrt: '39,90 €', hinweis: 'flaeche', chip: false, gridPos: 5 },
  { id: 'fliesenleger', name: 'Fliesenleger', subline: 'Bad, Küche & Boden', richtwert: '65–110 €', anfahrt: '39,90 €', hinweis: 'flaeche', chip: false, gridPos: 6 },
  { id: 'bodenleger', name: 'Bodenleger', subline: 'Parkett, Vinyl & Teppich', richtwert: '60–100 €', anfahrt: '39,90 €', hinweis: 'flaeche', chip: false, gridPos: 7 },
  { id: 'montage', name: 'Montage', subline: 'Aufbau und Abbau', richtwert: '55–100 €', anfahrt: '39,90 €', hinweis: 'flaeche', chip: false, gridPos: 8 },
  { id: 'haushaltsgeraete', name: 'Haushaltsgeräte-Techniker', subline: 'Waschen, Kochen & Kühlen', richtwert: '75–130 €', anfahrt: '39,90 €', hinweis: 'diagnose', chip: false, gridPos: 9 },
  { id: 'klima', name: 'Klima- / Kältetechniker', subline: 'Klimaanlage & Kühlung', richtwert: '85–150 €', anfahrt: '39,90 €', hinweis: 'diagnose', chip: false, gridPos: 10 },
  { id: 'it', name: 'IT- / Netzwerktechniker', subline: 'Computer, WLAN & Netzwerk', richtwert: '70–140 €', anfahrt: '39,90 €', hinweis: 'diagnose', chip: false, gridPos: 11 },
  { id: 'sat', name: 'SAT- / Antennentechniker', subline: 'Empfang & Installation', richtwert: '70–120 €', anfahrt: '39,90 €', hinweis: 'diagnose', chip: false, gridPos: 12 },
  { id: 'smarthome', name: 'Smart-Home-Techniker', subline: 'Vernetzung & Steuerung', richtwert: '80–140 €', anfahrt: '39,90 €', hinweis: 'diagnose', chip: false, gridPos: 13 },
]

/** Leistungsraster-Reihenfolge (gridPos) */
export const SERVICES_GRID: Service[] = [...SERVICES].sort((a, b) => a.gridPos - b.gridPos)

/** Spanne aller Stundenrichtwerte, aus den Daten gerechnet statt abgeschrieben —
    ändert sich ein Wert oben, stimmt die Hero-Zeile automatisch mit.
    Bewusst NUR die Stundenspanne: eine zusammengefasste Anfahrtsangabe wäre entweder
    falsch (39,90 € gilt nicht für den Schlüsseldienst) oder würde 19,90 € aus seinem
    Zusammenhang lösen. */
const richtwertZahlen = SERVICES.flatMap((s) =>
  s.richtwert.replace(' €', '').split('–').map(Number),
)
export const RICHTWERT_SPANNE = `${Math.min(...richtwertZahlen)}–${Math.max(...richtwertZahlen)} €`

export const HINWEIS_FLAECHE =
  'Bei diesen Arbeiten wird je nach Leistung nach m² oder lfm abgerechnet; oft wird vorab ein individueller Pauschalpreis vereinbart.'
export const HINWEIS_DIAGNOSE =
  'Falls eine kostenpflichtige Diagnose oder Besichtigung erforderlich ist, nennen wir Ihnen den Preis vor Beginn.'

/** Dynamischer Richtwert-Hinweis im Formular (Wortlaut aus README/Prototyp) */
export function serviceHint(s: Service): string {
  return (
    `Fixify-Richtwert: ${s.richtwert} pro Stunde. Anfahrt Wien: ${s.anfahrt}. ` +
    'Richtwerte dienen der Orientierung – die Kostenübersicht erhalten Sie vor Arbeitsbeginn. ' +
    (s.hinweis === 'flaeche' ? HINWEIS_FLAECHE : HINWEIS_DIAGNOSE)
  )
}

export const ZEIT_OPTIONEN = ['So bald wie möglich', 'Heute', 'In den nächsten Tagen', 'Wunschtermin'] as const
