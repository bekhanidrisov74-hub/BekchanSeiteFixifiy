import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

/* prüft den Production-Build (prerendert + hydratisiert), nicht den Dev-Server */
const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 5199, strictPort: true } })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.setDefaultTimeout(5000) /* nicht 30s je Aktion hängen, wenn ein Ziel fehlt */
await page.goto('http://localhost:5199/', { waitUntil: 'networkidle' })

const results = []
const check = (name, ok, extra = '') => results.push(`${ok ? 'OK  ' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`)
/* Übersprungen wird NUR, wenn das Ziel nachweislich fehlt (nicht im DOM) — nie, weil
   eine Prüfung fehlschlägt. Bei der Abnahme muss der Zähler 0 sein. */
const skipped = []
const skip = (name, why) => { skipped.push(name); results.push(`SKIP ${name} — ${why}`) }
/* Ein Skriptfehler in einem Block ist ein FAIL dieses Blocks — die übrigen Blöcke
   laufen trotzdem, statt dass der Prozess mit Stacktrace stirbt. */
const block = async (name, fn) => {
  try { await fn() } catch (e) { results.push(`FAIL ${name} — Skriptfehler: ${String(e.message || e).split('\n')[0]}`) }
}

if ((await page.locator('form').count()) === 0) {
  skip('Anfrageformular: Prüfblöcke 1–7 (Submit-Fehler, Richtwert-Hinweis, PLZ-Filter, Fortschritt, Absenden, Reset, Honeypot)', 'kein <form> im Build')
} else {
  // 1) Leer absenden → 4 Fehler, Fokus auf #leistung
  await block('Leerer Submit', async () => {
    await page.click('button[type=submit]')
    await page.waitForTimeout(100)
    const errs = await page.locator('[role=alert]').allTextContents()
    check('4 Fehler bei leerem Submit', errs.length === 4, errs.length + ' Fehler')
    check('Fehlertext Leistung', errs.some((t) => t.includes('Bitte wählen Sie eine Leistung aus.')))
    check('Fehlertext PLZ', errs.some((t) => t.includes('Bitte geben Sie eine vierstellige Postleitzahl ein, z. B. 1010.')))
    check('Fehlertext Kontakt', errs.some((t) => t.includes('Bitte geben Sie eine E-Mail-Adresse oder eine Telefonnummer an.')))
    check('Fehlertext Zeit', errs.some((t) => t.includes('Bitte wählen Sie aus, wann Sie Hilfe benötigen.')))
    check('Fokus im ersten Fehlerfeld', (await page.evaluate(() => document.activeElement?.id)) === 'leistung')
    check('aria-invalid am Select', (await page.getAttribute('#leistung', 'aria-invalid')) === 'true')
  })

  // 2) Leistung wählen → Fehler weg (live), Hinweis erscheint (diagnose)
  await block('Richtwert-Hinweis', async () => {
    await page.selectOption('#leistung', 'installateur')
    await page.waitForTimeout(100)
    const hint1 = await page.locator('form [aria-live=polite]').textContent()
    check('Hinweis Installateur (diagnose)', hint1.includes('Fixify-Richtwert: 75–130 € pro Stunde. Anfahrt Wien: 39,90 €.') && hint1.includes('kostenpflichtige Diagnose'))
    check('Leistungs-Fehler weg', (await page.locator('#err-leistung').count()) === 0)

    // 2b) Flächen-Hinweis bei Maler
    await page.selectOption('#leistung', 'maler')
    await page.waitForTimeout(100)
    const hint2 = await page.locator('form [aria-live=polite]').textContent()
    check('Hinweis Maler (flaeche)', hint2.includes('55–90 €') && hint2.includes('nach m² oder lfm'))
  })

  // 3) PLZ filtert Nicht-Ziffern
  await block('PLZ-Filter', async () => {
    await page.fill('#plz', '1a0b')
    check('PLZ-Filter (nur Ziffern)', (await page.inputValue('#plz')) === '10')
    await page.fill('#plz', '1010')
    await page.waitForTimeout(50)
    check('PLZ-Fehler weg bei 4 Ziffern', (await page.locator('#err-plz').count()) === 0)
  })

  // 4) Fortschritt
  await block('Fortschritt', async () => {
    await page.fill('#kontakt', 'test@beispiel.at')
    await page.selectOption('#zeit', 'Heute')
    await page.waitForTimeout(100)
    if ((await page.locator('[data-progress-bar]').count()) === 0) {
      skip('Fortschritt 100% + Fortschrittslabel', '[data-progress-bar] fehlt')
    } else {
      const w = await page.evaluate(() => document.querySelector('[data-progress-bar]').style.width)
      check('Fortschritt 100%', w === '100%', w)
      const label = await page.locator('form p:has-text("Angaben ausgefüllt")').textContent()
      check('Fortschrittslabel', label.trim() === '4 von 4 Angaben ausgefüllt', label.trim())
    }
  })

  // 5) Absenden → busy → Erfolg
  await block('Absenden', async () => {
    await page.click('button[type=submit]')
    await page.waitForTimeout(200)
    check('aria-busy beim Senden', (await page.getAttribute('button[type=submit]', 'aria-busy')) === 'true')
    check('disabled beim Senden', await page.isDisabled('button[type=submit]'))
    await page.waitForSelector('[role=status]', { timeout: 3000 })
    const success = await page.locator('[role=status]').textContent()
    check('Erfolgszustand ersetzt Formular', success.includes('Danke! Ihre Anfrage ist eingegangen.') && (await page.locator('form').count()) === 0)
  })

  // 6) Reset → Formular zurück, Fokus auf #leistung
  await block('Reset', async () => {
    await page.click('text=Weitere Anfrage senden')
    await page.waitForTimeout(150)
    check('Reset zeigt Formular', (await page.locator('form').count()) === 1)
    check('Reset-Fokus auf Leistung', (await page.evaluate(() => document.activeElement?.id)) === 'leistung')
    check('Reset leert Felder', (await page.inputValue('#plz')) === '')
  })

  // 7) Honeypot → stiller Erfolg ohne Busy-Phase
  await block('Honeypot', async () => {
    await page.selectOption('#leistung', 'installateur')
    await page.fill('#plz', '1010')
    await page.fill('#kontakt', 'x@y.at')
    await page.selectOption('#zeit', 'Heute')
    await page.evaluate(() => { document.getElementById('fx-firma').value = 'Spam GmbH' })
    await page.click('button[type=submit]')
    await page.waitForTimeout(150)
    check('Honeypot: sofortiger stiller Erfolg', (await page.locator('[role=status]').count()) === 1)
  })
}

console.log(results.join('\n'))
console.log(`\n${skipped.length} ${skipped.length === 1 ? 'Prüfung' : 'Prüfungen'} übersprungen${skipped.length ? ': ' + skipped.join(', ') : ''}`)
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(failed ? `${failed} FEHLGESCHLAGEN` : 'ALLE GRÜN')
await browser.close()
await server.close()
process.exit(failed ? 1 : 0)
