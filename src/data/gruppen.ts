/* Gewerke-Farbgruppen — EIGENES Datenfeld neben services.ts (die eingefrorene Datei
   bleibt unberührt). Zuordnung vom Auftraggeber bestätigt (19.08.2026), inkl.
   Grenzfall Elektrotechniker → Handwerk (steht im Raster bei den drei anderen
   Notfall-Gewerken). Details: docs/DESIGNRICHTUNG.md, Frage 4.

   Die Gruppe läuft NIE über Farbe allein (WCAG 1.4.1): Der Farbakzent wird immer mit
   einem farbunabhängigen Träger gepaart — sichtbares Label („Handwerk"/„Technik")
   oder je Gruppe ein eigenes Icon-Motiv. In Graustufen erkennbar. */

export type Gruppe = 'handwerk' | 'technik'

export const GRUPPE_LABEL: Record<Gruppe, string> = {
  handwerk: 'Handwerk',
  technik: 'Technik',
}

export const GRUPPEN: Record<string, Gruppe> = {
  installateur: 'handwerk',
  elektrotechniker: 'handwerk',
  rohrreinigung: 'handwerk',
  schluessel: 'handwerk',
  maler: 'handwerk',
  fliesenleger: 'handwerk',
  bodenleger: 'handwerk',
  montage: 'handwerk',
  haushaltsgeraete: 'technik',
  klima: 'technik',
  it: 'technik',
  sat: 'technik',
  smarthome: 'technik',
}

export function gruppeFuer(serviceId: string): Gruppe {
  const g = GRUPPEN[serviceId]
  if (!g) throw new Error(`Keine Gruppenzuordnung für Leistung „${serviceId}"`)
  return g
}
