import { EMAIL, MAIL_HREF, TELEFON, TEL_HREF } from '@/data/contact'
import { Knopf } from '@/components/ui/Knopf'
import { IconTelefon, IconWerkzeug } from '@/components/icons'
import {
  IlluGDaecherlinie,
  IlluGDaecherlinieDef,
  IlluGFigurKniendZange,
  IlluGFigurWinkend,
  IlluGFigurWinkendDef,
  IlluGFunke,
  IlluGFunkeDef,
  IlluGGluehbirne,
  IlluGHaekchenDef,
  IlluGHoererDef,
  IlluGKlemmbrettHakenDef,
  IlluGKuvert,
  IlluGSchildHakenDef,
  IlluGSchraubenkopf,
  IlluGSchraubenkopfDef,
  IlluGTropfenDef,
  IlluGUhrDef,
  IlluGWerkzeugkastenOffen,
  IlluGWolke,
  IlluGWolkeDef,
} from '@/components/illu-g'
import { useSektionMotion } from '@/lib/motion'

/* Kontaktabschluss + Footer (CONTENT_SOURCE A.6 / B.10) — auf allen drei
   Seiten identisch; auf den Rechtsseiten zeigen die Anker zurück auf die
   Startseite (praefix="/"). Texte wortwörtlich; Telefon/E-Mail nur aus
   data/contact ([EMAIL-PLATZHALTER] bleibt, bis eine echte Adresse vorliegt).
   Keine erfundenen Angaben: keine Anschrift, keine Öffnungszeiten, keine
   Social-Profile. [PRÜFEN]-Vermerke (Über Fixify, Notdienst, Jahreszahl)
   unverändert übernommen — Entscheidung liegt beim Auftraggeber. */

const VERTRAUEN = ['Unverbindlich', 'Kostenübersicht vor Arbeitsbeginn', 'Österreichweit'] as const

const SPALTE_FIXIFY = [
  ['Über Fixify', '#start'],
  ['Ablauf', '#ablauf'],
  ['Qualität', '#qualitaet'],
  ['Kontakt', '#kontakt-bereich'],
] as const

const SPALTE_SERVICE = [
  ['Alle Leistungen', '#leistungen'],
  ['Preisübersicht', '#preise'],
  ['Notdienst', '#anfrage'],
  ['FAQ', '#faq'],
] as const

export function Fussbereich({ praefix = '' }: { praefix?: string }) {
  const scope = useSektionMotion<HTMLElement>()
  return (
    <>
      {/* Zentrales Def-Bündel: Der Fussbereich steht auf JEDER Seite — die
          mehrfach genutzten Zeichnungen liegen hier einmal je Seite als
          <symbol>, alle Instanzen (auch frühere im DOM) nutzen <use> */}
      <IlluGDaecherlinieDef />
      <IlluGFigurWinkendDef />
      <IlluGTropfenDef />
      <IlluGWolkeDef />
      <IlluGFunkeDef />
      <IlluGUhrDef />
      <IlluGHoererDef />
      <IlluGSchraubenkopfDef />
      <IlluGHaekchenDef />
      <IlluGSchildHakenDef />
      <IlluGKlemmbrettHakenDef />
      {/* Der gezeichnete Übergang: die Dächerlinie sitzt mit ihren Traufen
          auf der Kante zum dunklen Band — auf allen drei Seiten, im echten
          Seitenverhältnis */}
      <div aria-hidden="true" className="-mb-1">
        <IlluGDaecherlinie className="mx-auto block w-full max-w-[64rem]" />
      </div>
      {/* Schluss-CTA — dunkles Band als plakatige Schlussklammer */}
      <section id="kontakt-bereich" ref={scope} className="band-dunkel sektion relative pb-24 lg:pb-32" data-surface="dark">
        <div className="illu-ebene" aria-hidden="true">
          <IlluGWolke className="absolute top-16 right-[10%] hidden w-14 lg:block" />
          <IlluGFunke className="absolute top-40 right-[24%] hidden w-5 xl:block" />
          {/* Der Schlusshorizont: die weiße Dächerlinie sitzt auf der
              Unterkante des Dunkelbands (Flächenwechsel zum Footer),
              die Figur steht daneben und grüßt: erledigt. */}
          <IlluGDaecherlinie className="absolute bottom-0 left-1/2 w-full max-w-[56rem] -translate-x-1/2" />
          <IlluGFigurWinkend className="absolute right-[6%] bottom-2 hidden w-28 lg:block" />
          <IlluGFigurWinkend className="absolute right-3 bottom-1 w-20 lg:hidden" />
          {/* Feierabend-Stillleben links: Koffer steht, eine schraubt noch */}
          <IlluGWerkzeugkastenOffen className="absolute bottom-2 left-[6%] hidden w-24 lg:block" />
          <IlluGFigurKniendZange className="absolute bottom-2 left-[14%] hidden w-28 min-[1360px]:block" />
        </div>
        <div className="wrap">
          <p className="randmarke">07 — Kontakt</p>
          <h2 className="font-display text-display-fluid mt-4 text-balance">
            Ihr Problem wartet nicht.
            <br />
            Starten Sie jetzt Ihre Anfrage.
          </h2>
          <p className="text-subheading mt-6 max-w-[34rem]">
            Ein paar Angaben genügen – einfach, sicher und unverbindlich.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-cta-gruppe="kontakt">
            <Knopf href={`${praefix}#anfrage`} pfeil data-cta="primaer" className="w-full sm:w-auto">
              Anfrage starten
            </Knopf>
            <Knopf href={TEL_HREF} variante="hell" data-cta="sekundaer" className="w-full sm:w-auto">
              <IconTelefon className="h-5 w-5" />
              Jetzt anrufen
            </Knopf>
          </div>
          <ul className="text-caption mt-6 flex flex-wrap gap-x-6 gap-y-1 font-bold">
            {VERTRAUEN.map((v) => (
              <li key={v}>
                <span aria-hidden="true">✓ </span>
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-ink">
        <div className="wrap grid gap-x-8 gap-y-10 py-14 min-[520px]:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="randmarke flex items-center gap-3">
              <span className="icon-kreis icon-kreis-orange h-9 w-9" aria-hidden="true">
                <IconTelefon className="h-4.5 w-4.5" />
              </span>
              Direkt erreichbar
            </p>
            <p className="mt-3">
              <a href={TEL_HREF} className="font-display text-heading inline-flex min-h-11 items-center">
                {TELEFON}
              </a>
            </p>
            <p>
              <a href={MAIL_HREF} className="inline-flex min-h-11 items-center font-bold break-all underline underline-offset-4">
                {EMAIL}
              </a>
            </p>
            <p className="text-caption mt-3 flex max-w-[24rem] items-start gap-3">
              <IlluGKuvert aria-hidden="true" className="mt-1 w-7 shrink-0" />
              <span>Telefon, Nachricht oder Formular – Sie erreichen immer dieselbe Stelle.</span>
            </p>
          </div>
          <nav aria-label="Fußnavigation Fixify">
            <p className="randmarke">Fixify</p>
            <ul className="mt-3">
              {SPALTE_FIXIFY.map(([label, ziel]) => (
                <li key={label}>
                  <a href={`${praefix}${ziel}`} className="inline-flex min-h-11 items-center font-bold underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Fußnavigation Service">
            <p className="randmarke flex items-center gap-2">
              Service
              <IlluGGluehbirne aria-hidden="true" className="h-5 w-4" />
            </p>
            <ul className="mt-3">
              {SPALTE_SERVICE.map(([label, ziel]) => (
                <li key={label}>
                  <a href={`${praefix}${ziel}`} className="inline-flex min-h-11 items-center font-bold underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Fußnavigation Unternehmen">
            <p className="randmarke">Unternehmen</p>
            <ul className="mt-3">
              <li>
                <a href="/impressum" className="inline-flex min-h-11 items-center font-bold underline-offset-4 hover:underline">
                  Impressum
                </a>
              </li>
              <li>
                <a href="/datenschutz" className="inline-flex min-h-11 items-center font-bold underline-offset-4 hover:underline">
                  Datenschutz
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="border-ink/25 border-t">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
            <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <a
                href={`${praefix}#start`}
                aria-label="Fixify, zum Seitenanfang"
                className="font-display text-heading-sm inline-flex min-h-11 items-center gap-1.5 lowercase"
              >
                fixify
                <IconWerkzeug className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <span className="text-caption max-w-[34rem]">
                Ihr Ansprechpartner für Reparatur, Montage und Notfälle in ganz Österreich.
              </span>
            </p>
            <p className="text-caption flex flex-wrap items-center gap-x-6 gap-y-1">
              <span>© 2026 Fixify. Alle Rechte vorbehalten.</span>
              <IlluGSchraubenkopf className="h-4 w-4" aria-hidden="true" />
              <span>Sicher · Transparent · Österreichweit</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
