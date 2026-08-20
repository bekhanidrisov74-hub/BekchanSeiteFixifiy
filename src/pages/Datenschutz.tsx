import { SkipLink } from '@/components/SkipLink'
import { Kopf } from '@/components/Kopf'
import { Fussbereich } from '@/components/Fussbereich'
import { Feldzeile, Hinweis, PlatzhalterBalken, RechtsAbschnitt, ZurueckLink } from '@/components/Rechtsseite'
import {
  IlluGFigurKlemmbrettSchreibend,
  IlluGFigurLehntKarte,
  IlluGKlingelpanelAlt,
  IlluGSanduhr,
  IlluGSchildHaken,
  IlluGSchlossSchluessel,
  IlluGSchlossSchluesselDef,
  IlluGSprechblaseHaken,
  IlluGZahnrad,
} from '@/components/illu-g'
import { EMAIL, MAIL_HREF, TELEFON, TEL_HREF } from '@/data/contact'

/* Datenschutzerklärung (CONTENT_SOURCE Teil D) — Gerüst, noindex.
   Alle eckigen Klammern sind unbefüllte Platzhalter — KEINE Datenschutztexte
   erfinden, auch keine „üblichen". Kein Cookie-Hinweis: die Website setzt
   keine Cookies und bindet keine Dritt-Dienste ein (alles selbst gehostet —
   diese Zusage aus Abschnitt 02 hält der Build ein). */
export function Datenschutz() {
  return (
    <>
      <SkipLink />
      <Kopf praefix="/" />
      <main id="hauptinhalt" className="wrap sektion max-w-[52rem]">
        <PlatzhalterBalken />
        <p className="mt-5">
          <ZurueckLink />
        </p>

        <header className="mt-10 flex items-start justify-between gap-8">
          <div>
            <p className="randmarke">Rechtliches — Datenschutz</p>
            {/* hyphens:auto — „Datenschutzerklärung" ist untrennbar und liefe bei
                320px sonst über (Härtetest-Fallback aus der DESIGNRICHTUNG) */}
            <h1 className="font-display text-display-fluid mt-4 [hyphens:auto]">Datenschutzerklärung</h1>
            <p className="mt-5 max-w-[68ch]">
              Gerüst der Abschnitte nach DSGVO. Die Inhalte werden ergänzt, sobald Hosting,
              Formular-Endpunkt und Verantwortlicher feststehen.
            </p>
          </div>
          {/* Schloss + Schlüssel: „Ihre Daten sind verschlossen" — mobil rückt
              es unter den Kopf statt neben die lange H1 */}
          <IlluGSchlossSchluesselDef />
          <IlluGSchlossSchluessel className="mt-8 hidden w-28 shrink-0 min-[720px]:block" aria-hidden="true" />
        </header>

        <div className="mb-8 flex justify-end min-[720px]:hidden" aria-hidden="true">
          <IlluGSchlossSchluessel className="w-24" />
        </div>

        <div className="mt-12 grid gap-10 min-[720px]:mt-12">
          <RechtsAbschnitt nr="01" titel="Verantwortlicher" zeichen={IlluGKlingelpanelAlt}>
            <dl className="grid gap-3">
              <Feldzeile label="Verantwortlicher">[FIRMENWORTLAUT] [RECHTSFORM]</Feldzeile>
              <Feldzeile label="Anschrift">[ADRESSE]</Feldzeile>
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
          </RechtsAbschnitt>

          <RechtsAbschnitt nr="02" titel="Hosting" zeichen={IlluGZahnrad}>
            <dl className="grid gap-3">
              <Feldzeile label="Hoster">[HOSTING-ANBIETER]</Feldzeile>
              <Feldzeile label="Serverstandort">[SERVERSTANDORT]</Feldzeile>
            </dl>
            <Hinweis>
              Hier wird beschrieben, welche Daten der Hoster beim Aufruf verarbeitet (etwa
              Server-Logs) und auf welcher Rechtsgrundlage. Technischer Hinweis für diesen
              Abschnitt: Die Website lädt keinerlei Ressourcen von Dritt-Servern — Schriften,
              Bilder und Animationsbibliothek werden ausschließlich selbst ausgeliefert, es findet
              also kein Abfluss der Besucher-IP an Dritte statt.
            </Hinweis>
          </RechtsAbschnitt>

          <RechtsAbschnitt nr="03" titel="Kontaktformular und Kontaktaufnahme" zeichen={IlluGSprechblaseHaken}>
            <dl className="grid gap-3">
              <Feldzeile label="Status">[ENDPUNKT-ABHÄNGIG]</Feldzeile>
            </dl>
            <Hinweis>
              Das Anfrageformular erhebt derzeit: gewünschte Leistung, Name (optional),
              Postleitzahl, E-Mail oder Telefon, Zeitpunkt und eine freie Beschreibung. Wohin
              diese Daten übermittelt und wie lange sie dort gespeichert werden, hängt vom noch
              offenen Versand-Endpunkt ab und wird ergänzt, sobald dieser feststeht.
            </Hinweis>
          </RechtsAbschnitt>

          <RechtsAbschnitt nr="04" titel="Speicherdauer" zeichen={IlluGSanduhr}>
            <dl className="grid gap-3">
              <Feldzeile label="Anfragedaten">[ENDPUNKT-ABHÄNGIG]</Feldzeile>
              <Feldzeile label="Server-Logs">[SPEICHERDAUER LOGS]</Feldzeile>
            </dl>
          </RechtsAbschnitt>

          <RechtsAbschnitt nr="05" titel="Ihre Rechte als betroffene Person" zeichen={IlluGSchildHaken}>
            <Hinweis>
              Hierher gehören die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der
              Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Beschwerderecht bei der
              Datenschutzbehörde — jeweils mit der Stelle, an die sich Betroffene wenden können.
            </Hinweis>
            <dl className="grid gap-3">
              <Feldzeile label="Kontakt für Anfragen">
                <a href={MAIL_HREF} className="inline-flex min-h-11 items-center break-all underline underline-offset-4">
                  {EMAIL}
                </a>
              </Feldzeile>
              <Feldzeile label="Aufsichtsbehörde">[AUFSICHTSBEHÖRDE/KAMMER]</Feldzeile>
            </dl>
          </RechtsAbschnitt>
        </div>

        <div role="presentation" aria-hidden="true" className="mb-10 flex items-end justify-center gap-12">
          <IlluGFigurKlemmbrettSchreibend className="w-32 max-w-full" />
          <IlluGFigurLehntKarte className="hidden w-56 max-w-full min-[520px]:block" />
        </div>
        <p className="border-ink/25 mt-12 border-t pt-6">
          <ZurueckLink />
        </p>
      </main>
      <Fussbereich praefix="/" />
    </>
  )
}
