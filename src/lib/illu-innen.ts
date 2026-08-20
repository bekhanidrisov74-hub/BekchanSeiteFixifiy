/* Bündel-Diät für die Illustrationen: Die Pfad-Strings stehen im
   PROD-Client-Bundle NICHT mehr mit (zusammen ~200 KB) — beim Hydrieren
   liegen sie bereits im vorgerenderten HTML. Ein ref-Callback sichert sie
   beim ersten Commit in diese Map; Neu-Mounts (z. B. der Rasterfilter, der
   Karten aus- und wieder einblendet) lesen sie von dort. Dev-Server (kein
   Server-HTML) und SSR-Build führen die Strings direkt mit — die ternäre
   Konstante im generierten illu-g.tsx fällt im PROD-Client per Dead-Code-
   Elimination weg. */
const speicher = new Map<string, string>()

export function illuInnen(schluessel: string, mitgefuehrt: string): string {
  return mitgefuehrt || speicher.get(schluessel) || ''
}

export function illuMerken(schluessel: string) {
  return (el: Element | null) => {
    if (el && !speicher.has(schluessel) && el.innerHTML) speicher.set(schluessel, el.innerHTML)
  }
}
