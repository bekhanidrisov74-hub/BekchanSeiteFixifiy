/* Prüft die drei Routen: Auslieferung, Prerender ohne JS, Hydration, noindex, Verlinkung */
import { chromium } from 'playwright'
import { preview } from 'vite'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4173, strictPort: true } })
const browser = await chromium.launch()
const results = []
const check = (n, ok, extra = '') => results.push(`${ok ? 'OK  ' : 'FAIL'} ${n}${extra ? ' — ' + extra : ''}`)
/* Übersprungen wird NUR, wenn das Ziel nachweislich fehlt (nicht im DOM) — nie, weil
   eine Prüfung fehlschlägt. Bei der Abnahme muss der Zähler 0 sein. */
const skipped = []
const skip = (name, why) => { skipped.push(name); results.push(`SKIP ${name} — ${why}`) }

/* --- 1) Statische Dateien + Meta --- */
for (const [route, file, noindex] of [
  ['/', 'dist/index.html', false],
  ['/impressum', 'dist/impressum/index.html', true],
  ['/datenschutz', 'dist/datenschutz/index.html', true],
]) {
  const html = fs.readFileSync(`${root}/${file}`, 'utf8')
  check(`${route}: Datei erzeugt`, html.length > 10000, `${(html.length / 1024).toFixed(1)} kB`)
  const hasNoindex = /<meta name="robots" content="noindex"/.test(html)
  check(`${route}: noindex ${noindex ? 'gesetzt' : 'NICHT gesetzt'}`, hasNoindex === noindex)
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  check(`${route}: eigener Title`, !!title, title)
}

/* --- 2) Routen werden ausgeliefert und hydratisieren sauber --- */
for (const [route, marker] of [
  ['/', 'Ein Ansprechpartner.'],
  ['/impressum', 'Impressum'],
  ['/datenschutz', 'Datenschutzerklärung'],
]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  const problems = []
  page.on('console', (m) => {
    if (/hydrat|did not match|mismatch|Warning:/i.test(m.text())) problems.push(m.text().slice(0, 160))
  })
  page.on('pageerror', (e) => problems.push('pageerror: ' + e.message.slice(0, 160)))
  const res = await page.goto('http://localhost:4173' + route, { waitUntil: 'networkidle' })
  await page.waitForTimeout(900)
  check(`${route}: HTTP ${res.status()}`, res.status() === 200)
  check(`${route}: keine Hydration-Warnung`, problems.length === 0, problems.join(' | '))
  const h1 = (await page.locator('h1').count()) ? await page.locator('h1').first().textContent() : null
  check(`${route}: enthält „${marker}"`, (await page.locator('body').textContent()).includes(marker), `h1: ${h1}`)
  check(`${route}: genau ein h1`, (await page.locator('h1').count()) === 1)
  check(`${route}: main-Landmark`, (await page.locator('main#hauptinhalt').count()) === 1)
  await page.close()
}

/* --- 3) Rechtsseiten ohne JS vollständig lesbar --- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })
  const page = await ctx.newPage()

  await page.goto('http://localhost:4173/impressum', { waitUntil: 'load' })
  const imp = (await page.locator('body').innerText()).toLowerCase()
  for (const p of [
    'platzhalter — inhalte folgen',
    'impressum',
    '[firmenwortlaut]',
    '[rechtsform]',
    '[adresse]',
    '[gisa/fn]',
    '0660 8356548',
    '[email-platzhalter]',
    '[aufsichtsbehörde/kammer]',
    'zurück zur startseite',
  ])
    check(`Impressum ohne JS: „${p}"`, imp.includes(p))

  await page.goto('http://localhost:4173/datenschutz', { waitUntil: 'load' })
  const ds = (await page.locator('body').innerText()).toLowerCase()
  for (const p of [
    'platzhalter — inhalte folgen',
    'verantwortlicher',
    'hosting',
    'kontaktformular',
    'speicherdauer',
    'ihre rechte als betroffene person',
    '[endpunkt-abhängig]',
  ])
    check(`Datenschutz ohne JS: „${p}"`, ds.includes(p))
  await ctx.close()
}

/* --- 4) Verlinkung von der Startseite --- */
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  const hrefs = await page.evaluate(() => ({
    footerDa: !!document.querySelector('footer'),
    formDa: !!document.querySelector('form'),
    impressum: document.querySelector('footer a[href="/impressum"]')?.getAttribute('href'),
    datenschutz: document.querySelector('footer a[href="/datenschutz"]')?.getAttribute('href'),
    formular: document.querySelector('form a[href="/datenschutz"]')?.getAttribute('href'),
    offeneRauten: [...document.querySelectorAll('a[href="#"]')].length,
  }))
  if (!hrefs.footerDa) {
    skip('Footer verlinkt /impressum + /datenschutz', 'kein <footer> im Build')
  } else {
    check('Footer verlinkt /impressum', hrefs.impressum === '/impressum')
    check('Footer verlinkt /datenschutz', hrefs.datenschutz === '/datenschutz')
  }
  if (!hrefs.formDa) skip('Formular verlinkt /datenschutz', 'kein <form> im Build')
  else check('Formular verlinkt /datenschutz', hrefs.formular === '/datenschutz')
  check('keine toten href="#"-Links mehr', hrefs.offeneRauten === 0, String(hrefs.offeneRauten))

  if (hrefs.impressum) {
    await page.click('footer a[href="/impressum"]')
    await page.waitForLoadState('networkidle')
    check('Klick führt auf /impressum', new URL(page.url()).pathname === '/impressum', page.url())
  } else {
    skip('Klick führt auf /impressum', 'Footer-Link fehlt')
    await page.goto('http://localhost:4173/impressum', { waitUntil: 'networkidle' })
  }

  /* Zurück-Link und Header-Anker führen auf die Startseite */
  const back = await page.evaluate(() => ({
    zurueck: document.querySelector('main a[href="/"]')?.getAttribute('href') ?? null,
    headerNavDa: !!document.querySelector('header nav a'),
    navAnker: document.querySelector('header nav a')?.getAttribute('href'),
    kein_dock: document.querySelector('nav[aria-label="Schnellzugriff"]') === null,
  }))
  check('Zurück-Link vorhanden', back.zurueck === '/')
  if (!back.headerNavDa) skip('Header-Anker zeigt auf Startseite', 'header nav fehlt')
  else check('Header-Anker zeigt auf Startseite', back.navAnker === '/#leistungen', back.navAnker)
  check('kein Dock auf Rechtsseiten', back.kein_dock)
  await page.close()
}

console.log(results.join('\n'))
console.log(`\n${skipped.length} ${skipped.length === 1 ? 'Prüfung' : 'Prüfungen'} übersprungen${skipped.length ? ': ' + skipped.join(', ') : ''}`)
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(failed ? `${failed} FEHLGESCHLAGEN` : 'ALLE GRÜN')
await browser.close()
await server.close()
process.exit(failed ? 1 : 0)
