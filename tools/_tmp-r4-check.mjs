/* Wegwerf-Skript Runde 4: Ohne-JS- und Reduced-Motion-Handprüfung über ALLE
   Routen + Ganzseiten-Screenshots bei 1440/375. */
import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4178, strictPort: true } })
const b = await chromium.launch()
const out = []

for (const route of ['/', '/impressum', '/datenschutz']) {
  for (const [w, h] of [[1440, 900], [375, 812]]) {
    // ohne JavaScript: jeder Aufdeck-Deckel unberührt (Illustration voll sichtbar)
    let p = await b.newPage({ viewport: { width: w, height: h }, javaScriptEnabled: false })
    await p.goto(`http://localhost:4178${route}`, { waitUntil: 'load' })
    const ohne = await p.evaluate(() => {
      const svgs = [...document.querySelectorAll('svg[data-illu-g]')]
      const zu = svgs.filter((s) => {
        const r = s.querySelector('[data-aufdeck]')
        return r && getComputedStyle(r).transform !== 'none'
      })
      const verwaist = [...document.querySelectorAll('use')].filter((u) => {
        const ref = u.getAttribute('href') || u.getAttribute('xlink:href') || ''
        return ref.startsWith('#') && !document.getElementById(ref.slice(1))
      }).length
      return { anzahl: svgs.length, verdeckt: zu.length, verwaist }
    })
    out.push(`${route} @${w} ohne JS: ${ohne.anzahl} illu-g, ${ohne.verdeckt} verdeckt, ${ohne.verwaist} use verwaist ${ohne.verdeckt === 0 && ohne.verwaist === 0 ? 'OK' : 'FAIL'}`)
    await p.close()

    // reduced-motion: Deckel nie zugezogen, nichts läuft
    p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })
    await p.goto(`http://localhost:4178${route}`, { waitUntil: 'networkidle' })
    await p.waitForTimeout(900)
    const red = await p.evaluate(() => {
      const svgs = [...document.querySelectorAll('svg[data-illu-g]')]
      const zu = svgs.filter((s) => {
        const r = s.querySelector('[data-aufdeck]')
        return r && getComputedStyle(r).transform !== 'none'
      })
      const tropfen = [...document.querySelectorAll('[data-tropfen-loop]')].filter(
        (t) => getComputedStyle(t).opacity !== '1',
      )
      return { verdeckt: zu.length, tropfenWeg: tropfen.length }
    })
    out.push(`${route} @${w} reduced: verdeckt=${red.verdeckt} tropfen-ausgeblendet=${red.tropfenWeg} ${red.verdeckt === 0 && red.tropfenWeg === 0 ? 'OK' : 'FAIL'}`)
    await p.close()
  }
}

// Ganzseiten-Screenshots mit JS (Endzustände nach den Tweens)
for (const [w, h, name] of [[1440, 900, '1440'], [375, 812, '375']]) {
  const p = await b.newPage({ viewport: { width: w, height: h } })
  await p.goto('http://localhost:4178/', { waitUntil: 'networkidle' })
  // einmal langsam bis unten scrollen, damit alle once-Trigger gefeuert haben
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((f) => setTimeout(f, 120))
    }
    window.scrollTo(0, 0)
  })
  await p.waitForTimeout(1400)
  await p.screenshot({ path: `docs/fortschritt/r4-gesamtseite-${name}.png`, fullPage: true })
  await p.close()
}
await b.close()
await server.close()
console.log(out.join('\n'))
