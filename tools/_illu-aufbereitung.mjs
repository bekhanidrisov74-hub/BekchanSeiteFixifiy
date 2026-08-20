/* Aufbereitung der generierten Vektor-Vorlagen (Recraft V4.1, füllungsbasiert)
   zu Web-Assets: Hintergrund weg, Farben auf Tokens, optional zerlegt (Crop),
   SVGO-optimiert, als React-Komponenten nach src/components/illu-g.tsx.

   Aufruf:  node tools/_illu-aufbereitung.mjs
   Quellen: docs/fortschritt/motive-vorlagen{,-2}/  (NIE verändern)
   Ausgabe: docs/fortschritt/aufbereitet/<name>.svg  (Sichtkontrolle)
            src/components/illu-g.tsx               (generiert, nicht von Hand editieren)

   Farbregeln (CLAUDE.md-Palette):
   - Tinte #0A3338  -> currentColor            (erbt; auf Dunkelband Weiß)
   - Orange #F97316 -> var(--color-orange)     (Akzent bleibt Akzent, als Token)
   - Papier #F6F2EA -> Hintergrund (>=90 % Fläche): LÖSCHEN.
                       Innen-Aussparungen: var(--illu-papier) — deckend, damit
                       Überlappungen (Figur vor Leiter) richtig verdecken.
   - Zwischentöne (Anti-Alias-Splitter) -> nächstliegende Palettenfarbe.
   - toneFlaeche (nur Dächerlinie): mittelhelle Blaugrün-Töne -> var(--illu-flaeche)
     (die „hellere Bandstufe" der Silhouette).
   - Tinten-Gradienten (selten, schwarz->Tinte) -> currentColor. */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { optimize } from 'svgo'

const wurzel = join(dirname(fileURLToPath(import.meta.url)), '..')
const V1 = join(wurzel, 'docs/fortschritt/motive-vorlagen')
const V2 = join(wurzel, 'docs/fortschritt/motive-vorlagen-2')
const AUS = join(wurzel, 'docs/fortschritt/aufbereitet')

const INK = [10, 51, 56]
const PAPIER = [246, 242, 234]
const ORANGE = [249, 115, 22]

/* ---- Auftragsliste ---------------------------------------------------------
   crop: [x0,y0,x1,y1] im Quell-viewBox — behalten wird, wessen Bbox-MITTE
   drinliegt; die finale viewBox wird danach eng auf den Inhalt gelegt.
   tags: [{ attr, rect: [x0,x1,y0,y1] }] — Pfade mit Mitte im rect bekommen
   das Attribut (Achtung: erst beide x, dann beide y). */
const AUFTRAEGE = [
  {
    name: 'SiphonSzene',
    quelle: join(V1, 'hf_20260820_080351_79d61764-99f7-447e-ad66-411341984607.svg'),
    // Von den drei Tropfen über dem Becken fällt nur der UNTERSTE in der
    // EINEN Endlosschleife (die anderen zwei bleiben statisch sichtbar) —
    // Bbox per Pfadanalyse: Umriss+Innenfläche bei x 926–961, y 183–243.
    tags: [{ attr: 'data-tropfen-loop', rect: [900, 970, 170, 260] }],
  },
  { name: 'Tropfen', quelle: join(V1, 'hf_20260820_080351_33e362d3-7fb9-4b2a-a21e-dc2359d83c8c.svg'), crop: [0, 0, 683, 503] },
  { name: 'Uhr', quelle: join(V1, 'hf_20260820_080351_33e362d3-7fb9-4b2a-a21e-dc2359d83c8c.svg'), crop: [0, 503, 683, 1006] },
  { name: 'Wolke', quelle: join(V1, 'hf_20260820_080351_33e362d3-7fb9-4b2a-a21e-dc2359d83c8c.svg'), crop: [0, 1006, 683, 1509] },
  {
    name: 'Daecherlinie',
    quelle: join(V1, 'hf_20260820_080351_5fa7f732-e773-4160-8bc9-35e1a6be99bc.svg'),
    toneFlaeche: true,
    nurGrossFlaeche: true,
    attrs: { preserveAspectRatio: 'xMidYMax slice' },
  },
  /* B15 (flache Skyline-Variante) bewusst NICHT im Bundle: A4 ohne
     Ziegel-Textur (nurGrossFlaeche) ist die feinere Zeichnung bei 30 KB. */
]

/* ---- Quelle lesen ---------------------------------------------------------- */
function liesQuelle(datei) {
  const roh = readFileSync(datei, 'utf8')
  const vb = roh.match(/viewBox="([\d. ]+)"/)[1].split(/\s+/).map(Number)
  const pfade = []
  for (const m of roh.matchAll(/<path [^>]*fill="([^"]+)"[^>]*d="([^"]+)"/g)) {
    pfade.push({ fill: m[1], d: m[2] })
  }
  return { breite: vb[2], hoehe: vb[3], pfade }
}

/* Grobe Bbox: alle Zahlen im d sind Koordinatenpaare (nur M/L/C/z, absolut). */
function bbox(d) {
  const zahlen = d.match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/g).map(Number)
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
  for (let i = 0; i + 1 < zahlen.length; i += 2) {
    minX = Math.min(minX, zahlen[i]); maxX = Math.max(maxX, zahlen[i])
    minY = Math.min(minY, zahlen[i + 1]); maxY = Math.max(maxY, zahlen[i + 1])
  }
  return { minX, minY, maxX, maxY, mx: (minX + maxX) / 2, my: (minY + maxY) / 2 }
}

/* ---- Farbe -> Token -------------------------------------------------------- */
function dist(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
}
function token(fill, toneFlaeche) {
  if (fill.startsWith('url(')) return 'currentColor' // Tinten-Gradient
  const rgb = fill.match(/\d+/g).map(Number)
  if (toneFlaeche) {
    const summe = rgb[0] + rgb[1] + rgb[2]
    if (summe > 150 && summe < 460 && rgb[2] > rgb[0]) return 'var(--illu-flaeche)'
  }
  const naechste = [
    ['currentColor', dist(rgb, INK)],
    ['var(--illu-papier)', dist(rgb, PAPIER)],
    ['var(--color-orange)', dist(rgb, ORANGE)],
  ].sort((a, b) => a[1] - b[1])[0]
  return naechste[0]
}

/* ---- Ein Auftrag ----------------------------------------------------------- */
function verarbeite(auftrag) {
  const q = liesQuelle(auftrag.quelle)
  const flaecheGesamt = q.breite * q.hoehe
  let behalten = []
  for (const p of q.pfade) {
    const b = bbox(p.d)
    // Hintergrund: papierfarben und (nahezu) vollflächig
    const deckt = ((b.maxX - b.minX) * (b.maxY - b.minY)) / flaecheGesamt
    if (deckt >= 0.9 && dist(p.fill.match(/\d+/g)?.map(Number) ?? [0, 0, 0], PAPIER) < 12) continue
    if (auftrag.crop) {
      const [x0, y0, x1, y1] = auftrag.crop
      if (b.mx < x0 || b.mx > x1 || b.my < y0 || b.my > y1) continue
    }
    behalten.push({ ...p, b })
  }
  // nurGrossFlaeche: von den Tonflächen-Pfaden bleibt nur der größte (die
  // Silhouette) — der Rest ist Textur (Dachziegel), die Gewicht kostet und
  // laut Runde-1-Befund ohnehin zur flachen Tonfläche werden sollte.
  if (auftrag.nurGrossFlaeche) {
    const flaechen = behalten.filter((p) => token(p.fill, auftrag.toneFlaeche) === 'var(--illu-flaeche)')
    const groesste = flaechen.sort(
      (a, b) => (b.b.maxX - b.b.minX) * (b.b.maxY - b.b.minY) - (a.b.maxX - a.b.minX) * (a.b.maxY - a.b.minY),
    )[0]
    behalten = behalten.filter((p) => p === groesste || token(p.fill, auftrag.toneFlaeche) !== 'var(--illu-flaeche)')
  }
  // enge viewBox mit Polster
  const P = 12
  const minX = Math.max(0, Math.min(...behalten.map((p) => p.b.minX)) - P)
  const minY = Math.max(0, Math.min(...behalten.map((p) => p.b.minY)) - P)
  const maxX = Math.min(q.breite, Math.max(...behalten.map((p) => p.b.maxX)) + P)
  const maxY = Math.min(q.hoehe, Math.max(...behalten.map((p) => p.b.maxY)) + P)
  const vb = [minX, minY, maxX - minX, maxY - minY].map((n) => Math.round(n))

  const teile = behalten.map((p) => {
    const extra = (auftrag.tags ?? [])
      .filter((t) => p.b.mx >= t.rect[0] && p.b.mx <= t.rect[1] && p.b.my >= t.rect[2] && p.b.my <= t.rect[3])
      .map((t) => ` ${t.attr}="1"`) /* nicht leer — removeEmptyAttrs würde es sonst streichen */
      .join('')
    return `<path${extra} fill="${token(p.fill, auftrag.toneFlaeche)}" d="${p.d}"/>`
  })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}">${teile.join('')}</svg>`

  const optimiert = optimize(svg, {
    multipass: true,
    plugins: [
      {
        name: 'preset-default',
        params: { overrides: { convertPathData: { floatPrecision: 1 } } },
      },
    ],
  }).data
  return { vb, optimiert }
}

/* ---- TSX-Emission ---------------------------------------------------------- */
function alsJsx(svgInnen) {
  // Nur Pfade mit fill/d/data-Attributen — reicht für dieses Vokabular.
  return svgInnen
    .replace(/fill-rule/g, 'fillRule')
    .replace(/clip-rule/g, 'clipRule')
}

mkdirSync(AUS, { recursive: true })
const komponenten = []
for (const auftrag of AUFTRAEGE) {
  const { vb, optimiert } = verarbeite(auftrag)
  writeFileSync(join(AUS, `${auftrag.name.toLowerCase()}.svg`), optimiert)
  const innen = optimiert.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')
  const extraAttrs = Object.entries(auftrag.attrs ?? {})
    .map(([k, v]) => ` ${k}="${v}"`)
    .join('')
  komponenten.push(`export function IlluG${auftrag.name}({ className, ...rest }: IlluGProps) {
  const id = useId()
  return (
    <svg
      viewBox="${vb.join(' ')}"${extraAttrs}
      aria-hidden="true"
      focusable="false"
      data-illu-g
      className={cn('illu illu-g', className)}
      {...rest}
    >
      <clipPath id={id}>
        <rect data-aufdeck x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" />
      </clipPath>
      <g clipPath={\`url(#\${id})\`}>
        ${alsJsx(innen)}
      </g>
    </svg>
  )
}`)
  console.log(`OK  ${auftrag.name}  viewBox ${vb.join(' ')}  ${optimiert.length} B`)
}

const kopf = `/* GENERIERT von tools/_illu-aufbereitung.mjs — NICHT von Hand editieren.
   Quellen: docs/fortschritt/motive-vorlagen{,-2}/ (Recraft V4.1, vector).
   Füllungsbasierte Zeichnungen: Tinte = currentColor, Aussparungen =
   var(--illu-papier), Akzent = var(--color-orange), Silhouetten =
   var(--illu-flaeche). Ohne JavaScript voll sichtbar: der Aufdeck-Clip
   ([data-aufdeck]) deckt im Grundzustand die GANZE viewBox — erst
   gsap.set() zieht ihn zu (docs/MOTION.md, V1 „Aufdecken"). */
import { useId, type SVGProps } from 'react'
import { cn } from '@/lib/cn'

type IlluGProps = SVGProps<SVGSVGElement>
`
writeFileSync(join(wurzel, 'src/components/illu-g.tsx'), `${kopf}\n${komponenten.join('\n\n')}\n`)
console.log(`\nsrc/components/illu-g.tsx: ${komponenten.length} Komponenten`)
