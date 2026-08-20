import { RICHTWERT_SPANNE } from '@/data/services'
import { TEL_HREF } from '@/data/contact'
import { Knopf, TextLink } from '@/components/ui/Knopf'
import { Anfrage } from '@/components/Anfrage'
import { IconTelefon } from '@/components/icons'
import { SiphonSzeneDefMitLoop } from '@/components/illustrationen'
import { IlluGDaecherlinie, IlluGSiphonSzene, IlluGTropfen, IlluGWolke } from '@/components/illu-g'
import { useSektionMotion } from '@/lib/motion'

/* Hero (CONTENT_SOURCE B.2): links die Ansprache, rechts das Anfrageformular
   als gehobene Karte. Mobil steht das Formular VOR den Trust-Zeilen (Pflicht).
   Die Richtwert-Zeile rechnet RICHTWERT_SPANNE aus services.ts — nie abtippen.

   Bildsprache (Prompt 11): Die Techniker-Szene (Siphon) trägt die linke
   Spalte, Wolken bespielen den Himmel zwischen Headline und Karte, und am
   Sektionsfuß läuft die Wiener Dächerlinie als Horizont ÜBER die Kante zur
   dunklen Vertrauensleiste — die Formularkarte ragt in die Dächerzeile,
   bleibt innen aber unberührt. Bewegung: docs/MOTION.md (V1/V2 + Tropfen). */

const TRUST = [
  ['Geprüfte Qualität', 'Qualifiziert, versichert, nachweislich befugt.'],
  ['Klare Kosten', 'Kostenübersicht vor Arbeitsbeginn.'],
  ['Direkt erreichbar', 'Anrufen, schreiben oder Formular.'],
] as const

export function Hero() {
  const scope = useSektionMotion<HTMLElement>()
  return (
    <section id="start" ref={scope} className="relative">
      {/* Himmel-Vokabular im Negativraum — geclippt, nie über den Viewport hinaus */}
      <div className="illu-ebene" aria-hidden="true">
        <IlluGWolke className="absolute top-4 left-[50%] hidden w-16 lg:block" />
        <IlluGWolke className="absolute top-24 left-[44%] hidden w-9 lg:block" />
        <IlluGTropfen className="absolute top-6 right-5 h-7 lg:hidden" />
      </div>

      <div className="wrap pt-8 pb-0 lg:grid lg:grid-cols-[1fr_minmax(420px,31rem)] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:pt-14">
        <div>
          <p className="randmarke" data-reveal>
            01 — Anrufen · Schreiben · Formular. Alle drei Wege führen direkt zu uns.
          </p>
          <p className="text-caption mt-3 flex items-center gap-3 font-bold" data-reveal>
            <span className="bg-orange border-ink/0 inline-block h-0.5 w-8 border-y" aria-hidden="true"></span>
            Reparatur · Montage · Notfälle — in ganz Österreich
          </p>
          {/* Ab lg teilt sich der Hero die Breite mit der Formularkarte — die
              110px-Stufe passt dort nicht mehr einzeilig, deshalb eigener Deckel
              (Zeile „Ein Ansprechpartner." muss in die linke Spalte passen). */}
          <h1 className="font-display text-h1-fluid mt-5 text-balance lg:text-[clamp(3.25rem,5.2vw,4.75rem)]" data-reveal>
            Ein Ansprechpartner.
            <br />
            Für alles im Haus.
          </h1>
          <p className="mt-6 max-w-[34rem]" data-reveal>
            Von der verstopften Leitung bis zur Montage: Sagen Sie uns kurz, worum es geht – Fixify
            kümmert sich um den Rest.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row" data-cta-gruppe="hero" data-reveal>
            <Knopf href={TEL_HREF} data-cta="primaer" className="w-full sm:w-auto">
              <IconTelefon className="h-5 w-5" />
              Jetzt anrufen
            </Knopf>
            <Knopf href="#anfrage" variante="sekundaer" pfeil data-cta="sekundaer" className="w-full sm:w-auto">
              Anliegen schildern
            </Knopf>
          </div>
          {/* Richtwert-Zeile — GERECHNET aus services.ts */}
          <p className="text-caption mt-5 flex flex-wrap items-center gap-x-2 gap-y-1" data-reveal>
            <strong className="font-extrabold">{RICHTWERT_SPANNE} pro Stunde</strong>
            <span>— Fixify-Richtwerte zur Orientierung.</span>
            <TextLink href="#preise">Alle Richtpreise</TextLink>
          </p>
        </div>

        <div className="relative z-10 mt-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
          <Anfrage />
        </div>

        {/* Unten links: Tragbild (Szene im Negativraum, zur Karte ausgerichtet),
            darunter die Trust-Zeilen — mobil NACH dem Formular (Pflicht B.2);
            die Szene folgt mobil nach den Trusts, damit der Weg zum Formular
            kurz bleibt */}
        {/* lg:pb-24: die generierte Dächerlinie füllt ihren Streifen viel höher
            als die alte schmale Silhouette — ohne die Luft stünden die
            Trust-Zeilen in den Dachgiebeln */}
        <div className="lg:col-start-1 lg:row-start-2 lg:self-end lg:pb-24">
          {/* Szenen-Pfade einmal je Seite + Tropfen-Schleife; beide Instanzen
              darunter referenzieren sie per <use> */}
          <SiphonSzeneDefMitLoop />
          <div className="hidden lg:block" aria-hidden="true">
            <IlluGSiphonSzene className="w-[24rem] max-w-full" />
          </div>
          <ul className="mt-10 grid gap-4 min-[520px]:grid-cols-3 lg:mt-6">
            {TRUST.map(([titel, text]) => (
              <li key={titel} className="border-t-2 border-ink pt-3" data-reveal>
                <p className="text-caption font-extrabold">{titel}</p>
                <p className="text-caption mt-1">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex justify-center lg:hidden" aria-hidden="true">
            <IlluGSiphonSzene className="w-64 max-w-full" />
          </div>
        </div>
      </div>

      {/* Der gezeichnete Übergang: die Wiener Dächerlinie sitzt mit ihren
          Traufen auf der Kante zur dunklen Vertrauensleiste. Echtes
          Seitenverhältnis (endliches Panorama mit gezeichneten Enden) —
          ein fester Streifen mit slice-Beschnitt zeigte je nach
          Viewportbreite einen anderen Ausschnitt. */}
      <div aria-hidden="true" className="relative mt-8 -mb-1 lg:-mt-16">
        <IlluGDaecherlinie className="mx-auto block w-full max-w-[75rem]" />
      </div>
    </section>
  )
}
