import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4192, strictPort: true } })
const b = await chromium.launch()
for (const [w, h, name] of [[1440, 900, '1440'], [375, 812, '375']]) {
  const p = await b.newPage({ viewport: { width: w, height: h } })
  await p.goto('http://localhost:4192/', { waitUntil: 'networkidle' })
  for (const [datei, sel] of [
    ['kachel', '#qualitaet [data-cta-gruppe="qualitaet"]'],
    ['bord-kueche', '#qualitaet div[role="presentation"]'],
    ['bord-bad', '#preise div[role="presentation"]'],
    ['faq-kopf', '#faq h2'],
    ['kontaktband-links', '#kontakt-bereich'],
  ]) {
    const ok = await p.evaluate((s) => {
      const el = document.querySelector(s)
      if (!el) return false
      el.scrollIntoView({ block: 'center' })
      return true
    }, sel)
    if (!ok) {
      console.log('WARN', datei)
      continue
    }
    await p.waitForTimeout(2800)
    await p.screenshot({ path: `docs/fortschritt/r6-${datei}-${name}.png` })
  }
  await p.close()
  for (const route of ['/impressum', '/datenschutz']) {
    const q = await b.newPage({ viewport: { width: w, height: h } })
    await q.goto(`http://localhost:4192${route}`, { waitUntil: 'networkidle' })
    await q.evaluate(() => document.querySelector('main div[role="presentation"]')?.scrollIntoView({ block: 'center' }))
    await q.waitForTimeout(2800)
    await q.screenshot({ path: `docs/fortschritt/r6-${route.slice(1)}-fuss-${name}.png` })
    await q.close()
  }
}
await b.close()
await server.close()
console.log('ok')
