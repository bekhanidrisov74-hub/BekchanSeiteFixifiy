import { chromium } from 'playwright'
import { preview } from 'vite'
import { AxeBuilder } from '@axe-core/playwright'
import path from 'node:path'

/* prüft den Production-Build (prerendert + hydratisiert), nicht den Dev-Server */
const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 5199, strictPort: true } })
const browser = await chromium.launch()
const results = []
const check = (name, ok, extra = '') => results.push(`${ok ? 'OK  ' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`)
/* Übersprungen wird NUR, wenn das Ziel nachweislich fehlt (nicht im DOM) — nie, weil
   eine Prüfung fehlschlägt. Bei der Abnahme muss der Zähler 0 sein. */
const skipped = []
const skip = (name, why) => { skipped.push(name); results.push(`SKIP ${name} — ${why}`) }

/* axe über alle drei Routen, je Desktop und Mobil */
for (const route of ['/', '/impressum', '/datenschutz']) {
  for (const width of [1440, 390]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    await page.goto('http://localhost:5199' + route, { waitUntil: 'networkidle' })
    await page.waitForTimeout(500)
    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    check(`axe ${route} ${width}px: 0 Verstöße`, axe.violations.length === 0)
    for (const v of axe.violations)
      results.push(`     ${v.id} (${v.impact}): ${v.help} → ${v.nodes.length} Knoten, z. B. ${v.nodes[0]?.target}`)
    await ctx.close()
  }
}

/* Strukturchecks */
{
  const page = await browser.newPage({ viewport: { width: 390, height: 900 }, reducedMotion: 'reduce' })
  await page.goto('http://localhost:5199/', { waitUntil: 'networkidle' })
  const s = await page.evaluate(() => {
    const roles = (sel) => document.querySelectorAll(sel).length
    const table = document.querySelector('#preise [role=table]')
    const thead = table?.querySelector('thead')
    const theadCS = thead ? getComputedStyle(thead) : null
    const td = document.querySelector('#preise td')
    return {
      preiseDa: !!document.querySelector('#preise'),
      h1: roles('h1'),
      main: roles('main'),
      roleTable: roles('#preise [role=table]'),
      roleRowgroup: roles('#preise [role=rowgroup]'),
      roleRow: roles('#preise [role=row]'),
      roleColumnheader: roles('#preise [role=columnheader]'),
      roleCell: roles('#preise [role=cell]'),
      theadDisplay: theadCS?.display,
      theadPosition: theadCS?.position,
      theadClip: theadCS?.clipPath || theadCS?.clip,
      tdDisplay: td ? getComputedStyle(td).display : null,
      /* Ueber data-kartenlabel statt ueber `td span`: der breite Selektor zaehlte jeden
         Span in einer Zelle mit und sprang von 26 auf 52, als die Berufsgruppe eine
         Subline bekam - ohne dass an den Labels etwas falsch war. */
      cardLabels: Array.from(document.querySelectorAll('#preise td [data-kartenlabel]')).filter((el) => getComputedStyle(el).display !== 'none').length,
      viewportMeta: document.querySelector('meta[name=viewport]').content,
      lang: document.documentElement.lang,
      skipLink: !!document.querySelector('a[href="#hauptinhalt"]'),
      hpAria: document.querySelector('#fx-firma')?.closest('[aria-hidden]') !== null,
    }
  })
  check('genau ein h1', s.h1 === 1, String(s.h1))
  check('main-Landmark', s.main === 1)
  if (!s.preiseDa) {
    for (const n of ['role=table', 'role=rowgroup ×2', 'role=row ×14', 'role=columnheader ×3', 'role=cell ×39', 'thead <720 versteckt', 'td Kartenmodus', '26 Kartenlabels'])
      skip(`Preistabelle: ${n}`, '#preise fehlt')
  } else {
    check('role=table', s.roleTable === 1)
    check('role=rowgroup ×2', s.roleRowgroup === 2, String(s.roleRowgroup))
    check('role=row ×14', s.roleRow === 14, String(s.roleRow))
    check('role=columnheader ×3', s.roleColumnheader === 3, String(s.roleColumnheader))
    check('role=cell ×39', s.roleCell === 39, String(s.roleCell))
    check('thead <720 versteckt, nicht display:none', s.theadDisplay !== 'none' && s.theadPosition === 'absolute', `${s.theadDisplay}/${s.theadPosition}`)
    check('td display:block (Kartenmodus)', s.tdDisplay === 'block', s.tdDisplay)
    check('26 sichtbare Kartenlabels', s.cardLabels === 26, String(s.cardLabels))
  }
  check('Zoom nicht deaktiviert', !/user-scalable=no|maximum-scale=1(\b|,)/.test(s.viewportMeta), s.viewportMeta)
  check('lang=de-AT', s.lang === 'de-AT', s.lang)
  check('Skip-Link', s.skipLink)

  // kein horizontales Scrollen
  const hScroll = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  check('kein horizontales Scrollen 390px', hScroll <= 0, String(hScroll))
  await page.close()
}

/* Tastatur & Fokusring */
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  await page.goto('http://localhost:5199/', { waitUntil: 'networkidle' })
  await page.keyboard.press('Tab')
  const first = await page.evaluate(() => document.activeElement?.textContent?.trim())
  check('Tab 1 = Skip-Link', first === 'Zum Hauptinhalt springen', first)
  const skipVisible = await page.evaluate(() => {
    const el = document.activeElement
    const r = el.getBoundingClientRect()
    return r.left >= 0 && r.top >= 0 && r.width > 0
  })
  check('Skip-Link bei Fokus sichtbar', skipVisible)
  const ring = await page.evaluate(() => {
    const cs = getComputedStyle(document.activeElement)
    return { outlineColor: cs.outlineColor, outlineWidth: cs.outlineWidth, outlineStyle: cs.outlineStyle, offset: cs.outlineOffset }
  })
  /* Sollwert-Umstellung (Freigabe Auftraggeber, 2026-08-20): Gold #e3ad12 war
     eine Konstante der ALTEN Aushang-Gestaltung; der Neubau setzt den Fokusring
     in der Tinte #0A3338 (CLAUDE.md-Farbregel 2). Geprüft wird unverändert:
     Ring existiert, 3px, 2px Abstand. */
  check('Fokusring Tinte 3px Offset 2px', ring.outlineColor === 'rgb(10, 51, 56)' && ring.outlineWidth === '3px' && ring.offset === '2px', JSON.stringify(ring))
  // Durch die Seite tabben — kommt man bis in den Footer?
  for (let i = 0; i < 60; i++) await page.keyboard.press('Tab')
  const deep = await page.evaluate(() => document.activeElement?.textContent?.trim()?.slice(0, 30))
  check('60× Tab erreicht tiefe Ziele', !!deep, deep)
  // Dock-Links im versteckten Zustand nicht fokussierbar (inert) — Update ist rAF-gedrosselt
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(300)
  const dockFocusable = await page.evaluate(() => {
    const nav = document.querySelector('nav[aria-label="Schnellzugriff"]')
    return nav ? nav.inert : null
  })
  if (dockFocusable === null) skip('Dock oben inert (nicht fokussierbar)', 'Dock fehlt')
  else check('Dock oben inert (nicht fokussierbar)', dockFocusable === true)
  await page.close()
}

console.log(results.join('\n'))
console.log(`\n${skipped.length} ${skipped.length === 1 ? 'Prüfung' : 'Prüfungen'} übersprungen${skipped.length ? ': ' + skipped.join(', ') : ''}`)
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(failed ? `${failed} FEHLGESCHLAGEN` : 'ALLE GRÜN')
await browser.close()
await server.close()
process.exit(failed ? 1 : 0)
