import type { ReactNode } from 'react'
import { TextLink } from '@/components/ui/Knopf'

/* Bausteine der beiden Rechtsseiten (CONTENT_SOURCE Teil C/D):
   Platzhalter-Balken, Rücklink, nummerierte Abschnitte, Label/Wert-Zeilen.
   Alle Werte in eckigen Klammern sind bewusst unbefüllte Platzhalter —
   es wird KEIN Rechtstext vorformuliert. */

export function PlatzhalterBalken() {
  return (
    <p className="pille-orange rounded-weich border-ink text-caption flex flex-wrap gap-x-2 gap-y-1 border px-5 py-3">
      <strong className="font-extrabold">Platzhalter — Inhalte folgen</strong>
      <span>Diese Seite ist ein Gerüst ohne Rechtstext und vorerst von Suchmaschinen ausgenommen.</span>
    </p>
  )
}

export function ZurueckLink() {
  return <TextLink href="/">Zurück zur Startseite</TextLink>
}

export function RechtsAbschnitt({ nr, titel, children }: { nr: string; titel: string; children: ReactNode }) {
  return (
    <section className="border-t-2 border-ink pt-5">
      <h2 className="font-display text-heading-sm flex items-baseline gap-4">
        <span className="randmarke" aria-hidden="true">
          {nr}
        </span>
        {titel}
      </h2>
      <div className="mt-4 grid gap-3">{children}</div>
    </section>
  )
}

export function Feldzeile({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-0.5 min-[520px]:grid-cols-[14rem_1fr]">
      <dt className="text-caption font-bold">{label}</dt>
      <dd className="font-bold break-words">{children}</dd>
    </div>
  )
}

export function Hinweis({ children }: { children: ReactNode }) {
  return <p className="text-caption max-w-[68ch]">{children}</p>
}
