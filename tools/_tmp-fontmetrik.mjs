import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4187, strictPort: true } })
const b = await chromium.launch()
const p = await b.newPage()
await p.goto('http://localhost:4187/', { waitUntil: 'networkidle' })
const m = await p.evaluate(async () => {
  await document.fonts.load('700 100px Antonio')
  const ctx = document.createElement('canvas').getContext('2d')
  ctx.font = '700 100px Antonio'
  const probe = (t) => {
    const x = ctx.measureText(t)
    return { auf: x.actualBoundingBoxAscent / 100, ab: x.actualBoundingBoxDescent / 100 }
  }
  return {
    U_umlaut: probe('Ü'),
    O_umlaut: probe('Ö'),
    u_umlaut: probe('ü'),
    versal: probe('H'),
    unterlaenge: probe('gjpqy'),
    zeileQualitaet: probe('Verlässlich. Nachvollziehbar.'),
    zeileUeber: probe('Ohne Überraschungen.'),
  }
})
console.log(JSON.stringify(m, null, 1))
await b.close()
await server.close()
