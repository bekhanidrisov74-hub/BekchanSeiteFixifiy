import { SkipLink } from '@/components/SkipLink'
import { Kopf } from '@/components/Kopf'
import { Hero } from '@/components/Hero'
import { Dock } from '@/components/Dock'

/* Startseite — die weiteren Sektionen (Vertrauensleiste, Raster, Ablauf, …)
   entstehen in den folgenden Prompts. */
export function Home() {
  return (
    <>
      <SkipLink />
      <Kopf />
      <main id="hauptinhalt">
        <Hero />
      </main>
      <Dock />
    </>
  )
}
