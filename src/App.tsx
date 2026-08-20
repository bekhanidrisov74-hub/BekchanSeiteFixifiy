import { Home } from '@/pages/Home'
import { Impressum } from '@/pages/Impressum'
import { Datenschutz } from '@/pages/Datenschutz'

/* Schlanker Router: statisch vorgerenderte Dokumente, Navigation über normale Links.
   Kein History-Handling nötig — jede Route ist eine echte HTML-Datei. */
export const ROUTES = {
  '/': Home,
  '/impressum': Impressum,
  '/datenschutz': Datenschutz,
} as const

/** '/Impressum/' → '/impressum'; unbekannte Pfade fallen auf die Startseite zurück
    (statische Hosts liefern dafür index.html aus — so bleibt die Hydration konsistent). */
export function routeFor(pathname: string) {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/'
  return ROUTES[clean as keyof typeof ROUTES] ?? Home
}

export default function App({ path }: { path: string }) {
  const Page = routeFor(path)
  return <Page />
}
