import { SkipLink } from '@/components/SkipLink'
import { Kopf } from '@/components/Kopf'
import { Fussbereich } from '@/components/Fussbereich'
import { TextLink } from '@/components/ui/Knopf'

/* Platzhalter-Gerüst (A6) — die Abschnitte aus CONTENT_SOURCE Teil D folgen
   in einem späteren Prompt. Keine Datenschutztexte erfinden, auch keine „üblichen".
   Kopfzeile identisch zur Startseite, Anker zeigen zurück (Teil A); kein Dock. */
export function Datenschutz() {
  return (
    <>
      <SkipLink />
      <Kopf praefix="/" />
      <main id="hauptinhalt" className="wrap sektion">
        <p className="randmarke">Rechtliches — Datenschutz</p>
        {/* hyphens:auto — „Datenschutzerklärung" ist untrennbar und liefe bei 320px
            sonst 16px über (Härtetest-Fallback aus der DESIGNRICHTUNG) */}
        <h1 className="font-display text-display-fluid mt-6 [hyphens:auto]">Datenschutzerklärung</h1>
        <p className="mt-8 max-w-[36rem]">
          Platzhalter — die Inhalte dieser Seite werden in einem späteren Schritt aus
          CONTENT_SOURCE.md übernommen.
        </p>
        <p className="mt-6">
          <TextLink href="/">Zurück zur Startseite</TextLink>
        </p>
      </main>
      <Fussbereich praefix="/" />
    </>
  )
}
