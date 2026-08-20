import { Sektion } from '@/components/ui/Sektion'

/* Ablauf (CONTENT_SOURCE B.6): vier Stationen, wortwörtlich. Bewusst OHNE
   eigenen Handlungsknopf — der Abschnitt mündet direkt in die Qualitätssektion
   (Absicht, keine Lücke; _ctatest prüft genau das).
   Station 04 („Sie bewerten uns") trägt in CONTENT_SOURCE einen
   [PRÜFEN]-Vermerk für den Auftraggeber — Text hier unverändert übernommen. */

const STATIONEN = [
  ['Melden Sie sich', 'Anrufen, schreiben oder Formular ausfüllen. Ein Satz zum Anliegen genügt.', 'Sie erhalten: eine Ansprechperson'],
  ['Wir melden uns zurück', 'Sie erhalten Terminvorschlag und Kostenrahmen, bevor irgendetwas beginnt.', 'Sie erhalten: Termin und Kostenrahmen'],
  ['Wir erledigen es', 'Fachgerechte Ausführung zum vereinbarten Termin.', 'Sie erhalten: die erledigte Arbeit'],
  ['Sie bewerten uns', 'Ihre Rückmeldung hält die Qualität dauerhaft hoch.', 'Sie erhalten: Gehör bei uns'],
] as const

export function Ablauf() {
  return (
    <Sektion
      id="ablauf"
      randmarke="03 — Ablauf"
      titel="So funktioniert Fixify"
      lead="Sie sagen uns, worum es geht. Wir kümmern uns um alles Weitere. Vier Stationen – und an jeder steht, was Sie bekommen."
    >
      <ol className="grid gap-x-8 gap-y-10 min-[520px]:grid-cols-2 lg:grid-cols-4">
        {STATIONEN.map(([titel, text, abschluss], i) => (
          <li key={titel} className="flex flex-col border-t-2 border-ink pt-4">
            <span className="font-display text-heading-lg-fluid" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-display text-heading-sm mt-3">{titel}</h3>
            <p className="text-caption mt-2">{text}</p>
            <p className="pille pille-papier text-caption mt-4 self-start py-1 font-bold">{abschluss}</p>
          </li>
        ))}
      </ol>
    </Sektion>
  )
}
