import { SkipLink } from '@/components/SkipLink'
import { Kopf } from '@/components/Kopf'
import { Fussbereich } from '@/components/Fussbereich'
import { Feldzeile, Hinweis, PlatzhalterBalken, RechtsAbschnitt, ZurueckLink } from '@/components/Rechtsseite'
import {
  IlluGAltbauTor,
  IlluGFigurSitztKarte,
  IlluGHaengelampe,
  IlluGKastenfenster,
  IlluGKlemmbrettHaken,
  IlluGKuvert,
  IlluGSchildHaken,
  IlluGStiegengelaender,
} from '@/components/illu-g'
import { EMAIL, MAIL_HREF, TELEFON, TEL_HREF } from '@/data/contact'

/* Impressum (CONTENT_SOURCE Teil C) — Gerüst ohne Rechtstext, noindex.
   Alle eckigen Klammern sind unbefüllte Platzhalter: Inhalte kommen vom
   Auftraggeber (§ 5 ECG, § 25 MedienG). KEINE Rechtstexte erfinden. */
export function Impressum() {
  return (
    <>
      <SkipLink />
      <Kopf praefix="/" />
      <main id="hauptinhalt" className="wrap sektion max-w-[52rem]">
        <PlatzhalterBalken />
        <p className="mt-5">
          <ZurueckLink />
        </p>

        <header className="mt-10 flex items-start justify-between gap-4 min-[520px]:gap-8">
          <div>
            <p className="randmarke">Rechtliches — Impressum</p>
            <h1 className="font-display text-display-fluid mt-4">Impressum</h1>
            <p className="mt-5 max-w-[68ch]">
              Offenlegung und Anbieterkennzeichnung. Die Felder werden mit den Unternehmensdaten
              befüllt, sobald sie vorliegen.
            </p>
          </div>
          <IlluGKlemmbrettHaken className="mt-6 w-11 shrink-0 min-[520px]:w-24" aria-hidden="true" />
        </header>

        <div className="mt-12 grid gap-10">
          <RechtsAbschnitt nr="01" titel="Medieninhaber und Diensteanbieter" zeichen={IlluGAltbauTor}>
            <dl className="grid gap-3">
              <Feldzeile label="Firmenwortlaut">[FIRMENWORTLAUT]</Feldzeile>
              <Feldzeile label="Rechtsform">[RECHTSFORM]</Feldzeile>
            </dl>
          </RechtsAbschnitt>

          <RechtsAbschnitt nr="02" titel="Anschrift" zeichen={IlluGKastenfenster}>
            <dl className="grid gap-3">
              <Feldzeile label="Sitz">[ADRESSE]</Feldzeile>
            </dl>
          </RechtsAbschnitt>

          <RechtsAbschnitt nr="03" titel="Kontakt" zeichen={IlluGKuvert}>
            <dl className="grid gap-3">
              <Feldzeile label="Telefon">
                <a href={TEL_HREF} className="inline-flex min-h-11 items-center underline underline-offset-4">
                  {TELEFON}
                </a>
              </Feldzeile>
              <Feldzeile label="E-Mail">
                <a href={MAIL_HREF} className="inline-flex min-h-11 items-center break-all underline underline-offset-4">
                  {EMAIL}
                </a>
              </Feldzeile>
            </dl>
            <Hinweis>
              Die E-Mail-Adresse steht zentral in der Projektkonfiguration und erscheint nach dem
              Eintragen automatisch an allen Stellen der Website.
            </Hinweis>
          </RechtsAbschnitt>

          <RechtsAbschnitt nr="04" titel="Register und Gewerbeberechtigung" zeichen={IlluGKlemmbrettHaken}>
            <dl className="grid gap-3">
              <Feldzeile label="GISA-Zahl / FN">[GISA/FN]</Feldzeile>
            </dl>
          </RechtsAbschnitt>

          <RechtsAbschnitt nr="05" titel="Aufsicht und Kammerzugehörigkeit" zeichen={IlluGSchildHaken}>
            <dl className="grid gap-3">
              <Feldzeile label="Behörde / Kammer">[AUFSICHTSBEHÖRDE/KAMMER]</Feldzeile>
            </dl>
          </RechtsAbschnitt>

          <RechtsAbschnitt nr="06" titel="Noch zu ergänzen" zeichen={IlluGHaengelampe}>
            <Hinweis>
              Weitere Pflichtangaben — etwa Unternehmensgegenstand, anwendbare Rechtsvorschriften
              und Hinweise zur Streitbeilegung — gehören hierher, sobald sie rechtlich geprüft
              vorliegen. Dieser Abschnitt bleibt bis dahin bewusst leer: Es wird kein Rechtstext
              vorformuliert.
            </Hinweis>
          </RechtsAbschnitt>
        </div>

        <div role="presentation" aria-hidden="true" className="mb-10 flex items-end justify-center gap-12">
          <IlluGFigurSitztKarte className="w-56 max-w-full" />
          <IlluGStiegengelaender className="hidden h-28 w-auto min-[520px]:block" />
        </div>
        <p className="border-ink/25 mt-12 border-t pt-6">
          <ZurueckLink />
        </p>
      </main>
      <Fussbereich praefix="/" />
    </>
  )
}
