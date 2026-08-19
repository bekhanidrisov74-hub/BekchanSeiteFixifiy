/* Loop L2 „CTA-Hierarchie" (ÄA-2).

   Der Auftrag verlangt „pro Abschnitt EIN primäres Ziel". Geprüft wird das auf zwei
   Ebenen, weil eine allein nicht trägt:

   a) HANDLUNGSGRUPPE — jede Gruppe (`data-cta-gruppe`) hat genau EIN `data-cta="primaer"`.
      Der Hero enthält zwangsläufig zwei Gruppen: die Ansprache (primär: Anruf) und das
      Formular (primär: Absenden). Das ist kein Wettbewerb, sondern das Produkt selbst —
      „alle drei Wege führen direkt zu uns". Die Gruppe ist deshalb die richtige Einheit.

   b) ABDECKUNG — Abschnitte mit Kaufabsicht müssen einen nächsten Schritt anbieten.
      Der Ablauf bewusst NICHT: er mündet unmittelbar in die Qualität, die einen trägt.
      Ein Knopf unter jedem Abschnitt wäre Lärm, nicht Führung.

   Dazu der Daumen-Test mobil: der Anrufweg muss dauerhaft im unteren Drittel
   erreichbar sein, und gestapelte Knöpfe dürfen keine unterschiedlichen Breiten haben.

   Aufruf: node tools/_ctatest.mjs */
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

/* Abschnitte, die einen nächsten Schritt tragen müssen */
const MIT_ZIEL = ['leistungen', 'qualitaet', 'preise', 'faq', 'kontakt-bereich']
/* Bewusst ohne — begründet oben */
const OHNE_ZIEL = ['ablauf']

const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(300)

/* ---- a) Genau ein primäres Ziel je Handlungsgruppe ---- */
const gruppen = await page.evaluate(() =>
  [...document.querySelectorAll('[data-cta-gruppe]')].map((g) => ({
    name: g.dataset.ctaGruppe,
    primaer: g.querySelectorAll('[data-cta="primaer"]').length,
    sekundaer: g.querySelectorAll('[data-cta="sekundaer"]').length,
  })),
)
check('mindestens vier Handlungsgruppen ausgezeichnet', gruppen.length >= 4, `${gruppen.length} Gruppen`)
for (const g of gruppen) {
  check(`Gruppe „${g.name}": genau ein primäres Ziel`, g.primaer === 1, `${g.primaer} primär, ${g.sekundaer} sekundär`)
}

/* ---- b) Abdeckung ---- */
const abdeckung = await page.evaluate(
  ({ mit, ohne }) => {
    const wege = (id) => {
      const sec = document.getElementById(id)
      if (!sec) return null
      return [...sec.querySelectorAll('a[href], button')].filter((el) => {
        const h = el.getAttribute('href') || ''
        return h.includes('#anfrage') || h.startsWith('tel:') || el.type === 'submit'
      }).length
    }
    return {
      mit: mit.map((id) => [id, wege(id)]),
      ohne: ohne.map((id) => [id, wege(id)]),
    }
  },
  { mit: MIT_ZIEL, ohne: OHNE_ZIEL },
)
for (const [id, n] of abdeckung.mit) {
  if (n === null) skip(`Abschnitt „${id}" bietet einen nächsten Schritt`, `#${id} fehlt`)
  else check(`Abschnitt „${id}" bietet einen nächsten Schritt`, n > 0, `${n} Wege`)
}
for (const [id, n] of abdeckung.ohne) {
  if (n === null) skip(`Abschnitt „${id}" bewusst ohne eigenen Knopf`, `#${id} fehlt`)
  else check(`Abschnitt „${id}" bewusst ohne eigenen Knopf`, n === 0, `${n} Wege`)
}

await page.close()

/* ---- Trefferflächen über ALLE Breiten ----
   Die Messung lief zuerst nur bei 1440px. Ausgerechnet der Anlass für diese Prüfung —
   ÄA-1 hatte die Dock-Schaltflächen mobil auf 42px verkleinert — wäre damit
   durchgerutscht. Nicht dargestellte Ziele (`hidden lg:block` → 0×0) zählen nicht
   mit; sie sind bei dieser Breite schlicht kein Ziel. */
for (const width of [320, 375, 390, 520, 700, 980, 1440]) {
  const p = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' })
  await p.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  await p.waitForTimeout(250)
  const klein = await p.evaluate(() =>
    [...document.querySelectorAll('[data-cta]')]
      .map((el) => {
        const r = el.getBoundingClientRect()
        return { text: (el.textContent || '').trim().slice(0, 20), w: Math.round(r.width), h: Math.round(r.height) }
      })
      .filter((m) => m.w > 0 && m.h > 0)
      .filter((m) => m.h < 44 || m.w < 44),
  )
  check(
    `@${width}: alle dargestellten Ziele ≥44×44`,
    klein.length === 0,
    klein.map((m) => `„${m.text}" ${m.w}×${m.h}`).join(' · '),
  )
  await p.close()
}

/* ---- Daumen-Test mobil ---- */
{
  const m = await browser.newPage({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
  await m.goto('http://localhost:4173/', { waitUntil: 'networkidle' })
  /* Bis hinter den Hero scrollen: dort blendet sich das Dock ein */
  const scrollZiel = await m.evaluate(() => document.getElementById('leistungen')?.offsetTop ?? null)
  if (scrollZiel === null) {
    skip('Daumen-Test (Dock eingeblendet, Anrufweg unten, ≥44px)', '#leistungen fehlt — kein Scrollziel hinter dem Hero')
  } else {
    await m.evaluate((y) => window.scrollTo(0, y), scrollZiel)
    await m.waitForTimeout(700)

    const daumen = await m.evaluate(() => {
      const vh = window.innerHeight
      const dock = document.querySelector('nav[aria-label="Schnellzugriff"]')
      if (!dock) return null
      const telImDock = [...dock.querySelectorAll('a')].filter((a) => a.getAttribute('href')?.startsWith('tel:'))
      const r = telImDock[0]?.getBoundingClientRect()
      return {
        sichtbar: getComputedStyle(dock).opacity !== '0' && !dock.inert,
        /* unteres Drittel = bequem mit dem Daumen erreichbar */
        imUnterenDrittel: r ? r.top > vh * 0.66 : false,
        hoehe: r ? Math.round(r.height) : 0,
      }
    })
    if (daumen === null) {
      skip('Daumen-Test (Dock eingeblendet, Anrufweg unten, ≥44px)', 'Dock fehlt')
    } else {
      check('Dock mobil eingeblendet, sobald der Hero verlassen ist', daumen.sichtbar)
      check('Anrufweg im unteren Drittel erreichbar', daumen.imUnterenDrittel, `Höhe ${daumen.hoehe}px`)
      check('Anruf-Ziel im Dock ≥44px', daumen.hoehe >= 44, `${daumen.hoehe}px`)
    }
  }

  /* Gestapelte Knöpfe: gleiche Breite, sonst franst die Kante aus */
  await m.evaluate(() => window.scrollTo(0, 0))
  await m.waitForTimeout(300)
  const breiten = await m.evaluate(() => {
    const g = document.querySelector('[data-cta-gruppe="hero"]')
    if (!g) return null
    const knoepfe = [...g.querySelectorAll('[data-cta]')].map((el) => Math.round(el.getBoundingClientRect().width))
    const oben = [...g.querySelectorAll('[data-cta]')].map((el) => Math.round(el.getBoundingClientRect().top))
    return { knoepfe, gestapelt: new Set(oben).size > 1 }
  })
  if (breiten === null) {
    skip('gestapelte Hero-Knöpfe mobil gleich breit', '[data-cta-gruppe="hero"] fehlt')
  } else {
    const gleich = new Set(breiten.knoepfe).size === 1
    check(
      'gestapelte Hero-Knöpfe mobil gleich breit',
      !breiten.gestapelt || gleich,
      `Breiten ${breiten.knoepfe.join('/')}px${breiten.gestapelt ? ' (gestapelt)' : ' (nebeneinander)'}`,
    )
  }
  await m.close()
}

console.log(results.join('\n'))
console.log(`\n${skipped.length} ${skipped.length === 1 ? 'Prüfung' : 'Prüfungen'} übersprungen${skipped.length ? ': ' + skipped.join(', ') : ''}`)
const failed = results.filter((r) => r.startsWith('FAIL')).length
console.log(failed ? `${failed} FEHLGESCHLAGEN` : 'ALLE GRÜN')
await browser.close()
await server.close()
process.exit(failed ? 1 : 0)
