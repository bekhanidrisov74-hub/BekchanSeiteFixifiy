import { SkipLink } from '@/components/SkipLink'
import { Kopf } from '@/components/Kopf'
import { Hero } from '@/components/Hero'
import { Vertrauensleiste } from '@/components/Vertrauensleiste'
import { Leistungsraster } from '@/components/Leistungsraster'
import { Ablauf } from '@/components/Ablauf'
import { Qualitaet } from '@/components/Qualitaet'
import { Richtpreise } from '@/components/Richtpreise'
import { FaqSektion } from '@/components/FaqSektion'
import { Fussbereich } from '@/components/Fussbereich'
import { Dock } from '@/components/Dock'

/* Startseite — die weiteren Sektionen (Ablauf, Qualität, Preise, FAQ, Kontakt)
   entstehen in den folgenden Prompts. */
export function Home() {
  return (
    <>
      <SkipLink />
      <Kopf />
      <main id="hauptinhalt">
        <Hero />
        <Vertrauensleiste />
        <Leistungsraster />
        <Ablauf />
        <Qualitaet />
        <Richtpreise />
        <FaqSektion />
        <Fussbereich />
      </main>
      <Dock />
    </>
  )
}
