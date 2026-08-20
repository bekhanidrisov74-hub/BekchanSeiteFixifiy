import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4177, strictPort: true } })
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
await p.goto('http://localhost:4177/', { waitUntil: 'load' })
await p.evaluate(() => window.scrollTo(0, 420))
const clip = { x: 80, y: 250, width: 700, height: 560 }
for (let i = 0; i < 14; i++) {
  await p.screenshot({ path: `docs/fortschritt/_frame-${String(i).padStart(2, '0')}.png`, clip })
  await p.waitForTimeout(180)
}
await b.close()
await server.close()
console.log('ok')
