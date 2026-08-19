/* Loop L1 „Erstblick" (ÄA-2): Was ein Besucher OHNE zu scrollen beantworten kann.
   Vier Fragen, vier messbare Antworten im ersten Bildschirmfenster:
     1. Was wird angeboten?   → mindestens zwei konkrete Leistungswörter sichtbar
     2. Was kostet es?        → ein Stundensatz-Richtwert sichtbar
     3. Kann ich anrufen?     → ein tel:-Ziel, mindestens 44px hoch
     4. Wo frage ich an?      → ein Ziel auf #anfrage
   Bewusst ohne Marker-Attribute: geprüft wird, was tatsächlich lesbar ist, nicht
   was wir ausgezeichnet haben. Gerätehöhen echt (375×812 = Gerät des Auftraggebers). */
import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4173, strictPort: true } })
const browser = await chromium.launch()
const results = []
const check = (n, ok, extra = '') => results.push(`${ok ? 'OK  ' : 'FAIL'} ${n}${extra ? ' — ' + extra : ''}`)

/* Konkrete Leistungswörter — „Ansprechpartner" zählt NICHT: das ist ein Versprechen,
   keine Auskunft darüber, was Fixify tut. */
const LEISTUNGSWOERTER = [
  'Reparatur', 'Montage', 'Notfäll', 'Notfall', 'Installateur', 'Elektro', 'Rohrreinigung',
  'Schlüsseldienst', 'Maler', 'Leitung', 'Heizung', 'Handwerk',
]

for (const [width, height] of [[375, 812], [390, 844], [1440, 900]]) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' })
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)

  const befund = await page.evaluate((woerter) => {
    const vh = window.innerHeight
    const vw = window.innerWidth
    /* „im ersten Fenster sichtbar" = schneidet den Bereich 0…vh UND 0…vw, ist nicht
       versteckt und hat Fläche. Die waagrechte Prüfung ist nicht optional: das
       geschlossene Off-Canvas-Menü steht rechts außerhalb des Bildes und brachte
       sonst einen tel:-Link mit, den niemand sehen kann. */
    const imFenster = (el) => {
      const r = el.getBoundingClientRect()
      if (r.top >= vh || r.bottom <= 0 || r.left >= vw || r.right <= 0) return false
      if (r.width < 1 || r.height < 1) return false
      const s = getComputedStyle(el)
      return s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0.05
    }
    const sichtbareElemente = Array.from(document.body.querySelectorAll('*')).filter(imFenster)

    /* Text über TEXTKNOTEN sammeln, nicht über Blatt-ELEMENTE. Der frühere Filter
       `!el.querySelector('*')` warf jedes Element mit Kind weg — und damit genau die
       Eyebrow („Reparatur · Montage · Notfälle <span>— in ganz Österreich</span>"),
       deren Prüfung er tragen sollte. Grün war die Prüfung dann durch Text, der schon
       vor ÄA-2 dastand: sie hätte auch bestanden, wenn man die Eyebrow löscht. */
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const teile = []
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.textContent.trim()) continue
      if (n.parentElement && imFenster(n.parentElement)) teile.push(n.textContent)
    }
    const text = teile.join(' ')

    const treffer = woerter.filter((w) => text.includes(w))

    const telZiele = sichtbareElemente.filter(
      (el) => el.tagName === 'A' && el.getAttribute('href')?.startsWith('tel:'),
    )
    const telHoch = telZiele.filter((el) => el.getBoundingClientRect().height >= 44)
    const anfrageZiele = sichtbareElemente.filter(
      (el) => el.tagName === 'A' && el.getAttribute('href')?.includes('#anfrage'),
    )

    return {
      treffer,
      /* Stundensatz: „55–150 €" bzw. „55-150 €" — Gedankenstrich wie im Datensatz */
      preis: /\d{2,3}\s*[–-]\s*\d{2,3}\s*€/.test(text),
      preisText: (text.match(/.{0,34}\d{2,3}\s*[–-]\s*\d{2,3}\s*€.{0,20}/) || [''])[0].trim(),
      tel: telZiele.length,
      telHoch: telHoch.length,
      anfrage: anfrageZiele.length,
    }
  }, LEISTUNGSWOERTER)

  const b = `@${width}×${height}`
  check(`${b}: Was wird angeboten (≥2 Leistungswörter)`, befund.treffer.length >= 2, befund.treffer.join(', ') || 'keines')
  check(`${b}: Was kostet es (Stundensatz-Richtwert)`, befund.preis, befund.preisText || 'kein Richtwert sichtbar')
  check(`${b}: Sofort anrufen (tel: ≥44px)`, befund.telHoch > 0, `${befund.tel} tel:-Ziele, davon ${befund.telHoch} ≥44px`)
  check(`${b}: Wo anfragen (#anfrage)`, befund.anfrage > 0, `${befund.anfrage} Ziele`)
  await page.close()
}

console.log(results.join('\n'))
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(failed ? `\n${failed} FEHLGESCHLAGEN` : '\nALLE GRÜN')
await browser.close()
await server.close()
process.exit(failed ? 1 : 0)
