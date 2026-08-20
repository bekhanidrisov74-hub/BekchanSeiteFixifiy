import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4189, strictPort: true } })
const b = await chromium.launch()
for (const w of [375, 390, 768, 1440]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' })
  await p.goto('http://localhost:4189/', { waitUntil: 'networkidle' })
  for (const [name, sel] of [['qualitaet', '#qualitaet h2'], ['faq', '#faq h2'], ['hero', '#start h1']]) {
    await p.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: 'center' }), sel)
    await p.waitForTimeout(250)
    const el = p.locator(sel)
    await el.screenshot({ path: `docs/fortschritt/typo-${name}-${w}.png` })
  }
  await p.close()
}
await b.close()
await server.close()
console.log('ok')
