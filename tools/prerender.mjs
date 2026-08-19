/* Rendert alle Routen beim Build zu echten HTML-Dateien.
   Ergebnis: vollständiger Inhalt ohne JS im HTML, Client hydratisiert nur noch. */
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const entry = path.join(root, 'dist-ssr', 'entry-server.js')

/* TODO-NOINDEX: `noindex` bei Impressum/Datenschutz entfernen, sobald die echten
   Rechtstexte eingesetzt sind — die Seiten sollen dann normal indexiert werden. */
const ROUTES = [
  { path: '/', out: 'index.html' },
  {
    path: '/impressum',
    out: 'impressum/index.html',
    title: 'Impressum – Fixify',
    description: 'Offenlegung und Anbieterkennzeichnung von Fixify.',
    noindex: true,
  },
  {
    path: '/datenschutz',
    out: 'datenschutz/index.html',
    title: 'Datenschutzerklärung – Fixify',
    description: 'Wie Fixify personenbezogene Daten verarbeitet.',
    noindex: true,
  },
  /* TODO-STYLEGUIDE: temporäre Bauteil-Schau, vor dem Livegang samt Route entfernen. */
  {
    path: '/styleguide',
    out: 'styleguide/index.html',
    title: 'Styleguide – Fixify (intern)',
    description: 'Interne Bauteil-Schau des Fixify-Designsystems.',
    noindex: true,
  },
]

/* TODO-OG-DOMAIN: Solange keine eigene Domain feststeht, kommt der Ursprung aus der
   Build-Umgebung von Vercel — VERCEL_PROJECT_PRODUCTION_URL ist die stabile
   Produktionsadresse, VERCEL_URL die des einzelnen Deployments. Sobald die echte
   Domain da ist, hier fest eintragen und diese Ableitung entfernen.
   Ohne Vercel (lokaler Build) bleibt es beim relativen Pfad. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || ''
const origin = host ? `https://${host.replace(/^https?:\/\//, '')}` : ''
console.log(origin ? `og:image → ${origin}/og-fixify.png` : 'og:image → /og-fixify.png (lokal, relativ)')

const { render } = await import(pathToFileURL(entry).href)
const marker = '<div id="root"></div>'
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes(marker)) throw new Error('Platzhalter <div id="root"></div> nicht gefunden')

for (const route of ROUTES) {
  let html = template.replace(marker, `<div id="root">${render(route.path)}</div>`)

  if (origin) {
    html = html
      .replace(/(<meta property="og:image" content=")([^"]*)(")/, (_, a, url, b) => a + origin + url + b)
      .replace('</head>', `  <meta property="og:url" content="${origin}${route.path}" />\n  </head>`)
  }

  if (route.title) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`)
      .replace(
        /(<meta property="og:title" content=")[^"]*(")/,
        (_, a, b) => a + route.title.replace(/"/g, '&quot;') + b,
      )
  }
  if (route.description) {
    const esc = route.description.replace(/"/g, '&quot;')
    html = html
      .replace(/(<meta name="description" content=")[^"]*(")/, (_, a, b) => a + esc + b)
      .replace(/(<meta property="og:description" content=")[^"]*(")/, (_, a, b) => a + esc + b)
  }
  if (route.noindex) html = html.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>')

  const file = path.join(dist, route.out)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  console.log(`prerender → dist/${route.out.replace(/\\/g, '/')} (${(html.length / 1024).toFixed(1)} kB)`)
}
