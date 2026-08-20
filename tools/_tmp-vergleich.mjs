/* Wegwerf-Skript: baut die Vorher/Nachher-Seite der Aufbereitung. */
import { readFileSync, writeFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const wurzel = join(dirname(fileURLToPath(import.meta.url)), '..')
const fs = join(wurzel, 'docs/fortschritt')

const FAELLE = [
  {
    name: 'Siphon-Szene (A7) — ganzes Motiv',
    vorher: 'motive-vorlagen/hf_20260820_080351_79d61764-99f7-447e-ad66-411341984607.svg',
    nachher: 'aufbereitet/siphonszene.svg',
  },
  {
    name: 'Zeichen-Splits aus A3: Tropfen · Uhr · Wolke',
    vorher: 'motive-vorlagen/hf_20260820_080351_33e362d3-7fb9-4b2a-a21e-dc2359d83c8c.svg',
    nachher: ['aufbereitet/tropfen.svg', 'aufbereitet/uhr.svg', 'aufbereitet/wolke.svg'],
  },
  {
    name: 'Dächerlinie (A4) — Tonfläche als Token',
    vorher: 'motive-vorlagen/hf_20260820_080351_5fa7f732-e773-4160-8bc9-35e1a6be99bc.svg',
    nachher: 'aufbereitet/daecherlinie.svg',
    breit: true,
  },
]

const kb = (p) => `${(statSync(join(fs, p)).size / 1024).toFixed(1)} KB`
const inline = (p) => readFileSync(join(fs, p), 'utf8')

let teile = ''
for (const f of FAELLE) {
  const nachher = Array.isArray(f.nachher) ? f.nachher : [f.nachher]
  const nachherHtml = nachher
    .map((p) => `<div class="probe"><div class="hell">${inline(p)}</div><div class="dunkel">${inline(p)}</div><small>${p.split('/')[1]} · ${kb(p)}</small></div>`)
    .join('')
  teile += `<section${f.breit ? ' class="breit"' : ''}>
  <h2>${f.name}</h2>
  <div class="paar">
    <figure><img src="${f.vorher}" alt=""><figcaption>VORHER — Rohlauf ${kb(f.vorher)} (Hintergrundfläche, rohe Hexwerte, C2PA-Metadaten)</figcaption></figure>
    <figure>${nachherHtml}<figcaption>NACHHER — ohne Grund, currentColor + Tokens, SVGO. Gleiche Datei einmal auf Papier, einmal auf dunklem Band (erbt Weiß).</figcaption></figure>
  </div>
</section>`
}

const html = `<!doctype html><html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aufbereitung — vorher/nachher</title>
<style>
  body{margin:0;background:#F6F2EA;color:#0A3338;font:15px/1.4 system-ui,sans-serif;padding:24px}
  h1{font-size:22px;margin:0 0 16px} h2{font-size:16px;margin:28px 0 8px}
  .paar{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}
  @media (max-width:700px){.paar{grid-template-columns:1fr}}
  figure{margin:0;background:#fff;border:1px solid #0A3338;border-radius:12px;padding:10px}
  figure img{width:100%;display:block}
  figcaption{padding-top:8px;font-size:13px}
  .probe{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;align-items:stretch}
  .probe small{grid-column:1/-1;opacity:.7}
  .hell,.dunkel{border-radius:8px;padding:10px;display:grid;place-items:center}
  .hell{background:#F6F2EA;color:#0A3338;--illu-papier:#F6F2EA;--illu-flaeche:rgb(10 51 56 / .1);--color-orange:#F97316}
  .dunkel{background:linear-gradient(135deg,#0A3338,#124C54);color:#fff;--illu-papier:#124C54;--illu-flaeche:#2A5F68;--color-orange:#F97316}
  svg{max-width:100%;height:auto;max-height:260px}
  .breit .probe{grid-template-columns:1fr}
</style></head><body>
<h1>Runde 2 — Aufbereitung der generierten Vektoren (3 Beispiele)</h1>
${teile}
</body></html>`
writeFileSync(join(fs, 'aufbereitung-vergleich.html'), html)
console.log('ok')
