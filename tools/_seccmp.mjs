/* Elementgenaue Sektions-Screenshots von Prototyp-Preview und Dev-Seite */
import { chromium } from 'playwright'
import { createServer, preview } from 'vite'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
fs.mkdirSync(root + '/shots/sec', { recursive: true })
/* gebauter Stand + Prototyp-Referenz (liegt außerhalb dist/) */
const built = await preview({ root, preview: { port: 4173, strictPort: true } })
const server = await createServer({ root, server: { port: 5199, strictPort: true } })
await server.listen()
const browser = await chromium.launch()

const SECTIONS = [
  ['proof', '.v2-proof', 'main > div.wrap'],
  ['leistungen', '#leistungen', '#leistungen'],
  ['ablauf', '#ablauf', '#ablauf'],
  ['qualitaet', '#qualitaet', '#qualitaet'],
  ['preise', '#preise', '#preise'],
  ['faq', '#faq', '#faq'],
  ['footer', '.v2-footer', 'footer'],
]

const width = Number(process.argv[2] || 1440)
for (const [name, url, sel] of [
  ['proto', 'http://localhost:5199/design_handoff/_preview.html', 0],
  ['dev', 'http://localhost:4173/', 1],
]) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 30))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(500)
  for (const [sec, protoSel, devSel] of SECTIONS) {
    const s = name === 'proto' ? protoSel : devSel
    try {
      await page.locator(s).first().screenshot({ path: `${root}/shots/sec/${sec}-${name}-${width}.png` })
    } catch (e) {
      console.log('MISS', sec, name, e.message.split('\n')[0])
    }
  }
  await page.close()
}
await browser.close()
await server.close()
await built.close()
console.log('sections →', root + '/shots/sec')
