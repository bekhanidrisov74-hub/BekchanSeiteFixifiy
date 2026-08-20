/* Wegwerf-Skript Runde 3: Hero-Demo prüfen und ablichten.
   1) normal (Animation gelaufen), 2) ohne JavaScript, 3) reduced-motion.
   Prüft dabei den Aufdeck-Fallstrick: ohne JS keine Transform am Clip-Deckel. */
import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4174, strictPort: true } })
const browser = await chromium.launch()
const out = []

for (const [breite, hoehe, name] of [[1440, 900, '1440'], [375, 812, '375']]) {
  // 1) mit JS und Bewegung — Endzustand nach den Einstands-Tweens
  let page = await browser.newPage({ viewport: { width: breite, height: hoehe } })
  const konsole = []
  page.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && konsole.push(m.text()))
  await page.goto('http://localhost:4174/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2600)
  await page.screenshot({ path: `docs/fortschritt/r3-hero-${name}.png` })
  const deckel = await page.evaluate(() => {
    const r = document.querySelector('#start svg[data-illu-g] [data-aufdeck]')
    return r ? getComputedStyle(r).transform : 'FEHLT'
  })
  out.push(`[${name}] mit JS: Aufdeck-Transform nach Lauf = ${deckel}`)
  out.push(`[${name}] Konsole (error/warn): ${konsole.length ? konsole.join(' | ').slice(0, 400) : 'leer'}`)
  await page.close()

  // 2) ohne JavaScript — alles muss vollständig sichtbar sein
  page = await browser.newPage({ viewport: { width: breite, height: hoehe }, javaScriptEnabled: false })
  await page.goto('http://localhost:4174/', { waitUntil: 'load' })
  await page.waitForTimeout(400)
  await page.screenshot({ path: `docs/fortschritt/r3-hero-${name}-ohnejs.png` })
  const ohneJs = await page.evaluate(() => {
    const svgs = [...document.querySelectorAll('#start svg[data-illu-g]')]
    return svgs.map((s) => {
      const r = s.querySelector('[data-aufdeck]')
      return `${s.getAttribute('viewBox')}: deckel=${r ? getComputedStyle(r).transform : 'FEHLT'}`
    })
  })
  out.push(`[${name}] ohne JS (${ohneJs.length} illu-g): ${ohneJs.join(' · ')}`)
  await page.close()

  // 3) reduzierte Bewegung — Endzustände sofort, kein Tropfen-Loop
  page = await browser.newPage({ viewport: { width: breite, height: hoehe }, reducedMotion: 'reduce' })
  await page.goto('http://localhost:4174/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  const reduziert = await page.evaluate(() => {
    const r = document.querySelector('#start svg[data-illu-g] [data-aufdeck]')
    const t = document.querySelector('#start [data-tropfen-loop]')
    return `deckel=${r ? getComputedStyle(r).transform : 'FEHLT'} tropfen=${t ? getComputedStyle(t).opacity : 'FEHLT'}`
  })
  out.push(`[${name}] reduced-motion: ${reduziert}`)
  await page.close()
}
await browser.close()
await server.close()
console.log(out.join('\n'))
