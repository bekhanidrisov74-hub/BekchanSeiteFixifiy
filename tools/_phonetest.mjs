/* PhoneInput im Kontaktfeld: Umschaltung, Vorwahlen, führende 0, Formatierung,
   Ziffernfilter, ✓-Hinweis, Fehlerkopplung, Absenden, keine Emoji */
import { chromium } from 'playwright'
import { preview } from 'vite'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
const server = await preview({ root, preview: { port: 4173, strictPort: true } })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.setDefaultTimeout(5000) /* nicht 30s je Aktion hängen, wenn ein Ziel fehlt */
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)

const results = []
const check = (n, ok, extra = '') => results.push(`${ok ? 'OK  ' : 'FAIL'} ${n}${extra ? ' — ' + extra : ''}`)
/* Übersprungen wird NUR, wenn das Ziel nachweislich fehlt (nicht im DOM) — nie, weil
   eine Prüfung fehlschlägt. Bei der Abnahme muss der Zähler 0 sein. */
const skipped = []
const skip = (name, why) => { skipped.push(name); results.push(`SKIP ${name} — ${why}`) }

const email = page.locator('form button[aria-pressed]').first()
const telefon = page.locator('form button[aria-pressed]').nth(1)
const feld = page.locator('#kontakt')

if ((await page.locator('form').count()) === 0) {
  skip('PhoneInput: alle Prüfungen mit JS', 'kein <form> im Build')
} else if ((await page.locator('form button[aria-pressed]').count()) < 2) {
  skip('PhoneInput: alle Prüfungen mit JS', 'E-Mail/Telefon-Umschalter (form button[aria-pressed]) fehlt')
} else {
  /* Ein Skriptfehler mitten im Durchlauf ist ein FAIL — der Prozess läuft weiter,
     statt mit Stacktrace zu sterben. */
  try {
    /* --- Ausgangszustand: E-Mail --- */
    check('E-Mail ist Standard', (await email.getAttribute('aria-pressed')) === 'true')
    check('Telefon nicht aktiv', (await telefon.getAttribute('aria-pressed')) === 'false')
    check('Umschalter ≥44px', await email.evaluate((el) => el.getBoundingClientRect().height >= 44))
    check('Feld heißt weiterhin „E-Mail oder Telefon"', (await page.locator('form label[for=kontakt]').textContent()).includes('E-Mail oder Telefon'))
    check('Hilfetext unverändert', (await page.locator('#kontakt-hilfe').textContent()).includes('Eines von beidem genügt'))
    check('kein Ländervorwahl-Select im E-Mail-Modus', (await page.locator('form select[aria-label="Ländervorwahl"]').count()) === 0)

    /* --- Umschalten auf Telefon --- */
    await telefon.click()
    await page.waitForTimeout(200)
    check('Telefon aktiv', (await telefon.getAttribute('aria-pressed')) === 'true')
    const vorwahl = page.locator('form select[aria-label="Ländervorwahl"]')
    check('Ländervorwahl erscheint', (await vorwahl.count()) === 1)
    check('Standard ist Österreich', (await vorwahl.inputValue()) === 'AT')
    const optionen = await vorwahl.locator('option').allTextContents()
    check('9 Länder (AT + Nachbarn)', optionen.length === 9, optionen.length + ' Einträge')
    check('Österreich steht zuerst', optionen[0].includes('+43') && optionen[0].includes('Österreich'), optionen[0])
    check('keine Flaggen-Emoji in der Liste', !/[\u{1F1E6}-\u{1F1FF}]/u.test(optionen.join('')))
    check('Feld id bleibt kontakt (Fehlerfokus)', (await feld.count()) === 1)
    check('inputmode=tel (Ziffern-Tastatur)', (await feld.getAttribute('inputmode')) === 'tel')
    check('Feld 16px Schrift', await feld.evaluate((el) => parseFloat(getComputedStyle(el).fontSize) >= 16))

    /* --- Eingabe: führende 0, Ziffernfilter, Gruppierung --- */
    await feld.fill('0664 123 4567')
    await page.waitForTimeout(150)
    check('führende 0 entfernt + gruppiert', (await feld.inputValue()) === '664 123 4567', await feld.inputValue())
    await feld.fill('abc664xy1234')
    await page.waitForTimeout(150)
    check('Buchstaben gefiltert', (await feld.inputValue()) === '664 123 4', await feld.inputValue())

    /* --- ✓ erscheint bei plausibler Länge --- */
    await feld.fill('6641234567')
    await page.waitForTimeout(200)
    const haken = await page.evaluate(() => {
      const el = document.querySelector('#kontakt')?.parentElement?.querySelector('span[aria-hidden]')
      return el ? { text: el.textContent.trim(), farbe: getComputedStyle(el).color } : null
    })
    check('✓ bei vollständiger Nummer', haken?.text === '✓', JSON.stringify(haken))
    await feld.fill('66')
    await page.waitForTimeout(200)
    check('kein ✓ bei zu kurzer Nummer', await page.evaluate(() => !document.querySelector('#kontakt')?.parentElement?.querySelector('span[aria-hidden]')))

    /* --- Vorwahl wechseln --- */
    await feld.fill('15112345678')
    await vorwahl.selectOption('DE')
    await page.waitForTimeout(200)
    check('Vorwahl gewechselt', (await vorwahl.inputValue()) === 'DE')
    check('Nummer bleibt erhalten', (await feld.inputValue()).replace(/\s/g, '') === '15112345678')

    /* --- Wechsel zurück: Telefonwert wird verworfen, E-Mail-Feld ist leer --- */
    await email.click()
    await page.waitForTimeout(200)
    check('zurück auf E-Mail', (await email.getAttribute('aria-pressed')) === 'true')
    check('Telefonwert verworfen', (await feld.inputValue()) === '', `"${await feld.inputValue()}"`)
    await feld.fill('kunde@beispiel.at')
    await telefon.click()
    await page.waitForTimeout(200)
    check('E-Mail-Wert beim Wechsel verworfen', (await feld.inputValue()) === '')

    /* --- Pflichtfeld-Fehler koppelt weiterhin --- */
    await page.locator('form button[type=submit]').click()
    await page.waitForTimeout(250)
    const fehler = await page.locator('#err-kontakt').textContent()
    check('Fehlertext wortwörtlich', fehler.includes('Bitte geben Sie eine E-Mail-Adresse oder eine Telefonnummer an.'))
    check('aria-invalid am Telefonfeld', (await feld.getAttribute('aria-invalid')) === 'true')
    check('Fokus im ersten Fehlerfeld', (await page.evaluate(() => document.activeElement?.id)) === 'leistung')

    /* --- Absenden mit Telefonnummer --- */
    await page.selectOption('#leistung', 'installateur')
    await page.fill('#plz', '1010')
    await page.selectOption('#zeit', 'Heute')
    await feld.fill('6641234567')
    await page.waitForTimeout(200)
    if ((await page.locator('[data-progress-bar]').count()) === 0) {
      skip('Fortschritt zählt Telefonnummer', '[data-progress-bar] fehlt')
    } else {
      const fortschritt = await page.evaluate(() => document.querySelector('[data-progress-bar]').style.width)
      check('Fortschritt zählt Telefonnummer', fortschritt === '100%', fortschritt)
    }
    await page.locator('form button[type=submit]').click()
    await page.waitForSelector('[role=status]', { timeout: 4000 })
    check('Absenden funktioniert', (await page.locator('[role=status]').textContent()).includes('Danke! Ihre Anfrage ist eingegangen.'))
  } catch (e) {
    results.push(`FAIL PhoneInput-Durchlauf abgebrochen — Skriptfehler: ${String(e.message || e).split('\n')[0]}`)
  }
}
await page.close()

/* --- Ohne JS: Feld bleibt nutzbar wie bisher --- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })
  const p = await ctx.newPage()
  await p.goto('http://localhost:4173/', { waitUntil: 'load' })
  if ((await p.locator('#kontakt').count()) === 0) {
    skip('ohne JS: Kontaktfeld vorhanden + freie Texteingabe', '#kontakt fehlt')
  } else {
    const typ = await p.locator('#kontakt').getAttribute('type')
    check('ohne JS: Kontaktfeld vorhanden', (await p.locator('#kontakt').count()) === 1, `type=${typ}`)
    check('ohne JS: freie Texteingabe (E-Mail-Modus)', typ === 'text')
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
