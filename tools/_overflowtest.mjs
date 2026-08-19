/* Überlauf-Prüfung (Änderungsauftrag A1): auf allen Routen und beiden Breiten darf
   nichts seitlich aus dem Viewport ragen.

   Zwei Messungen, weil eine allein nicht reicht:
   1. scrollWidth === Viewport-Breite (die Vorgabe aus dem Auftrag)
   2. kein Element mit rect.right > Viewport bzw. rect.left < 0 — das findet auch
      Überlauf aus `position: fixed`, den scrollWidth nicht erfasst.

   Geprüft wird zusätzlich bei 375 px (Breite der iPhone-Screenshots des Auftraggebers)
   und bei 320 px als schmalster realistischer Fall. */
import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4173, strictPort: true } })
const browser = await chromium.launch()
const results = []
const check = (n, ok, extra = '') => results.push(`${ok ? 'OK  ' : 'FAIL'} ${n}${extra ? ' — ' + extra : ''}`)

const ROUTEN = ['/', '/impressum', '/datenschutz']
const BREITEN = [320, 375, 390, 1440]

for (const route of ROUTEN) {
  for (const width of BREITEN) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' })
    await page.goto('http://localhost:4173' + route, { waitUntil: 'networkidle' })
    /* einmal durchscrollen: Lazy-Bilder und scroll-abhängige Elemente (Dock) aktivieren */
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 40))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(600)

    const befund = await page.evaluate(() => {
      const vw = window.innerWidth
      const raus = []
      /* Liegt das Element in einem Container, der seitlich selbst scrollt oder
         abschneidet? Dann ist ein Überstand gewollt (z. B. die Preistabelle in
         ihrem eigenen Scrollbereich) und erzeugt keinen Seitenüberlauf. */
      const inScrollbox = (el) => {
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
          const ox = getComputedStyle(p).overflowX
          if (ox === 'auto' || ox === 'scroll' || ox === 'hidden' || ox === 'clip') return true
        }
        return false
      }
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect()
        if (r.width === 0 || r.height === 0) continue
        if (getComputedStyle(el).visibility === 'hidden') continue
        if (inScrollbox(el)) continue
        /* Nur SICHTBAR angeschnittene Elemente zählen: solche, die den rechten oder
           linken Rand kreuzen. Vollständig außerhalb liegende sind Absicht —
           Skip-Link und Honeypot parken bei -9999, das geschlossene Menü-Panel
           steht komplett rechts neben dem Viewport. */
        const schneidetRechts = r.left < vw - 0.5 && r.right > vw + 0.5
        const schneidetLinks = r.right > 0.5 && r.left < -0.5
        if (schneidetRechts || schneidetLinks) {
          raus.push(
            `<${el.tagName.toLowerCase()}>` +
              `[${getComputedStyle(el).position}]` +
              `${Math.round(r.left)}..${Math.round(r.right)}` +
              `"${(el.textContent || '').trim().slice(0, 22)}"`,
          )
        }
      }
      return { vw, scroll: document.documentElement.scrollWidth, raus }
    })

    check(
      `${route} @${width}: scrollWidth === Viewport`,
      befund.scroll === befund.vw,
      `scrollWidth ${befund.scroll} / Viewport ${befund.vw}`,
    )
    check(
      `${route} @${width}: kein Element ragt seitlich hinaus`,
      befund.raus.length === 0,
      befund.raus.slice(0, 4).join(' | '),
    )
    await page.close()
  }
}

console.log(results.join('\n'))
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(failed ? `\n${failed} FEHLGESCHLAGEN` : '\nALLE GRÜN')
await browser.close()
await server.close()
process.exit(failed ? 1 : 0)
