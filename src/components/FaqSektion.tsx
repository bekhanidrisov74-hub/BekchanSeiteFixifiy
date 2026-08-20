import { useState, type ReactNode } from 'react'
import { FAQ_ITEMS } from '@/data/faq'
import { TELEFON, TEL_HREF } from '@/data/contact'
import { Sektion } from '@/components/ui/Sektion'
import { Knopf } from '@/components/ui/Knopf'
import { IconTelefon, IconX } from '@/components/icons'
import {
  IlluGFigurTelefon,
  IlluGPoseSitzend,
  IlluGSprechblaseHaken,
  IlluGWaehlscheibentelefon,
  IlluGWolke,
} from '@/components/illu-g'
import { useSektionMotion } from '@/lib/motion'

/* FAQ (CONTENT_SOURCE B.9): 12 Fragen wortwörtlich aus faq.ts, Reihenfolge
   nach Einwandstärke — fix. Suche über Fragen UND Antworten (unabhängig von
   der Schreibweise), Treffer hervorgehoben, erste Treffer-Frage öffnet sich.
   Es ist immer höchstens eine Frage offen. Ohne JavaScript: alle 12 als
   natives details/summary bedienbar. Nur diese Antworten erwähnen
   ausführende Fachkräfte — nichts davon in andere Sektionen übernehmen. */

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function hervorheben(text: string, begriff: string): ReactNode {
  if (!begriff) return text
  const teile = text.split(new RegExp(`(${escapeRegExp(begriff)})`, 'ig'))
  return teile.map((t, i) => (i % 2 === 1 ? <mark key={i}>{t}</mark> : t))
}

export function FaqSektion() {
  const scope = useSektionMotion<HTMLElement>()
  const [suche, setSuche] = useState('')
  const [offenId, setOffenId] = useState<string | null>(null)

  const begriff = suche.trim()
  const treffer = begriff
    ? FAQ_ITEMS.filter((i) => `${i.question} ${i.answer}`.toLowerCase().includes(begriff.toLowerCase()))
    : FAQ_ITEMS

  const sucheAendern = (wert: string) => {
    setSuche(wert)
    const b = wert.trim().toLowerCase()
    const erste = b
      ? FAQ_ITEMS.find((i) => `${i.question} ${i.answer}`.toLowerCase().includes(b))
      : undefined
    /* Erste Treffer-Frage öffnet sich automatisch; ohne Suchbegriff alles zu */
    setOffenId(erste ? erste.id : null)
  }

  return (
    <Sektion
      id="faq"
      ref={scope}
      randmarke="06 — Fragen"
      titel="Ihre Fragen, klar beantwortet."
      lead="Zwölf Fragen, die uns gestellt werden – geordnet nach dem, was vor einer Anfrage am häufigsten zu klären ist."
      deko={
        <>
          <IlluGWolke className="absolute top-20 right-[12%] hidden w-16 lg:block" />
          <IlluGWolke className="absolute top-40 right-[6%] hidden w-10 lg:block" />
          {/* Das Wählscheibentelefon trägt den Sektionskopf: Fragen? Anrufen. */}
          <IlluGWaehlscheibentelefon className="absolute top-32 right-[22%] hidden w-28 xl:block" />
          <IlluGSprechblaseHaken className="absolute top-24 right-[34%] hidden w-10 xl:block" />
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(300px,24rem)_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-40 lg:self-start">
          <label htmlFor="faq-suche" className="text-caption font-bold">
            Fragen durchsuchen
          </label>
          <div className="relative mt-2">
            <input
              id="faq-suche"
              type="search"
              value={suche}
              onChange={(e) => sucheAendern(e.target.value)}
              placeholder="z. B. Anfahrt, Termin, Zuschlag"
              className="feld pr-14 [&::-webkit-search-cancel-button]:hidden"
            />
            {suche !== '' && (
              <button
                type="button"
                aria-label="Suche zurücksetzen"
                onClick={() => sucheAendern('')}
                className="absolute top-1/2 right-1.5 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-pille"
              >
                <IconX className="h-5 w-5" />
              </button>
            )}
          </div>
          <p aria-live="polite" className="randmarke mt-3">
            {begriff ? `${treffer.length} von 12 Fragen passen zu Ihrer Suche.` : '12 Fragen'}
          </p>

          <div className="border-ink/25 mt-8 hidden border-t pt-6 lg:block" data-cta-gruppe="faq">
            <p>Ihre Frage ist nicht dabei? Rufen Sie uns an – wir beantworten sie direkt.</p>
            <p className="mt-4">
              <Knopf href={TEL_HREF} data-cta="primaer">
                <IconTelefon className="h-5 w-5" />
                {TELEFON}
              </Knopf>
            </p>
            {/* Die Figur verkörpert die Sektionsaussage: Rufen Sie uns an —
                daneben wartet eine sitzend (wir beantworten alles) */}
            <div className="mt-8 flex items-end gap-6" aria-hidden="true">
              <IlluGFigurTelefon className="w-24" />
              <IlluGPoseSitzend className="w-20" />
            </div>
          </div>
        </div>

        <div>
          {treffer.length === 0 ? (
            <p className="listenzeile px-6 py-5 font-bold">
              Keine Frage passt zu Ihrer Suche. Rufen Sie uns an – wir beantworten sie direkt.
            </p>
          ) : (
            <ul className="grid gap-3">
              {treffer.map((item) => {
                const nr = String(FAQ_ITEMS.indexOf(item) + 1).padStart(2, '0')
                return (
                  <li key={item.id}>
                    <details
                      className="aufklapper"
                      open={offenId === item.id}
                      onToggle={(e) => {
                        const d = e.currentTarget
                        if (d.open && offenId !== item.id) setOffenId(item.id)
                        else if (!d.open && offenId === item.id) setOffenId(null)
                      }}
                    >
                      <summary>
                        <span className="flex min-w-0 items-baseline gap-3">
                          <span className="randmarke shrink-0" aria-hidden="true">
                            {nr}
                          </span>
                          {/* „Kostenvoranschlag" darf bei 320px trennen, sonst
                              sprengt sein min-content die Spalte */}
                          <span className="min-w-0 [hyphens:auto] [overflow-wrap:anywhere]">
                            {hervorheben(item.question, begriff)}
                          </span>
                        </span>
                        <i data-marke aria-hidden="true" />
                      </summary>
                      <div>
                        <p className="max-w-[62ch]">{hervorheben(item.answer, begriff)}</p>
                      </div>
                    </details>
                  </li>
                )
              })}
            </ul>
          )}

          {/* Abschluss mobil — auf Desktop steht er links unter der Suche */}
          <div className="border-ink/25 mt-8 flex items-end justify-between gap-4 border-t pt-6 lg:hidden" data-cta-gruppe="faq-mobil">
            <div>
              <p>Ihre Frage ist nicht dabei? Rufen Sie uns an – wir beantworten sie direkt.</p>
              <p className="mt-4">
                <Knopf href={TEL_HREF} data-cta="primaer">
                  <IconTelefon className="h-5 w-5" />
                  {TELEFON}
                </Knopf>
              </p>
            </div>
            <IlluGFigurTelefon aria-hidden="true" className="hidden w-16 shrink-0 min-[420px]:block" />
          </div>
        </div>
      </div>
    </Sektion>
  )
}
