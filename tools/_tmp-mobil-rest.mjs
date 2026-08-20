import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4184, strictPort: true } })
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 375, height: 812 } })
await p.goto('http://localhost:4184/', { waitUntil: 'networkidle' })
// 1) Raster-Einschub B5 (vor Karte 6, Position i=5)
await p.evaluate(() => {
  document.querySelectorAll('#leistungen ul > li[role="presentation"]')[0]?.scrollIntoView({ block: 'center' })
})
await p.waitForTimeout(1800)
await p.screenshot({ path: 'docs/fortschritt/r4-raster-einschub1-375.png' })
// 2) Raster-Einschub B6 (vor Karte 11)
await p.evaluate(() => {
  document.querySelectorAll('#leistungen ul > li[role="presentation"]')[1]?.scrollIntoView({ block: 'center' })
})
await p.waitForTimeout(1800)
await p.screenshot({ path: 'docs/fortschritt/r4-raster-einschub2-375.png' })
// 3) Kontaktband-Fuß: Dächerlinie als Bandstufe + winkende Figur
await p.evaluate(() => {
  const f = document.querySelector('footer'); window.scrollTo({ top: f.offsetTop - 620, behavior: 'instant' })
})
await p.waitForTimeout(1800)
await p.screenshot({ path: 'docs/fortschritt/r4-kontaktband-fuss-375.png' })
await b.close()
await server.close()
console.log('ok')
