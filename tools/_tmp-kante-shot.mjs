import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4176, strictPort: true } })
const b = await chromium.launch()
let p = await b.newPage({ viewport: { width: 1440, height: 900 } })
await p.goto('http://localhost:4176/', { waitUntil: 'networkidle' })
await p.evaluate(() => document.querySelector('#start').nextElementSibling?.scrollIntoView({ block: 'center' }))
await p.waitForTimeout(2600)
await p.screenshot({ path: 'docs/fortschritt/r3-hero-1440-kante.png' })
await p.close()
p = await b.newPage({ viewport: { width: 375, height: 812 } })
await p.goto('http://localhost:4176/', { waitUntil: 'networkidle' })
await p.evaluate(() => document.querySelector('#start').nextElementSibling?.scrollIntoView({ block: 'center' }))
await p.waitForTimeout(2600)
await p.screenshot({ path: 'docs/fortschritt/r3-hero-375-kante.png' })
await p.close()
await b.close()
await server.close()
console.log('ok')
