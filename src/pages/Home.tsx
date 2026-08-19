import { SkipLink } from '@/components/SkipLink'
import { TextLink } from '@/components/ui/Knopf'

/* Platzhalter — die Sektionen der Startseite (Hero, Formular, Raster, …)
   entstehen in den folgenden Prompts. Hier steht nur das Minimum an
   Dokumentstruktur: Skip-Link, main-Landmark, genau ein h1. */
export function Home() {
  return (
    <>
      <SkipLink />
      <main id="hauptinhalt" className="wrap sektion">
        <p className="randmarke">Baustelle — die Sektionen folgen</p>
        <h1 className="font-display text-h1-fluid mt-6 text-balance">
          Ein Ansprechpartner. Für alles im Haus.
        </h1>
        <p className="mt-8 max-w-[36rem]">
          Diese Startseite wird gerade neu gestaltet. Die fertigen Bausteine des neuen
          Designsystems stehen im Styleguide.
        </p>
        <p className="mt-6">
          <TextLink href="/styleguide">Zum Styleguide</TextLink>
        </p>
      </main>
    </>
  )
}
