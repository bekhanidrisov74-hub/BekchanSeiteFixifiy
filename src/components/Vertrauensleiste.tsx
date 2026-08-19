import { IconKreis, IconPerson, IconPreis, IconSchild, IconTelefon } from '@/components/icons'

/* Vertrauensleiste (CONTENT_SOURCE B.4): vier Zeilen unter dem Hero.
   Dunkles Band (Textla-Muster „helle Fläche / dunkle Bänder") — trennt Hero
   und Leistungsraster. Icons rein dekorativ (aria-hidden über IconKreis). */

const ZEILEN = [
  ['Ein Ansprechpartner', 'Von Anfrage bis Abschluss', IconPerson],
  ['Schnell erreichbar', 'Telefon, Nachricht, Formular', IconTelefon],
  ['Klare Kosten', 'Vor Arbeitsbeginn', IconPreis],
  ['Qualität geprüft', 'Nach klaren Standards', IconSchild],
] as const

export function Vertrauensleiste() {
  return (
    <div className="band-dunkel" data-surface="dark">
      <ul className="wrap grid gap-x-8 gap-y-6 py-10 min-[520px]:grid-cols-2 lg:grid-cols-4 lg:py-12">
        {ZEILEN.map(([titel, subline, Icon]) => (
          <li key={titel} className="flex items-center gap-4">
            <IconKreis farbe="orange" className="h-12 w-12">
              <Icon className="h-5.5 w-5.5" />
            </IconKreis>
            <div>
              <p className="text-caption font-extrabold">{titel}</p>
              <p className="text-caption">{subline}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
