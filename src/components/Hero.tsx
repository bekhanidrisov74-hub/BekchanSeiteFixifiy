import { RICHTWERT_SPANNE } from '@/data/services'
import { TEL_HREF } from '@/data/contact'
import { Knopf, TextLink } from '@/components/ui/Knopf'
import { Anfrage } from '@/components/Anfrage'
import { IconTelefon } from '@/components/icons'

/* Hero (CONTENT_SOURCE B.2): links die Ansprache, rechts das Anfrageformular
   als gehobene Karte. Mobil steht das Formular VOR den Trust-Zeilen (Pflicht);
   auf Desktop rückt es per Grid in die rechte Spalte über beide Reihen.
   Die Richtwert-Zeile rechnet RICHTWERT_SPANNE aus services.ts — nie abtippen.
   Erstblick: Leistungswörter (Eyebrow), Preis-Spanne, tel:-Ziel ≥44px und
   #anfrage-Ziel müssen bei 375/390/1440 ohne Scrollen sichtbar sein — deshalb
   kompakter Sektionsauftakt (pt-8) statt vollem Sektionsabstand.
   Illustration und Bildunterschrift folgen mit der Bildsprache in Prompt 11. */

const TRUST = [
  ['Geprüfte Qualität', 'Qualifiziert, versichert, nachweislich befugt.'],
  ['Klare Kosten', 'Kostenübersicht vor Arbeitsbeginn.'],
  ['Direkt erreichbar', 'Anrufen, schreiben oder Formular.'],
] as const

export function Hero() {
  return (
    <section id="start" className="wrap pt-8 pb-16 lg:grid lg:grid-cols-[1fr_minmax(420px,31rem)] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:pt-14 lg:pb-24">
      <div>
        <p className="randmarke">01 — Anrufen · Schreiben · Formular. Alle drei Wege führen direkt zu uns.</p>
        <p className="text-caption mt-3 flex items-center gap-3 font-bold">
          <span className="bg-orange inline-block h-0.5 w-8 border-y border-ink/0" aria-hidden="true"></span>
          Reparatur · Montage · Notfälle — in ganz Österreich
        </p>
        {/* Ab lg teilt sich der Hero die Breite mit der Formularkarte — die
            110px-Stufe passt dort nicht mehr einzeilig, deshalb eigener Deckel
            (Zeile „Ein Ansprechpartner." muss in die linke Spalte passen). */}
        <h1 className="font-display text-h1-fluid mt-5 text-balance lg:text-[clamp(3.25rem,5.2vw,4.75rem)]">
          Ein Ansprechpartner.
          <br />
          Für alles im Haus.
        </h1>
        <p className="mt-6 max-w-[34rem]">
          Von der verstopften Leitung bis zur Montage: Sagen Sie uns kurz, worum es geht – Fixify
          kümmert sich um den Rest.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row" data-cta-gruppe="hero">
          <Knopf href={TEL_HREF} data-cta="primaer" className="w-full sm:w-auto">
            <IconTelefon className="h-5 w-5" />
            Jetzt anrufen
          </Knopf>
          <Knopf href="#anfrage" variante="sekundaer" pfeil data-cta="sekundaer" className="w-full sm:w-auto">
            Anliegen schildern
          </Knopf>
        </div>
        {/* Richtwert-Zeile — GERECHNET aus services.ts */}
        <p className="text-caption mt-5 flex flex-wrap items-center gap-x-2 gap-y-1">
          <strong className="font-extrabold">{RICHTWERT_SPANNE} pro Stunde</strong>
          <span>— Fixify-Richtwerte zur Orientierung.</span>
          <TextLink href="#preise">Alle Richtpreise</TextLink>
        </p>
      </div>

      <div className="mt-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
        <Anfrage />
      </div>

      {/* Trust-Zeilen — mobil NACH dem Formular (Pflicht aus B.2) */}
      <ul className="mt-10 grid gap-4 min-[520px]:grid-cols-3 lg:col-start-1 lg:row-start-2 lg:mt-14 lg:self-end">
        {TRUST.map(([titel, text]) => (
          <li key={titel} className="border-t-2 border-ink pt-3">
            <p className="text-caption font-extrabold">{titel}</p>
            <p className="text-caption mt-1">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
