/* Loop L5 „Seriosität" (ÄA-2) — steht in JEDER Runde an.
   Seriosität ist bei Fixify das Conversion-Argument; dieser Wächter sorgt dafür,
   dass Lead-Generierung sie nicht auffrisst.

   Geprüft wird der ausgelieferte HTML-Text aus dist/ plus die Copy in src/ (dort und
   nur dort schreiben wir Text, der erst zur Laufzeit erscheint):
     1. Bestehende Wortverbote aus CLAUDE.md → 0 Treffer
     2. Neue Sperrliste gegen Dark Patterns und Dringlichkeitsmasche → 0 Treffer
     3. Zahlen-Whitelist: jeder GELDBETRAG (Zahl mit €) muss aus services.ts ableitbar
        sein — erfundene Preise fallen auf. Prozentangaben und Zahlen ohne Währung
        erfasst diese Prüfung NICHT; dafür ist die Sperrliste zuständig.
     4. 19,90 € steht ausnahmslos beim Schlüsseldienst.

   Aufruf: node tools/_seriositaet.mjs   (setzt einen aktuellen Build voraus) */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
if (!fs.existsSync(dist)) {
  console.error('dist/ fehlt — bitte zuerst `npm run build`')
  process.exit(1)
}

/* Geprüft wird, was ein Besucher LIEST: der vorgerenderte HTML-Text ohne Auszeichnung,
   plus das JS-Bundle für Copy, die erst zur Laufzeit erscheint (Erfolgszustand,
   Fehlertexte). CSS bleibt außen vor — dort steht `width:100%`, kein Werbeversprechen. */
function dateien(dir, muster) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) return dateien(p, muster)
    return muster.test(e.name) ? [p] : []
  })
}
const htmlText = dateien(dist, /\.html$/)
  .map((f) =>
    fs
      .readFileSync(f, 'utf8')
      .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
  .join('\n')
/* Copy, die erst zur Laufzeit erscheint (Erfolgszustand, Fehlertexte), steht nicht im
   vorgerenderten HTML. Statt im Bundle zu suchen — dort stehen GSAP-Interna und
   Tailwind-Klassen wie `calc(100% + 10px)`, die jede Wortliste fluten — wird die
   Quelle gelesen: dort und nur dort schreiben wir Copy. */
const quellText = dateien(path.join(root, 'src'), /\.tsx?$/)
  .map((f) =>
    fs
      .readFileSync(f, 'utf8')
      /* Kommentare raus: dort steht, warum etwas NICHT versprochen wird
         („keine Verfügbarkeitsgarantie") — das ist die Begründung, nicht die Aussage. */
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/(^|\s)\/\/[^\n]*/g, ' '),
  )
  .join('\n')
const inhalt = `${htmlText}\n${quellText}`

const results = []
const check = (n, ok, extra = '') => results.push(`${ok ? 'OK  ' : 'FAIL'} ${n}${extra ? ' — ' + extra : ''}`)

/* ---- 1. Bestehende Verbote (CLAUDE.md „Verbindliche Inhaltsregeln") ---- */
const VERBOTEN = [
  'Glaser', 'Metalltechniker', 'Sicherheitstechniker', 'Tischler', 'Dachdecker', 'Spengler',
  'Fixpreis', 'WKO', 'vermittel', 'Vermittlung', 'Fachbetrieb finden',
  'Fachkraft finden', '\\+100',
  /* „Partner" ist verboten, „Ansprechpartner" ist die Kernaussage der Seite —
     deshalb nur Treffer ohne dieses Präfix zählen. */
  '(?<!Ansprech)Partner',
]
for (const wort of VERBOTEN) {
  const treffer = inhalt.split(new RegExp(wort, 'gi')).length - 1
  check(`Verbotener Begriff „${wort}"`, treffer === 0, `${treffer}×`)
}

/* ---- 2. Neue Sperrliste: Dark Patterns, erfundene Dringlichkeit, Superlative ----
   Der Änderungsauftrag verbietet sie ausdrücklich. „auch kurzfristig" bleibt die
   einzige freigegebene Dringlichkeitsformulierung und steht deshalb NICHT hier. */
const DARK = [
  'Countdown', 'nur noch', 'letzte Chance', 'begrenzt verfügbar', 'Angebot endet',
  'garantiert', 'Garantie', 'Bestpreis', 'günstigster', 'Testsieger', 'ausgezeichnet',
  'Nr. 1', 'Marktführer', 'sofort vor Ort', 'in 30 Minuten', 'rund um die Uhr', '24/7',
  'kostenlos anrufen', 'Gratis-',
  /* Nur die Prosa-Schreibweise mit Leerzeichen — `100%` ohne Leerzeichen ist ein
     CSS-Wert (`width:100%`), kein Versprechen. */
  '100 %',
]
for (const wort of DARK) {
  const treffer = inhalt.split(new RegExp(wort.replace(/[.+%]/g, '\\$&'), 'gi')).length - 1
  check(`Dark-Pattern-Begriff „${wort}"`, treffer === 0, `${treffer}×`)
}

/* ---- 3. Zahlen-Whitelist ----
   Erlaubt ist ausschließlich, was in services.ts steht. Ausdrücklich KEINE nackten
   Kleinzahlen in der Liste: „4", „8", „12", „13" kommen auf der Seite als Zählangaben
   vor („vier Angaben", „8×", „13 Leistungsbereiche"), tragen dort aber kein €-Zeichen
   und werden von diesem Ausdruck ohnehin nicht erfasst. In der Whitelist hätten sie
   dagegen eine frei erfundene „Servicepauschale 12 €" gedeckt. */
const servicesSrc = fs.readFileSync(path.join(root, 'src/data/services.ts'), 'utf8')
const erlaubt = new Set()
for (const m of servicesSrc.matchAll(/'(\d+)[–-](\d+) €'/g)) {
  erlaubt.add(m[1])
  erlaubt.add(m[2])
}
for (const m of servicesSrc.matchAll(/'(\d+,\d+) €'/g)) erlaubt.add(m[1])

const gefunden = new Set()
for (const m of inhalt.matchAll(/(\d{1,3}(?:,\d{2})?)\s*€/g)) gefunden.add(m[1])
const ungedeckt = [...gefunden].filter((z) => !erlaubt.has(z))
check(
  'Jeder Geldbetrag aus services.ts ableitbar',
  ungedeckt.length === 0,
  ungedeckt.length ? `ungedeckt: ${ungedeckt.join(', ')}` : `${gefunden.size} Beträge geprüft`,
)

/* ---- 4. 19,90 € gehört ausnahmslos dem Schlüsseldienst ----
   Früher stand hier `treffer === 0 || mitSchluessel > 0` — das bestand schon, wenn EINE
   einzige Fundstelle richtig war. Ein zusätzliches `anfahrt: '19,90 €'` beim Maler wäre
   allein durch den Rechtstextsatz gedeckt gewesen. Jetzt muss JEDE Fundstelle den
   Schlüsseldienst in ihrer Nähe haben, und in services.ts darf der Betrag nur an
   genau einem Datensatz hängen. */
/* Stellenweise statt per Alternation: `matchAll` findet überlappende Treffer nicht,
   und bei zwei nah beieinander liegenden Nennungen verschluckt ein Treffer den
   nächsten. Hier wird um JEDE Fundstelle ein Fenster gelegt und einzeln geprüft. */
const ungedeckteStellen = []
for (let i = inhalt.indexOf('19,90'); i !== -1; i = inhalt.indexOf('19,90', i + 1)) {
  const fenster = inhalt.slice(Math.max(0, i - 90), i + 90)
  if (!fenster.includes('Schlüsseldienst')) ungedeckteStellen.push(inhalt.slice(i - 30, i + 30).replace(/\s+/g, ' '))
}
check(
  'jede Nennung von 19,90 € steht beim Schlüsseldienst',
  ungedeckteStellen.length === 0,
  ungedeckteStellen.length ? `ohne Bezug: ${ungedeckteStellen.join(' | ')}` : 'alle Nennungen im Zusammenhang',
)

/* `[^}]*?` statt `[\s\S]*?`: sonst läuft der Ausdruck über Datensatzgrenzen hinweg und
   meldet die id des ERSTEN Eintrags statt die des Eintrags mit dem Betrag. */
const neunzehnInDaten = [...servicesSrc.matchAll(/id: '([a-z]+)'[^}]*?anfahrt: '19,90 €'/g)].map((m) => m[1])
check(
  '19,90 € in services.ts nur beim Schlüsseldienst',
  neunzehnInDaten.length === 1 && neunzehnInDaten[0] === 'schluessel',
  `gesetzt bei: ${neunzehnInDaten.join(', ') || '—'}`,
)

/* ---- Ausgabe: nur Fehlschläge einzeln, sonst wird die Liste unlesbar ---- */
const failed = results.filter((r) => r.startsWith('FAIL'))
console.log(failed.length ? failed.join('\n') : `${results.length} Prüfungen ohne Befund`)
console.log(failed.length ? `\n${failed.length} FEHLGESCHLAGEN` : '\nALLE GRÜN')
process.exit(failed.length ? 1 : 0)
