import { IconKreis, IconPerson, IconPreis, IconSchild, IconTelefon } from '@/components/icons'
import { IlluFigurTelefon, IlluFunke, IlluSchraubenkopf } from '@/components/illustrationen'
import { useSektionMotion } from '@/lib/motion'

/* Vertrauensleiste (CONTENT_SOURCE B.4): vier Zeilen unter dem Hero.
   Dunkles Band (Textla-Muster „helle Fläche / dunkle Bänder") — trennt Hero
   und Leistungsraster. Icons rein dekorativ. Bildsprache: die Techniker-Figur
   mit Hörer steht auf der unteren Bandkante („Schnell erreichbar" gezeichnet),
   dazu sparsames Himmel-Vokabular in den Randzonen. */

const ZEILEN = [
  ['Ein Ansprechpartner', 'Von Anfrage bis Abschluss', IconPerson],
  ['Schnell erreichbar', 'Telefon, Nachricht, Formular', IconTelefon],
  ['Klare Kosten', 'Vor Arbeitsbeginn', IconPreis],
  ['Qualität geprüft', 'Nach klaren Standards', IconSchild],
] as const

export function Vertrauensleiste() {
  const scope = useSektionMotion<HTMLDivElement>()
  return (
    <div ref={scope} className="band-dunkel relative" data-surface="dark">
      <div className="illu-ebene" aria-hidden="true">
        <IlluFigurTelefon className="absolute right-[3%] bottom-0 hidden w-24 xl:block" />
        <IlluFunke className="absolute top-6 left-[4%] hidden w-5 lg:block" />
        <IlluSchraubenkopf className="absolute right-[14%] bottom-6 hidden w-5 xl:block" />
        <IlluFunke className="absolute right-6 bottom-8 w-5 lg:hidden" />
      </div>
      <ul className="wrap grid gap-x-8 gap-y-6 py-10 min-[520px]:grid-cols-2 lg:grid-cols-4 lg:py-12 xl:pr-32">
        {ZEILEN.map(([titel, subline, Icon]) => (
          <li key={titel} className="flex items-center gap-4" data-reveal>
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
