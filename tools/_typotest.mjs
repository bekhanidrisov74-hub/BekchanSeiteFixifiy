/* Typo-Härtetest: VERTIKALE Kollision in Display-Überschriften.
   Anlass (Abnahme-Rückmeldung): Die 0,8er-Zeilenhöhe des Referenzsystems ließ
   deutsche Versal-Umlaute (Punkte auf 1,05 em, gemessen) in die Zeile darüber
   stoßen — der Überlauftest sah das nicht, er prüft nur horizontal.

   Prüfung, effektbasiert: Jedes sichtbare .font-display-Element wird in seine
   GERENDERTEN Zeilen zerlegt (Range-Rects, wortweise). Je Zeile misst ein
   Canvas mit der echten Schrift die Tinten-Ausdehnung (actualBoundingBox).
   Für jedes benachbarte Zeilenpaar gilt: Unterlänge(oben) + Oberlänge(unten)
   darf die Zeilenhöhe nicht übersteigen — sonst berührt sich Tinte.
   Breiten laut Auftrag: 375, 390, 768, 1440. Alle drei Routen.
   Zusätzlich Plausibilität: die zwei härtesten Zeilen („Verlässlich …" und
   „Ihre Fragen …") müssen auf mindestens einer Breite mehrzeilig laufen —
   sonst prüft der Test ins Leere. */
import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4173, strictPort: true } })
const browser = await chromium.launch()
const ergebnisse = []
const check = (n, ok, extra = '') => ergebnisse.push(`${ok ? 'OK  ' : 'FAIL'} ${n}${extra ? ' — ' + extra : ''}`)

const HAERTEFAELLE = ['Verlässlich. Nachvollziehbar. Ohne Überraschungen.', 'Ihre Fragen, klar beantwortet.']
const mehrzeiligGesehen = new Map(HAERTEFAELLE.map((t) => [t, false]))

for (const route of ['/', '/impressum', '/datenschutz']) {
  for (const breite of [375, 390, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width: breite, height: 900 }, reducedMotion: 'reduce' })
    await page.goto(`http://localhost:4173${route}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(300)
    const befunde = await page.evaluate(async () => {
      await document.fonts.ready
      const ctx = document.createElement('canvas').getContext('2d')
      const out = []
      for (const el of document.querySelectorAll('.font-display')) {
        if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue
        const stil = getComputedStyle(el)
        const fontPx = parseFloat(stil.fontSize)
        const zeilePx = parseFloat(stil.lineHeight)
        if (!fontPx || !zeilePx) continue
        /* Zeilen einsammeln: wortweise Ranges, gruppiert nach Oberkante */
        const zeilen = []
        const geher = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
        let knoten
        while ((knoten = geher.nextNode())) {
          const text = knoten.textContent
          const wortRe = /\S+/g
          let m
          while ((m = wortRe.exec(text))) {
            const r = document.createRange()
            r.setStart(knoten, m.index)
            r.setEnd(knoten, m.index + m[0].length)
            const rect = r.getBoundingClientRect()
            if (!rect.width) continue
            const zeile = zeilen.find((z) => Math.abs(z.top - rect.top) < fontPx * 0.4)
            if (zeile) {
              zeile.text += ' ' + m[0]
            } else {
              zeilen.push({ top: rect.top, text: m[0] })
            }
          }
        }
        if (zeilen.length < 2) continue
        zeilen.sort((a, b) => a.top - b.top)
        ctx.font = `${stil.fontWeight} 100px ${stil.fontFamily}`
        const metrik = zeilen.map((z) => {
          const x = ctx.measureText(z.text)
          return { text: z.text, auf: x.actualBoundingBoxAscent / 100, ab: x.actualBoundingBoxDescent / 100 }
        })
        for (let i = 0; i + 1 < metrik.length; i++) {
          const noetig = (metrik[i].ab + metrik[i + 1].auf) * fontPx
          out.push({
            text: el.textContent.trim().slice(0, 48),
            oben: metrik[i].text.slice(-16),
            unten: metrik[i + 1].text.slice(0, 16),
            noetig: Math.round(noetig * 10) / 10,
            zeilePx: Math.round(zeilePx * 10) / 10,
            kollidiert: noetig > zeilePx + 0.5,
            voll: el.textContent.trim(),
          })
        }
      }
      return out
    })
    for (const b of befunde) {
      for (const h of HAERTEFAELLE) if (b.voll === h) mehrzeiligGesehen.set(h, true)
      if (b.kollidiert)
        check(`${route} @${breite} „${b.text}“`, false, `„…${b.oben}“ über „${b.unten}…“ braucht ${b.noetig}px, Zeilenhöhe ${b.zeilePx}px`)
    }
    const anzahl = befunde.length
    if (anzahl && !befunde.some((b) => b.kollidiert))
      check(`${route} @${breite}: ${anzahl} Zeilenpaare ohne Berührung`, true)
    await page.close()
  }
}
for (const [text, gesehen] of mehrzeiligGesehen)
  check(`Härtefall mehrzeilig geprüft: „${text.slice(0, 32)}…“`, gesehen)

await browser.close()
await server.close()
console.log(ergebnisse.join('\n'))
const fails = ergebnisse.filter((z) => z.startsWith('FAIL')).length
console.log(fails ? `\n${fails} FEHLGESCHLAGEN` : '\nALLE GRÜN')
process.exit(fails ? 1 : 0)
