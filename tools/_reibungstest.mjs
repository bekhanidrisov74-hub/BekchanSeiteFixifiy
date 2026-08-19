/* Loop L3 „Formular-Reibung" (ÄA-2): weniger Schritte bis zur abgesendeten Anfrage,
   OHNE neue Pflichtfelder und ohne den Weg ohne JavaScript zu brechen.

   Gemessen wird der tatsächliche Aufwand, nicht das Gefühl:
     1. Pflichtfeldzahl bleibt 4 (keine heimliche Erweiterung)
     2. Klick auf eine Rasterzelle trägt die Leistung ins Formular
     3. Aus dem Rasterklick heraus genügen 3 Eingaben statt 4
     4. Der direkte Weg (ohne Rasterklick) funktioniert unverändert mit 4
     5. Die Telefon-Banderole steht NACH dem Absenden-Knopf — kein Ausgang vor dem Eingang
     6. Die Vertrauenssignale stehen unmittelbar beim Knopf, nicht abgehängt darunter
     7. Ohne JavaScript führt die Rasterzelle weiterhin auf #anfrage

   Aufruf: node tools/_reibungstest.mjs */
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
/* Ein Skriptfehler in einem Block ist ein FAIL dieses Blocks — die übrigen Blöcke
   laufen trotzdem, statt dass der Prozess mit Stacktrace stirbt. */
const block = async (name, fn) => {
  try { await fn() } catch (e) { results.push(`FAIL ${name} — Skriptfehler: ${String(e.message || e).split('\n')[0]}`) }
}

const neu = async (js = true) => {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
    javaScriptEnabled: js,
  })
  const page = await ctx.newPage()
  page.setDefaultTimeout(5000) /* nicht 30s je Aktion hängen, wenn ein Ziel fehlt */
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  return { page, ctx }
}
const hat = (page, sel) => page.locator(sel).count().then((n) => n > 0)

/* ---- 1. Pflichtfelder ---- */
await block('Pflichtfelder', async () => {
  const { page, ctx } = await neu()
  if (!(await hat(page, 'form'))) skip('Pflichtfelder unverändert 4', 'kein <form> im Build')
  else {
    const pflicht = await page.$$eval('form [required]', (els) => els.map((e) => e.id))
    check('Pflichtfelder unverändert 4', pflicht.length === 4, pflicht.join(', '))
  }
  await ctx.close()
})

/* Wie viele Pflichtfelder sind NOCH leer? Das ist die Arbeit, die der Besucher noch
   vor sich hat — im Gegensatz zu einem selbst hochgezählten Zähler, der immer das
   meldet, was das Skript vorher hineingeschrieben hat. */
const offeneFelder = (page) => page.$$eval('form [required]', (els) => els.filter((e) => !e.value).length)

/* ---- 2./3. Rasterklick trägt die Leistung mit ---- */
await block('Rasterklick', async () => {
  const { page, ctx } = await neu()
  if (!(await hat(page, 'form')) || !(await hat(page, '#leistungen'))) {
    skip('Rasterklick belegt vor + spart eine Eingabe + Rest führt zum Erfolg', 'form oder #leistungen fehlt')
    await ctx.close()
    return
  }
  const vorher = await offeneFelder(page)
  await page.click('#leistungen a[href*="#anfrage"]:has-text("Rohrreinigung")')
  await page.waitForTimeout(400)
  const wert = await page.inputValue('#leistung')
  check('Rasterklick belegt die Leistung vor', wert === 'rohrreinigung', `#leistung = "${wert}"`)

  const hinweis = await page.textContent('#anfrage [aria-live="polite"]')
  check(
    'Richtwert-Hinweis erscheint zur vorbelegten Leistung',
    (hinweis || '').includes('85–150 €'),
    (hinweis || '').slice(0, 60),
  )

  const nachher = await offeneFelder(page)
  check(
    'Rasterklick spart genau eine Eingabe',
    vorher === 4 && nachher === 3,
    `offene Pflichtfelder ${vorher} → ${nachher}`,
  )

  /* Und der Rest führt wirklich zum Erfolgszustand — Fehlschlag als FAIL-Zeile,
     nicht als Stacktrace, sonst brechen die folgenden Blöcke ersatzlos weg. */
  await page.fill('#plz', '1010')
  await page.fill('#kontakt', 'test@beispiel.at')
  await page.selectOption('#zeit', 'Heute')
  await page.click('form button[type="submit"]')
  const erfolg = await page
    .waitForSelector('[data-success]', { timeout: 5000 })
    .then(() => true)
    .catch(() => false)
  check('Rest der Angaben führt zum Erfolgszustand', erfolg)
  check('nach dem Absenden kein Pflichtfeld mehr offen', erfolg && (await page.$$('form [required]')).length === 0)
  await ctx.close()
})

/* ---- 4. Direkter Weg unverändert ---- */
await block('Direkter Weg', async () => {
  const { page, ctx } = await neu()
  if (!(await hat(page, 'form'))) {
    skip('direkter Weg (4 Eingaben → Erfolgszustand)', 'kein <form> im Build')
    await ctx.close()
    return
  }
  check('ohne Rasterklick sind alle 4 Pflichtfelder offen', (await offeneFelder(page)) === 4)
  await page.selectOption('#leistung', 'installateur')
  await page.fill('#plz', '1010')
  await page.fill('#kontakt', 'test@beispiel.at')
  await page.selectOption('#zeit', 'Heute')
  check('nach vier Eingaben kein Pflichtfeld mehr offen', (await offeneFelder(page)) === 0)
  await page.click('form button[type="submit"]')
  const erfolg = await page
    .waitForSelector('[data-success]', { timeout: 5000 })
    .then(() => true)
    .catch(() => false)
  check('direkter Weg führt zum Erfolgszustand', erfolg)
  await ctx.close()
})

/* ---- 5./6. Reihenfolge am Absenden-Moment ---- */
await block('Reihenfolge am Absenden-Moment', async () => {
  const { page, ctx } = await neu()
  if (!(await hat(page, 'form'))) {
    skip('Banderole nach dem Knopf + Vertrauenssignale davor', 'kein <form> im Build')
    await ctx.close()
    return
  }
  const ordnung = await page.evaluate(() => {
    const form = document.querySelector('form')
    const knopf = form.querySelector('button[type="submit"]')
    const banderole = [...form.querySelectorAll('p')].find((p) =>
      p.textContent.includes('Lieber direkt sprechen'),
    )
    const signale = [...form.querySelectorAll('*')].find(
      (el) => el.dataset && el.dataset.vertrauen !== undefined,
    )
    /* folgt(a, b) = „b steht im Dokument nach a". */
    const folgt = (a, b) =>
      a && b ? !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) : null
    return {
      banderole: banderole ? (folgt(knopf, banderole) ? 'danach' : 'davor') : 'fehlt',
      signale: signale ? (folgt(signale, knopf) ? 'davor' : 'danach') : 'fehlt',
      /* Abstand der Signale zum Knopf: „am Absenden-Moment" heißt in Sichtweite */
      abstand:
        signale && knopf
          ? Math.round(
              Math.abs(
                knopf.getBoundingClientRect().top - signale.getBoundingClientRect().bottom,
              ),
            )
          : -1,
      groesse: signale ? Math.round(parseFloat(getComputedStyle(signale).fontSize)) : 0,
    }
  })
  check('Telefon-Banderole steht nach dem Absenden-Knopf', ordnung.banderole === 'danach', ordnung.banderole)
  check('Vertrauenssignale stehen vor dem Knopf', ordnung.signale === 'davor', ordnung.signale)
  check('Vertrauenssignale in Sichtweite (<40px)', ordnung.abstand >= 0 && ordnung.abstand < 40, `${ordnung.abstand}px`)
  check('Vertrauenssignale lesbar (≥13px)', ordnung.groesse >= 13, `${ordnung.groesse}px`)
  await ctx.close()
})

/* ---- 7. Ohne JavaScript ---- */
await block('Ohne JavaScript', async () => {
  const { page, ctx } = await neu(false)
  if (!(await hat(page, '#leistungen a'))) {
    skip('Rasterzelle ohne JS weiterhin auf #anfrage', '#leistungen fehlt')
    await ctx.close()
    return
  }
  const ziel = await page.getAttribute('#leistungen a', 'href')
  check('Rasterzelle ohne JS weiterhin auf #anfrage', (ziel || '').includes('#anfrage'), ziel || 'kein href')
  await ctx.close()
})

console.log(results.join('\n'))
console.log(`\n${skipped.length} ${skipped.length === 1 ? 'Prüfung' : 'Prüfungen'} übersprungen${skipped.length ? ': ' + skipped.join(', ') : ''}`)
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(failed ? `${failed} FEHLGESCHLAGEN` : 'ALLE GRÜN')
await browser.close()
await server.close()
process.exit(failed ? 1 : 0)
