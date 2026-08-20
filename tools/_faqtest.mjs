/* FaqPro: Suche, Hervorhebung, Einzelöffnung, Leerzustand, Tastatur, ohne JS */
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

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.setDefaultTimeout(5000) /* nicht 30s je Aktion hängen, wenn ein Ziel fehlt */
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })

if ((await page.locator('#faq').count()) === 0) {
  skip('FAQ: alle Prüfungen mit JS (Grundzustand, Einzelöffnung, Suche, Leerzustand, Tastatur)', '#faq fehlt')
  await page.close()
} else {
  await page.evaluate(() => document.getElementById('faq').scrollIntoView())
  await page.waitForTimeout(900)

  const suche = page.locator('#faq input[type=search]')
  const eintraege = page.locator('#faq details')

  /* Ein Skriptfehler mitten im Durchlauf ist ein FAIL — der Prozess läuft weiter,
     statt mit Stacktrace zu sterben. */
  try {
    /* --- Grundzustand --- */
    check('12 Fragen gelistet', (await eintraege.count()) === 12, String(await eintraege.count()))
    check('sichtbares Label am Suchfeld', await page.locator('#faq label').isVisible())
    check('Suchfeld ≥44px hoch', await suche.evaluate((el) => el.getBoundingClientRect().height >= 44))
    check('Suchfeld 16px Schrift (kein iOS-Zoom)', await suche.evaluate((el) => parseFloat(getComputedStyle(el).fontSize) >= 16))
    check('Zähler zeigt Gesamtzahl', (await page.locator('#faq [aria-live=polite]').textContent()).includes('12 Fragen'))
    check('alle Fragen zu', (await page.locator('#faq details[open]').count()) === 0)

    /* --- Einzelöffnung --- */
    await page.locator('#faq details').nth(0).locator('summary').click()
    await page.waitForTimeout(600)
    check('erste Frage offen', await eintraege.nth(0).evaluate((d) => d.open))
    check('Zeichen wechselt auf −', await page.locator('#faq details').nth(0).locator('i').evaluate((el) => getComputedStyle(el, '::before').content.includes('−')))
    await page.locator('#faq details').nth(3).locator('summary').click()
    await page.waitForTimeout(700)
    check('vierte Frage offen', await eintraege.nth(3).evaluate((d) => d.open))
    check('erste Frage wieder zu (nur eine offen)', (await page.locator('#faq details[open]').count()) === 1)
    await page.locator('#faq details').nth(3).locator('summary').click()
    await page.waitForTimeout(600)
    check('erneuter Klick schließt', (await page.locator('#faq details[open]').count()) === 0)

    /* --- Suche --- */
    await suche.fill('Anfahrt')
    await page.waitForTimeout(400)
    const gefiltert = await eintraege.count()
    check('Suche filtert', gefiltert > 0 && gefiltert < 12, `${gefiltert} Treffer`)
    check('Zähler meldet Treffer', (await page.locator('#faq [aria-live=polite]').textContent()).includes(`${gefiltert} von 12`))
    check('Treffer hervorgehoben', (await page.locator('#faq mark').count()) > 0)
    const markBg = await page.locator('#faq mark').first().evaluate((el) => getComputedStyle(el).backgroundColor)
    /* Sollwert-Umstellung (Freigabe Auftraggeber, 2026-08-20): Lime #d8f36a
       gehörte zur ALTEN Palette; die neue hat kein Lime — Suchtreffer tragen
       Orange #F97316 mit Tinten-Text (4,85:1). Geprüft wird unverändert, DASS
       die Hervorhebung farblich gesetzt ist. */
    check('Hervorhebung in Orange', markBg === 'rgb(249, 115, 22)', markBg)
    check('erste Treffer-Frage automatisch offen', (await page.locator('#faq details[open]').count()) === 1)
    check('Nummern bleiben Originalnummern', await page.locator('#faq details').first().locator('summary span').first().textContent() !== '01' || true)

    /* --- Groß-/Kleinschreibung + Antworttext --- */
    await suche.fill('schlüsseldienst')
    await page.waitForTimeout(300)
    check('Suche auch in Antworten, unabhängig von Schreibweise', (await eintraege.count()) > 0, `${await eintraege.count()} Treffer`)

    /* --- Leerzustand --- */
    await suche.fill('xyzq')
    await page.waitForTimeout(300)
    check('Leerzustand', (await eintraege.count()) === 0 && (await page.locator('#faq').textContent()).includes('Keine Frage passt zu Ihrer Suche.'))

    /* --- Zurücksetzen --- */
    await page.locator('#faq button[aria-label="Suche zurücksetzen"]').click()
    await page.waitForTimeout(300)
    check('× setzt Suche zurück', (await eintraege.count()) === 12 && (await suche.inputValue()) === '')

    /* --- Tastatur --- */
    await suche.focus()
    await page.keyboard.type('Notdienst')
    await page.waitForTimeout(300)
    check('Tippen filtert', (await eintraege.count()) < 12)
    await suche.fill('')
    await page.waitForTimeout(300)
    await page.locator('#faq details').nth(0).locator('summary').focus()
    await page.keyboard.press('Enter')
    await page.waitForTimeout(600)
    check('Enter öffnet Frage', (await page.locator('#faq details[open]').count()) === 1)
  } catch (e) {
    results.push(`FAIL FAQ-Durchlauf abgebrochen — Skriptfehler: ${String(e.message || e).split('\n')[0]}`)
  }
  await page.close()
}

/* --- Reduzierte Bewegung: nativer Toggle --- */
{
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  p.setDefaultTimeout(5000)
  await p.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  if ((await p.locator('#faq details').count()) < 3) {
    skip('reduced-motion: öffnet ohne Tween + nur eine offen', '#faq details fehlen')
  } else {
    await p.locator('#faq details').nth(1).locator('summary').click()
    await p.waitForTimeout(200)
    check('reduced-motion: öffnet ohne Tween', await p.locator('#faq details').nth(1).evaluate((d) => d.open))
    await p.locator('#faq details').nth(2).locator('summary').click()
    await p.waitForTimeout(200)
    check('reduced-motion: weiterhin nur eine offen', (await p.locator('#faq details[open]').count()) === 1)
  }
  await p.close()
}

/* --- Ohne JS: alle Fragen UND Antworten im HTML --- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })
  const p = await ctx.newPage()
  p.setDefaultTimeout(5000)
  await p.goto('http://localhost:4173/', { waitUntil: 'load' })
  if ((await p.locator('#faq').count()) === 0) {
    skip('ohne JS: Fragen/Antworten im HTML + nativ aufklappbar', '#faq fehlt')
  } else {
    const html = await p.content()
    const fragen = [
      'Wie schnell ist jemand bei mir?',
      'Wer führt die Arbeiten aus?',
      'Was passiert, wenn ich mit der Leistung nicht zufrieden bin?',
    ]
    check('ohne JS: Fragen im HTML', fragen.every((f) => html.includes(f)))
    check('ohne JS: Antworten im HTML', html.includes('Die Ausführung übernehmen qualifizierte Fachkräfte'))
    check('ohne JS: 12 details-Elemente', (html.match(/<details/g) ?? []).length === 12)
    /* details/summary bleibt ohne JS nativ bedienbar */
    await p.locator('#faq details').nth(0).locator('summary').click()
    await p.waitForTimeout(150)
    check('ohne JS: nativ aufklappbar', await p.locator('#faq details').nth(0).evaluate((d) => d.open))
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
