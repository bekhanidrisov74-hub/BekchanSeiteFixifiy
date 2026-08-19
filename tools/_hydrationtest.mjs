import { chromium } from 'playwright'
import { preview } from 'vite'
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

/* 1) Hydration ohne Mismatch */
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const problems = []
  page.on('console', (m) => {
    const t = m.text()
    if (/hydrat|did not match|mismatch|Warning:/i.test(t)) problems.push(`${m.type()}: ${t.slice(0, 200)}`)
  })
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message.slice(0, 200)}`))
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  check('keine Hydration-Warnungen/Fehler', problems.length === 0, problems.join(' | '))

  /* Interaktivität nach Hydration: Formular-State lebt */
  if ((await page.locator('#leistung').count()) === 0) {
    skip('Formular reagiert nach Hydration + Fortschritt aktualisiert', '#leistung fehlt (kein Formular im Build)')
  } else {
    await page.selectOption('#leistung', 'maler')
    await page.waitForTimeout(150)
    const hint = await page.locator('form [aria-live=polite]').textContent()
    check('Formular reagiert nach Hydration', hint.includes('55–90 €') && hint.includes('m² oder lfm'))
    if ((await page.locator('[data-progress-bar]').count()) === 0) {
      skip('Fortschritt aktualisiert', '[data-progress-bar] fehlt')
    } else {
      const progress = await page.evaluate(() => document.querySelector('[data-progress-bar]').style.width)
      check('Fortschritt aktualisiert', progress === '25%', progress)
    }
  }
  await page.close()
}

/* 2) Ohne JavaScript vollständig lesbar */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto('http://localhost:4173/', { waitUntil: 'load' })
  /* Beweis, dass React nicht gebootet hat: beim Mounten/Hydratisieren hängt React
     eine __reactContainer$…-Property an den Container. */
  const reacted = await page.evaluate(() =>
    Object.keys(document.getElementById('root')).some((k) => k.startsWith('__reactContainer')),
  )
  check('JS wirklich aus (React nicht gebootet)', reacted === false)
  /* innerText wendet text-transform an (Kapitälchen) → Vergleich ohne Groß-/Kleinschreibung */
  const body = (await page.locator('body').innerText()).toLowerCase()
  for (const probe of [
    'Ein Ansprechpartner.',
    'Für alles im Haus.',
    'Das erledigen wir für Sie',
    'So funktioniert Fixify',
    'Verlässlich. Nachvollziehbar. Ohne Überraschungen.',
    'Richtpreise auf einen Blick',
    'Ihre Fragen, klar beantwortet.',
    'Ihr Problem wartet nicht.',
    'Smart-Home-Techniker',
    'Anfrage — Formblatt',
  ])
    check(`ohne JS lesbar: „${probe}"`, body.includes(probe.toLowerCase()))

  /* Nichts unsichtbar (keine CSS-opacity:0-Startzustände) */
  const invisible = await page.evaluate(() => {
    const els = [...document.querySelectorAll('[data-anim="hero"], [data-reveal]')]
    return els.filter((e) => getComputedStyle(e).opacity !== '1').length
  })
  check('ohne JS: kein Element auf opacity 0', invisible === 0, String(invisible))

  /* FAQ-Antworten ohne JS erreichbar (details/summary nativ) */
  if ((await page.locator('#faq').count()) === 0) {
    skip('ohne JS: FAQ-Fragen vorhanden', '#faq fehlt')
  } else {
    const faqText = await page.locator('#faq').innerText()
    check('ohne JS: FAQ-Fragen vorhanden', faqText.includes('Wie schnell ist jemand bei mir?'))
  }
  await ctx.close()
}

console.log(results.join('\n'))
console.log(`\n${skipped.length} ${skipped.length === 1 ? 'Prüfung' : 'Prüfungen'} übersprungen${skipped.length ? ': ' + skipped.join(', ') : ''}`)
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(failed ? `${failed} FEHLGESCHLAGEN` : 'ALLE GRÜN')
await browser.close()
await server.close()
process.exit(failed ? 1 : 0)
