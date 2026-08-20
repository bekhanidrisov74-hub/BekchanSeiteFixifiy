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
   tags: [{ attr, wert?, rect: [x0,x1,y0,y1] }] — Pfade mit Mitte im rect
   bekommen attr="wert" (Achtung: erst beide x, dann beide y).
   loecher: [rects [x0,y0,x1,y1]] — Papier-Aussparungen mit Mitte im rect,
   die vollständig in einem vorhergehenden Ein-Subpfad-Tintenpfad liegen,
   werden dort als evenodd-Subpfad ECHT TRANSPARENT (Ringinneres,
   Schlüsselloch, Fensteröffnung). Alle übrigen Aussparungen bleiben
   deckend auf var(--illu-papier) (Figurenkörper, Geräteflächen).
   ohneGroesste: n — die n flächengrößten Pfade fallen weg (gezeichnete
   Paneele, die auf der Seite durch echte Karten ersetzt werden). */
const A3 = join(V1, 'hf_20260820_080351_33e362d3-7fb9-4b2a-a21e-dc2359d83c8c.svg')
const A6 = join(V1, 'hf_20260820_080351_477e56d2-e863-449b-97fd-552fdc0f506c.svg')
const AUFTRAEGE = [
  {
    name: 'SiphonSzene',
    alsSymbol: true, // 2 Instanzen im Hero (Desktop/Mobil)
    quelle: join(V1, 'hf_20260820_080351_79d61764-99f7-447e-ad66-411341984607.svg'),
    // Die drei Tropfen bilden EINE Tropffolge (eine Zeitleiste, gestaffelt):
    // oben → mitte → unten; Bbox-Werte per Pfadanalyse.
    tags: [
      { attr: 'data-tropfen-loop', wert: '1', rect: [970, 1030, 95, 175] },
      { attr: 'data-tropfen-loop', wert: '2', rect: [900, 970, 170, 260] },
      { attr: 'data-tropfen-loop', wert: '3', rect: [970, 1030, 215, 300] },
    ],
  },
  { name: 'Tropfen', quelle: A3, crop: [0, 0, 683, 503] },
  { name: 'Uhr', quelle: A3, crop: [0, 503, 683, 1006] },
  { name: 'Wolke', quelle: A3, crop: [0, 1006, 683, 1509] },
  { name: 'Funke', quelle: A3, crop: [683, 0, 1366, 503] },
  { name: 'Hoerer', quelle: A3, crop: [1366, 503, 2048, 1006] },
  { name: 'Schluessel', quelle: A3, crop: [683, 503, 1366, 1006], loecher: [[683, 503, 1366, 1006]] },
  {
    /* Auftraggeber-Entscheidung (Abnahme-Rückmeldung): das ORIGINAL-A4-Blatt
       in seiner Erstfassung — dunkle Dächer MIT petrolfarbener Ziegel-Textur,
       offen nach unten. Die Ziegel binden an var(--color-cyan-dark)
       (gezeichnetes Petrol #06748E ≈ Palette-cyanDark #0B7D88, Zierform-Rolle
       laut Farbregel 2). Frühere Irrtümer korrigiert: nurGrossFlaeche hatte
       fälschlich 604 der 605 Ziegel entfernt (es gibt KEINE große Silhouette,
       nur Einzelziegel), und der slice-Streifen schnitt je nach Viewport
       die Dächer weg. Jetzt: alle Ziegel, echtes Seitenverhältnis. */
    name: 'Daecherlinie',
    quelle: join(V1, 'hf_20260820_080351_5fa7f732-e773-4160-8bc9-35e1a6be99bc.svg'),
    toneFlaeche: 'var(--color-cyan-dark)',
    loecher: [[0, 0, 2048, 1152]], // Fensteröffnungen der Gauben
    // steht bis zu 3× auf einer Seite — Pfade einmal je Seite als
    // <symbol>, Instanzen referenzieren per <use> und clippen selbst
    alsSymbol: true,
  },
  {
    name: 'SchlossSchluessel',
    quelle: join(V1, 'hf_20260820_080351_1be60382-a49a-4d7a-b217-15da1551c416.svg'),
    crop: [640, 430, 1080, 800],
    loecher: [[640, 430, 1080, 800]], // Schlüsselloch + Schlüsselreide
    alsSymbol: true, // 2 Instanzen auf /datenschutz
  },
  { name: 'FigurKofferStehend', quelle: A6, crop: [180, 100, 640, 720] },
  { name: 'FigurWinkend', quelle: A6, crop: [1400, 100, 1860, 720], alsSymbol: true },
  {
    name: 'KlemmbrettHaken',
    quelle: join(V1, 'hf_20260820_080351_50605488-aacd-43e7-a807-dbc38c34bd88.svg'),
    crop: [1550, 320, 1940, 820],
  },
  { name: 'FigurCheckliste', quelle: join(V1, 'hf_20260820_080351_3ac7d8e6-d0f4-45ec-8738-b9d9e273dc7c.svg'), alsSymbol: true },
  { name: 'FigurTelefon', quelle: join(V2, 'b02-figur-telefon.svg'), alsSymbol: true },
  { name: 'FigurGehend', quelle: join(V2, 'b03-figur-gehend.svg'), alsSymbol: true },
  { name: 'SzeneTuerschloss', quelle: join(V2, 'b04-szene-tuerschloss.svg') },
  { name: 'SzeneTherme', quelle: join(V2, 'b05-szene-therme.svg') },
  { name: 'SzeneLeiterLampe', quelle: join(V2, 'b06-szene-leiter-lampe.svg') },
  { name: 'SzeneRohrreinigung', quelle: join(V2, 'b07-szene-rohrreinigung.svg') },
  { name: 'FigurWasserwaage', quelle: join(V2, 'b08-figur-wasserwaage.svg') },
  /* B9 (Figur auf Kartenkante) NICHT aufbereitet: das gesamte Tintenwerk ist
     EIN zusammenhängender Ein-Subpfad — Figur und gezeichnetes Paneel sind
     nicht trennbar, und ein zweites gezeichnetes Paneel neben echten Karten
     wäre doppelt. Bleibt Repertoire (ggf. später ohne Paneel nachgenerieren). */
  { name: 'FigurZeigend', quelle: join(V2, 'b10-figur-zeigend.svg') },
  { name: 'Waschmaschine', quelle: join(V2, 'b11-haushaltsgeraete.svg'), crop: [100, 380, 440, 820] },
  { name: 'Hahn', quelle: join(V2, 'b12-bad.svg'), crop: [940, 400, 1230, 760] },
  { name: 'Schraubenkopf', quelle: join(V2, 'b13-zeichen-2.svg'), crop: [190, 470, 400, 690] },
  { name: 'Kuvert', quelle: join(V2, 'b14-kommunikation.svg'), crop: [540, 450, 880, 720] },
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
    // toneFlaeche als String = Ziel-Token für die Tonfamilie (z. B. Ziegel
    // -> cyanDark); true = klassische Tonfläche
    if (summe > 150 && summe < 460 && rgb[2] > rgb[0])
      return typeof toneFlaeche === 'string' ? toneFlaeche : 'var(--illu-flaeche)'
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
  // ohneGroesste: gezeichnete Paneele weglassen (echte Karten übernehmen die Rolle)
  if (auftrag.ohneGroesste) {
    const groesse = (p) => (p.b.maxX - p.b.minX) * (p.b.maxY - p.b.minY)
    const weg = new Set([...behalten].sort((a, b) => groesse(b) - groesse(a)).slice(0, auftrag.ohneGroesste))
    behalten = behalten.filter((p) => !weg.has(p))
  }
  // loecher: echte Transparenz per evenodd — NUR wenn die Aussparung
  // vollständig in einem vorhergehenden Ein-Subpfad-Tintenpfad liegt
  // (evenodd auf Mehr-Subpfad-Ziele würde an jeder Überkreuzung Löcher
  // stanzen — dann bleibt der deckende Token die richtige Wahl).
  if (auftrag.loecher) {
    const istDrin = (innen, aussen, r = 2) =>
      innen.b.minX >= aussen.b.minX - r && innen.b.maxX <= aussen.b.maxX + r &&
      innen.b.minY >= aussen.b.minY - r && innen.b.maxY <= aussen.b.maxY + r
    const raus = new Set()
    behalten.forEach((p, i) => {
      if (token(p.fill, auftrag.toneFlaeche) !== 'var(--illu-papier)') return
      const imRect = auftrag.loecher.some(
        ([x0, y0, x1, y1]) => p.b.mx >= x0 && p.b.mx <= x1 && p.b.my >= y0 && p.b.my <= y1,
      )
      if (!imRect) return
      for (let j = i - 1; j >= 0; j--) {
        const q = behalten[j]
        if (raus.has(q) || token(q.fill, auftrag.toneFlaeche) !== 'currentColor' || !istDrin(p, q)) continue
        if ((q.d.match(/M/gi) ?? []).length !== 1 && !q.geloechert) break
        q.d = `${q.d} ${p.d}`
        q.evenodd = true
        q.geloechert = true
        raus.add(p)
        break
      }
    })
    behalten = behalten.filter((p) => !raus.has(p))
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
      .map((t) => ` ${t.attr}="${t.wert ?? '1'}"`) /* nicht leer — removeEmptyAttrs würde es sonst streichen */
      .join('')
    const regel = p.evenodd ? ' fill-rule="evenodd"' : ''
    return `<path${extra}${regel} fill="${token(p.fill, auftrag.toneFlaeche)}" d="${p.d}"/>`
  })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}">${teile.join('')}</svg>`

  const optimiert = optimize(svg, {
    multipass: true,
    plugins: [
      {
        name: 'preset-default',
        /* Präzision 0 durchgehend: die Quell-viewBoxen sind 160–2048 Einheiten
           breit und werden höchstens ~420 px groß dargestellt — 1 Einheit ist
           am Zielort immer < 0,5 px, gerundet also unsichtbar. Gemessen am
           Kontaktblatt: kein sichtbarer Unterschied, ~25 % weniger Bytes. */
        params: { overrides: { convertPathData: { floatPrecision: 0 } } },
      },
    ],
  }).data
  return { vb, optimiert }
}

/* ---- TSX-Emission ----------------------------------------------------------
   Die Pfadlisten sind reine Daten — sie kommen als Markup-String per
   dangerouslySetInnerHTML in die Komponenten: React legt dann KEINE Fiber je
   <path> an und die Hydration überspringt die Zeichnungen komplett
   (TBT-Hebel; die alte Element-Fassung kostete ~800 SVG-Knoten). */

mkdirSync(AUS, { recursive: true })
const komponenten = []
for (const auftrag of AUFTRAEGE) {
  const { vb, optimiert } = verarbeite(auftrag)
  writeFileSync(join(AUS, `${auftrag.name.toLowerCase()}.svg`), optimiert)
  const innen = optimiert.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')
  const innenKonst = `INNEN_${auftrag.name.toUpperCase()}`
  const extraAttrs = Object.entries(auftrag.attrs ?? {})
    .map(([k, v]) => ` ${k}="${v}"`)
    .join('')
  if (auftrag.alsSymbol) {
    const symbolId = `illu-g-${auftrag.name.toLowerCase()}`
    komponenten.push(`const ${innenKonst} = ${JSON.stringify(innen)}

/** Einmal je Seite rendern (vor oder nach den Instanzen) — trägt die Pfade.
    Bewusst OHNE eigene viewBox: die Koordinaten laufen unverändert in die
    Instanz-viewBox durch (Symbol-viewBox würde auf 0,0 neu mappen). */
export function IlluG${auftrag.name}Def() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <symbol id="${symbolId}" dangerouslySetInnerHTML={{ __html: ${innenKonst} }} />
    </svg>
  )
}

export function IlluG${auftrag.name}({ className, ...rest }: IlluGProps) {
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
        <use href="#${symbolId}" />
      </g>
    </svg>
  )
}`)
    console.log(`OK  ${auftrag.name}  viewBox ${vb.join(' ')}  ${optimiert.length} B  (als Symbol)`)
    continue
  }
  komponenten.push(`const ${innenKonst} = ${JSON.stringify(innen)}

export function IlluG${auftrag.name}({ className, ...rest }: IlluGProps) {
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
      <g clipPath={\`url(#\${id})\`} dangerouslySetInnerHTML={{ __html: ${innenKonst} }} />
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
