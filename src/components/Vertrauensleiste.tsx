import { IconKreis, IconPerson, IconPreis, IconSchild, IconTelefon } from '@/components/icons'
import { IlluGDreiTropfen, IlluGFigurTelefon, IlluGFunke } from '@/components/illu-g'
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
        <IlluGFigurTelefon className="absolute right-[3%] bottom-0 hidden w-20 xl:block" />
        <IlluGFigurTelefon className="absolute right-1 bottom-0 w-14 min-[520px]:hidden" />
        <IlluGFunke className="absolute top-6 left-[4%] hidden w-5 lg:block" />
        <IlluGDreiTropfen className="absolute bottom-5 left-[9%] hidden w-8 min-[1360px]:block" />
      </div>
      <ul className="wrap grid gap-x-8 gap-y-6 py-10 pr-20 min-[520px]:grid-cols-2 min-[520px]:pr-4 lg:grid-cols-4 lg:py-12 xl:pr-32">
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
