import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4191, strictPort: true } })
const b = await chromium.launch()

const ZIELE = [
  ['raster-karten', '#leistungen ul > li:nth-child(3)', 'center'],
  ['raster-fuss', '#leistungen ul > li:nth-last-child(2)', 'center'],
  ['ablauf', '#ablauf ol', 'center'],
  ['qualitaet-belege', '#qualitaet ol', 'center'],
  ['preise-kopf', '#preise table', 'start'],
  ['preise-cta', '#preise [data-cta-gruppe="preise"]', 'center'],
  ['kontaktband', '#kontakt-bereich', 'center'],
  ['faq-cta', '#faq [data-cta-gruppe="faq"]', 'center'],
]

for (const [w, h, name] of [[1440, 900, '1440'], [375, 812, '375']]) {
  const p = await b.newPage({ viewport: { width: w, height: h } })
  await p.goto('http://localhost:4191/', { waitUntil: 'networkidle' })
  for (const [datei, selektor, block] of ZIELE) {
    const ok = await p.evaluate(
      ([s, bl]) => {
        const el = document.querySelector(s)
        if (!el) return false
        el.scrollIntoView({ block: bl })
        return true
      },
      [selektor, block],
    )
    if (!ok) {
      console.log(`WARN ${datei}: ${selektor} nicht gefunden @${name}`)
      continue
    }
    await p.waitForTimeout(1600)
    await p.screenshot({ path: `docs/fortschritt/r4-${datei}-${name}.png` })
  }
  await p.close()
}
await b.close()
await server.close()
console.log('ok')
