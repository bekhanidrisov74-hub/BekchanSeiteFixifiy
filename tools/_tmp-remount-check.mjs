/* Prüft die Bündel-Diät: Nach Hydration + Filter-Toggle (unmount/remount der
   Karten) müssen alle Kartenmotive wieder VOLLSTÄNDIG im DOM stehen. */
import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4190, strictPort: true } })
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
const warnungen = []
p.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && warnungen.push(m.text()))
await p.goto('http://localhost:4190/', { waitUntil: 'networkidle' })
await p.waitForTimeout(800)

const zaehle = () =>
  p.evaluate(() => [...document.querySelectorAll('#leistungen a svg[data-illu-g] g')].map((g) => g.innerHTML.length))

const vorher = await zaehle()
await p.locator('#filter-kurzfristig').scrollIntoViewIfNeeded()
await p.locator('#filter-kurzfristig').click({ force: true })
await p.waitForTimeout(300)
const gefiltert = await zaehle()
await p.locator('#filter-kurzfristig').click({ force: true })
await p.waitForTimeout(300)
const nachher = await zaehle()
const leer = nachher.filter((n) => n < 50).length
console.log('vorher:', vorher.length, 'Motive, min', Math.min(...vorher), 'B')
console.log('gefiltert:', gefiltert.length, 'Motive, min', Math.min(...gefiltert), 'B')
console.log('nach Remount:', nachher.length, 'Motive, min', Math.min(...nachher), 'B —', leer ? `FAIL ${leer} LEER` : 'OK alle gefüllt')
console.log('Konsole error/warn:', warnungen.length ? warnungen.join(' | ').slice(0, 300) : 'leer')
await b.close()
await server.close()
