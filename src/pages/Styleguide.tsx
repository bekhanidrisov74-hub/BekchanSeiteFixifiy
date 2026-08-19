import type { ReactNode } from 'react'
import { SkipLink } from '@/components/SkipLink'
import { Knopf, TextLink } from '@/components/ui/Knopf'
import { TextFeld, AuswahlFeld, TextBereich } from '@/components/ui/Feld'
import { Karte } from '@/components/ui/Karte'
import { Sektion } from '@/components/ui/Sektion'
import { Aufklapper } from '@/components/ui/faq-pro'
import { GruppenMarker } from '@/components/ui/GruppenMarker'
import { IconKreis, IconWerkzeug, IconRohr, IconSchloss, IconTherme, IconTechnik } from '@/components/icons'
import { SERVICES, RICHTWERT_SPANNE, ZEIT_OPTIONEN, serviceHint } from '@/data/services'
import { FAQ_ITEMS } from '@/data/faq'
import { useReveal } from '@/lib/motion'

/* TODO-STYLEGUIDE: interne Bauteil-Schau (noindex), vor dem Livegang samt Route
   entfernen. Alle Texte sind echte Fixify-Texte aus CONTENT_SOURCE.md bzw. den
   Datendateien — kein Blindtext, keine erfundenen Beträge. */

/* ---- WCAG-Kontrast, im Code nachgerechnet statt abgeschrieben ---------------- */
const FARBEN = {
  canvas: '#F6F2EA',
  card: '#FCFAF4',
  ink: '#0A3338',
  inkHover: '#08292D',
  inkPress: '#062124',
  snow: '#FFFFFF',
  orange: '#F97316',
  orangeDeep: '#FF6B00',
  cyan: '#33C4D1',
  cyanDark: '#0B7D88',
  gradMid: '#124C54',
} as const

function luminanz(hex: string): number {
  const n = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function kontrast(a: string, b: string): number {
  const [l1, l2] = [luminanz(a), luminanz(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

function ratioText(a: string, b: string): string {
  return `${(Math.round(kontrast(a, b) * 100) / 100).toFixed(2).replace('.', ',')}:1`
}

type Kombi = {
  was: string
  fg: string
  bg: string
  soll: number
  regel: string
}

const KOMBIS: Kombi[] = [
  { was: 'Tinte auf Seitenfläche (Fließtext)', fg: FARBEN.ink, bg: FARBEN.canvas, soll: 4.5, regel: 'Standard der Seite' },
  { was: 'Tinte auf Kartenfläche (Fließtext)', fg: FARBEN.ink, bg: FARBEN.card, soll: 4.5, regel: 'Text in Karten' },
  { was: 'Tinte auf Weiß (Feldwert)', fg: FARBEN.ink, bg: FARBEN.snow, soll: 4.5, regel: 'Formularfelder' },
  { was: 'Tinte 70 % auf Weiß (Platzhalter)', fg: '#537074', bg: FARBEN.snow, soll: 4.5, regel: 'Platzhaltertext in Feldern' },
  { was: 'Weiß auf Tinte (sekundärer Knopf)', fg: FARBEN.snow, bg: FARBEN.ink, soll: 4.5, regel: 'dunkle Knöpfe, dunkle Bänder' },
  { was: 'Weiß auf Verlaufsmitte (dunkles Band)', fg: FARBEN.snow, bg: FARBEN.gradMid, soll: 4.5, regel: 'hellste Stelle des Verlaufs' },
  { was: 'Tinte auf Orange (Haupt-CTA)', fg: FARBEN.ink, bg: FARBEN.orange, soll: 4.5, regel: 'Kontrastregel 1' },
  { was: 'Tinte auf Orange-Variante (CTA-Hover)', fg: FARBEN.ink, bg: FARBEN.orangeDeep, soll: 4.5, regel: 'Hover des Haupt-CTA' },
  { was: 'Tinte auf Cyan (Gruppenmarker Technik)', fg: FARBEN.ink, bg: FARBEN.cyan, soll: 4.5, regel: 'Label im Cyan-Chip' },
  { was: 'cyanDark auf Kartenfläche (Akzenttext)', fg: FARBEN.cyanDark, bg: FARBEN.card, soll: 4.5, regel: 'Kontrastregel 4 — nur hier und auf Weiß' },
  { was: 'cyanDark auf Weiß (Akzenttext)', fg: FARBEN.cyanDark, bg: FARBEN.snow, soll: 4.5, regel: 'Kontrastregel 4' },
  { was: 'Fokusring Tinte auf Seitenfläche', fg: FARBEN.ink, bg: FARBEN.canvas, soll: 3, regel: 'Bedienelement-Kontrast' },
  { was: 'Fokusring Cyan auf Tinte (dunkles Band)', fg: FARBEN.cyan, bg: FARBEN.ink, soll: 3, regel: 'Fokus auf Dunkel' },
]

/* Kombinationen, die das System AUSSCHLIESST — mit dem Messwert als Beleg. */
const VERBOTENE: Kombi[] = [
  { was: 'Weiß auf Orange', fg: FARBEN.snow, bg: FARBEN.orange, soll: 4.5, regel: 'deshalb trägt der Haupt-CTA Tinte' },
  { was: 'Orange als Fläche auf Seitenfläche', fg: FARBEN.orange, bg: FARBEN.canvas, soll: 3, regel: 'deshalb 1px-Tintenrahmen an jedem Orange-Element (B2a)' },
  { was: 'Cyan als Fläche auf Seitenfläche', fg: FARBEN.cyan, bg: FARBEN.canvas, soll: 3, regel: 'deshalb 1px-Tintenrahmen an jeder Cyan-Kante (B2b)' },
  { was: 'cyanDark auf Seitenfläche (Lesegröße)', fg: FARBEN.cyanDark, bg: FARBEN.canvas, soll: 4.5, regel: 'nur auf Karte/Weiß erlaubt (B2c)' },
  { was: 'cyanDark auf dunklem Teal (Tinte)', fg: FARBEN.cyanDark, bg: FARBEN.ink, soll: 4.5, regel: 'auf Dunkel gar nicht (B2c)' },
  { was: 'Karte gegen Seitenfläche', fg: FARBEN.card, bg: FARBEN.canvas, soll: 3, regel: 'Karte liest sich NUR über Rahmen + Versatzschatten (B2d)' },
]

/* ---- Schau-Abschnitt --------------------------------------------------------- */
function Schau({ titel, hinweis, children }: { titel: string; hinweis?: string; children: ReactNode }) {
  return (
    <section className="border-ink/20 mt-16 border-t pt-12 first:mt-0 first:border-t-0 first:pt-0">
      <h2 className="font-display text-heading">{titel}</h2>
      {hinweis && <p className="mt-3 max-w-[42rem]">{hinweis}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Zustand({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-caption font-bold tracking-wide uppercase">{name}</p>
      {children}
    </div>
  )
}

/* ---- Härtetest-Proben --------------------------------------------------------
   data-htest markiert jede Probe für die programmatische Messung
   (Überlauf = scrollWidth > clientWidth) bei 375/390/1440 px. */
function Probe({
  id,
  stufe,
  klasse,
  text,
  schmal,
}: {
  id: string
  stufe: string
  klasse: string
  text: string
  schmal?: boolean
}) {
  return (
    <div className="mt-6">
      <p className="text-caption font-bold">{stufe}</p>
      <div
        data-htest={id}
        className={`border-ink/30 mt-2 overflow-hidden border border-dashed ${schmal ? 'max-w-[280px] [hyphens:auto]' : ''}`}
      >
        <span className={klasse}>{text}</span>
      </div>
    </div>
  )
}

const S1 = 'Haushaltsgeräte-Techniker'
const S2 = 'Verlässlich. Nachvollziehbar. Ohne Überraschungen.'

export function Styleguide() {
  const kopf = useReveal<HTMLElement>()

  return (
    <>
      <SkipLink />
      <main id="hauptinhalt">
        {/* Kopf — zugleich die Beispielanwendung des Bewegungskonzepts (B5):
            Reveal per gsap.set/gsap.to, gekapselt in prefers-reduced-motion. */}
        <header ref={kopf} className="wrap sektion">
          <p className="randmarke" data-reveal>
            Fixify Designsystem — interne Bauteil-Schau
          </p>
          <h1 className="font-display text-h1-fluid mt-4" data-reveal>
            Styleguide
          </h1>
          <p className="text-subheading mt-6 max-w-[38rem]" data-reveal>
            Alle Bausteine in allen Zuständen, mit echten Fixify-Texten. Diese Seite trägt
            noindex und wird vor dem Livegang entfernt.
          </p>
          <p className="mt-6" data-reveal>
            <TextLink href="/">Zurück zur Startseite</TextLink>
          </p>
        </header>

        <div className="wrap pb-24">
          {/* ---- 1 · Farben ---- */}
          <Schau
            titel="Farben und Kontrast"
            hinweis="Eine Tinte macht die Strukturarbeit. Orange und Cyan sind Fläche, Rahmen auf Dunkel und Zierform — nie Fließtext, nie Fokusring auf heller Fläche. Alle Werte hier werden im Code nachgerechnet, nicht abgeschrieben."
          >
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {(
                [
                  ['canvas', FARBEN.canvas, 'Seitenfläche'],
                  ['card', FARBEN.card, 'Kartenfläche'],
                  ['ink', FARBEN.ink, 'die einzige Tinte'],
                  ['snow', FARBEN.snow, 'auf Dunkel'],
                  ['orange', FARBEN.orange, 'Akzent, Haupt-CTA'],
                  ['orange-deep', FARBEN.orangeDeep, 'CTA-Hover'],
                  ['cyan', FARBEN.cyan, 'Technik-Gruppe'],
                  ['cyan-dark', FARBEN.cyanDark, 'Akzent als Text'],
                  ['ink-hover', FARBEN.inkHover, 'Knopf Hover'],
                  ['ink-press', FARBEN.inkPress, 'Knopf gedrückt'],
                  ['grad-mid', FARBEN.gradMid, 'Verlaufsmitte'],
                ] as const
              ).map(([token, hex, rolle]) => (
                <div key={token} className="listenzeile overflow-hidden">
                  <div className="border-ink h-16 border-b" style={{ background: hex }} />
                  <div className="p-3">
                    <p className="text-caption font-bold">{token}</p>
                    <p className="text-caption">{hex}</p>
                    <p className="text-caption">{rolle}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="mt-10 text-subheading font-bold">Nachgerechnet: erlaubte Kombinationen</h3>
            <div className="listenzeile mt-4 overflow-x-auto" role="region" aria-label="Tabelle: erlaubte Farbkombinationen" tabIndex={0}>
              <table className="w-full min-w-[40rem] text-left text-caption">
                <thead>
                  <tr className="border-ink border-b">
                    <th scope="col" className="p-3">Kombination</th>
                    <th scope="col" className="p-3">gemessen</th>
                    <th scope="col" className="p-3">Soll</th>
                    <th scope="col" className="p-3">Ergebnis</th>
                    <th scope="col" className="p-3">Verwendung</th>
                  </tr>
                </thead>
                <tbody>
                  {KOMBIS.map((k) => (
                    <tr key={k.was} className="haarlinie border-b last:border-b-0">
                      <td className="p-3 font-bold">{k.was}</td>
                      <td className="p-3">{ratioText(k.fg, k.bg)}</td>
                      <td className="p-3">{`${k.soll}:1`.replace('.', ',')}</td>
                      <td className="p-3">{kontrast(k.fg, k.bg) >= k.soll ? '✓ erfüllt' : '× verfehlt'}</td>
                      <td className="p-3">{k.regel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-10 text-subheading font-bold">Nachgerechnet: ausgeschlossene Kombinationen</h3>
            <div className="listenzeile mt-4 overflow-x-auto" role="region" aria-label="Tabelle: ausgeschlossene Farbkombinationen" tabIndex={0}>
              <table className="w-full min-w-[40rem] text-left text-caption">
                <thead>
                  <tr className="border-ink border-b">
                    <th scope="col" className="p-3">Kombination</th>
                    <th scope="col" className="p-3">gemessen</th>
                    <th scope="col" className="p-3">Soll wäre</th>
                    <th scope="col" className="p-3">Folge im System</th>
                  </tr>
                </thead>
                <tbody>
                  {VERBOTENE.map((k) => (
                    <tr key={k.was} className="haarlinie border-b last:border-b-0">
                      <td className="p-3 font-bold">{k.was}</td>
                      <td className="p-3">{ratioText(k.fg, k.bg)}</td>
                      <td className="p-3">{`${k.soll}:1`.replace('.', ',')}</td>
                      <td className="p-3">{k.regel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Schau>

          {/* ---- 2 · Typografie ---- */}
          <Schau
            titel="Typografie"
            hinweis="Antonio (Display, −0,03em in allen Größen, 0,8er-Zeilenhöhen in den Displaystufen, nie unter 20px) und Manrope (Body, nie unter Gewicht 600). Beide selbst gehostet, Subsets latin + latin-ext."
          >
            <div className="flex flex-col gap-8">
              <div>
                <p className="text-caption font-bold">display-xl · 180/144 — der 8×-Kennzahl vorbehalten</p>
                <p className="font-display text-display-xl mt-2">8×</p>
              </div>
              <div>
                <p className="text-caption font-bold">display fluid · 40 → 86</p>
                <p className="font-display text-display-fluid mt-2 text-balance">{S2}</p>
              </div>
              <div>
                <p className="text-caption font-bold">heading-lg · 56/62</p>
                <p className="font-display text-heading-lg mt-2">Richtpreise auf einen Blick</p>
              </div>
              <div>
                <p className="text-caption font-bold">heading · 32/38</p>
                <p className="font-display text-heading mt-2">So funktioniert Fixify</p>
              </div>
              <div>
                <p className="text-caption font-bold">heading-sm · 24/30</p>
                <p className="font-display text-heading-sm mt-2">{S1}</p>
              </div>
              <div>
                <p className="text-caption font-bold">subheading · 20/32</p>
                <p className="text-subheading mt-2 max-w-[38rem]">
                  Bei Fixify zählt nicht nur fachliches Können, sondern auch, dass Sie jederzeit
                  wissen, woran Sie sind.
                </p>
              </div>
              <div>
                <p className="text-caption font-bold">body · 18/28</p>
                <p className="mt-2 max-w-[38rem]">
                  Von der verstopften Leitung bis zur Montage: Sagen Sie uns kurz, worum es geht –
                  Fixify kümmert sich um den Rest.
                </p>
              </div>
              <div>
                <p className="text-caption font-bold">caption · 16</p>
                <p className="text-caption mt-2">
                  {RICHTWERT_SPANNE} pro Stunde — Fixify-Richtwerte zur Orientierung.
                </p>
              </div>
            </div>

            <h3 className="mt-12 text-subheading font-bold">Härtetest der Skala (deutsche Überschriften)</h3>
            <p className="mt-3 max-w-[42rem]">
              Gestrichelte Kante = Messrahmen. Läuft eine Zeile darüber hinaus, fällt die Stufe für
              diesen Inhalt durch. Gemessen wird programmatisch bei 375, 390 und 1440 px.
            </p>
            <Probe id="s2-display-fest" stufe="Verlässlich-Zeile in der festen 86px-Stufe" klasse="font-display text-display" text={S2} />
            <Probe id="s2-display-fluid" stufe="Verlässlich-Zeile in der fluiden Displaystufe (40 → 86)" klasse="font-display text-display-fluid" text={S2} />
            <Probe id="s1-display-fest" stufe="Haushaltsgeräte-Techniker in der festen 86px-Stufe" klasse="font-display text-display" text={S1} />
            <Probe id="s1-display-fluid" stufe="Haushaltsgeräte-Techniker in der fluiden Displaystufe" klasse="font-display text-display-fluid" text={S1} />
            <Probe id="s1-heading-lg" stufe="Haushaltsgeräte-Techniker in heading-lg fest (56) — reißt bei 375px" klasse="font-display text-heading-lg" text={S1} />
            <Probe id="s1-heading-lg-fluid" stufe="Haushaltsgeräte-Techniker in heading-lg fluid (44 → 56)" klasse="font-display text-heading-lg-fluid" text={S1} />
            <Probe id="s1-zelle" stufe="Haushaltsgeräte-Techniker in heading-sm (24) in einer 280px-Zelle" klasse="font-display text-heading-sm" text={S1} schmal />
            <Probe id="h1-fluid" stufe="H1-Zeile in der fluiden H1-Stufe (44 → 110)" klasse="font-display text-h1-fluid" text="Ein Ansprechpartner." />
          </Schau>

          {/* ---- 3 · Knöpfe ---- */}
          <Schau
            titel="Knöpfe"
            hinweis="Volle Pille, 1px Tintenrahmen als Teil des Tokens, kein Schatten. Der Haupt-CTA trägt Tinte auf Orange — Weiß fiele mit 2,80:1 durch. Neben jedem gefüllten Knopf steht im Einsatz ein Textlink."
          >
            <h3 className="text-subheading font-bold">Primär (Orange, Haupt-CTA)</h3>
            <div className="mt-4 flex flex-wrap items-end gap-x-10 gap-y-6">
              <Zustand name="Ruhe">
                <Knopf href="tel:+436608356548">Jetzt anrufen</Knopf>
              </Zustand>
              <Zustand name="Hover">
                <Knopf href="tel:+436608356548" data-zustand="hover">Jetzt anrufen</Knopf>
              </Zustand>
              <Zustand name="Fokus">
                <Knopf href="tel:+436608356548" data-zustand="fokus">Jetzt anrufen</Knopf>
              </Zustand>
              <Zustand name="Aktiv">
                <Knopf href="tel:+436608356548" data-zustand="aktiv">Jetzt anrufen</Knopf>
              </Zustand>
              <Zustand name="Deaktiviert">
                <Knopf disabled>Jetzt anrufen</Knopf>
              </Zustand>
              <Zustand name="Ladend">
                <Knopf ladend>Anfrage senden</Knopf>
              </Zustand>
            </div>

            <h3 className="mt-10 text-subheading font-bold">Sekundär (Tinte)</h3>
            <div className="mt-4 flex flex-wrap items-end gap-x-10 gap-y-6">
              <Zustand name="Ruhe">
                <Knopf variante="sekundaer" href="#anfrage" pfeil>Anfrage starten</Knopf>
              </Zustand>
              <Zustand name="Hover">
                <Knopf variante="sekundaer" href="#anfrage" pfeil data-zustand="hover">Anfrage starten</Knopf>
              </Zustand>
              <Zustand name="Fokus">
                <Knopf variante="sekundaer" href="#anfrage" pfeil data-zustand="fokus">Anfrage starten</Knopf>
              </Zustand>
              <Zustand name="Aktiv">
                <Knopf variante="sekundaer" href="#anfrage" pfeil data-zustand="aktiv">Anfrage starten</Knopf>
              </Zustand>
              <Zustand name="Deaktiviert">
                <Knopf variante="sekundaer" disabled pfeil>Anfrage starten</Knopf>
              </Zustand>
              <Zustand name="Ladend">
                <Knopf variante="sekundaer" ladend>Anfrage senden</Knopf>
              </Zustand>
            </div>

            <h3 className="mt-10 text-subheading font-bold">Textlink mit Pfeil (steht neben jedem gefüllten Knopf)</h3>
            <div className="mt-4 flex flex-wrap items-end gap-x-10 gap-y-6">
              <Zustand name="Ruhe">
                <TextLink href="#anfrage">Anliegen schildern</TextLink>
              </Zustand>
              <Zustand name="Hover">
                <TextLink href="#anfrage" data-zustand="hover">Anliegen schildern</TextLink>
              </Zustand>
              <Zustand name="Fokus">
                <TextLink href="#anfrage" data-zustand="fokus">Anliegen schildern</TextLink>
              </Zustand>
              <Zustand name="Ohne Pfeil">
                <TextLink href="#preise" pfeil={false}>Alle Richtpreise</TextLink>
              </Zustand>
            </div>
          </Schau>

          {/* ---- 4 · Formularfelder ---- */}
          <Schau
            titel="Formularfelder"
            hinweis="Pille, weiße Füllung, 16px Schrift, Trefferhöhe ≥ 48px. Label über dem Feld; Hilfetexte und Fehler stehen darunter — nie im Label. Der Fehlerzustand trägt drei Signale, keines davon nur Farbe: Rahmen 2px, !‑Plakette, Fehlertext in 16px/700."
          >
            <div className="grid max-w-[44rem] gap-8">
              <Zustand name="Ruhe (Platzhalter in 70% Tinte)">
                <TextFeld id="sg-plz" label="Postleitzahl" placeholder="z. B. 1010" inputMode="numeric" rahmenClassName="w-full" />
              </Zustand>
              <Zustand name="Fokus">
                <TextFeld id="sg-plz-fokus" label="Postleitzahl" placeholder="z. B. 1010" data-zustand="fokus" rahmenClassName="w-full" />
              </Zustand>
              <Zustand name="Ausgefüllt">
                <TextFeld id="sg-plz-voll" label="Postleitzahl" defaultValue="1010" rahmenClassName="w-full" />
              </Zustand>
              <Zustand name="Fehler (drei Signale, eingefrorener Wortlaut)">
                <TextFeld
                  id="sg-plz-fehler"
                  label="Postleitzahl"
                  placeholder="z. B. 1010"
                  fehler="Bitte geben Sie eine vierstellige Postleitzahl ein, z. B. 1010."
                  rahmenClassName="w-full"
                />
              </Zustand>
              <Zustand name="Deaktiviert">
                <TextFeld id="sg-plz-aus" label="Postleitzahl" placeholder="z. B. 1010" disabled rahmenClassName="w-full" />
              </Zustand>
              <Zustand name="Mit Hilfetext">
                <TextFeld
                  id="sg-kontakt"
                  label="E-Mail oder Telefon"
                  placeholder="name@beispiel.at"
                  hilfe="Eines von beidem genügt – damit wir uns bei Ihnen melden können."
                  rahmenClassName="w-full"
                />
              </Zustand>
              <Zustand name="Auswahl (eigenes Chevron in der Tinte)">
                <AuswahlFeld id="sg-leistung" label="Gewünschte Leistung" defaultValue="" rahmenClassName="w-full">
                  <option value="">Bitte auswählen</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </AuswahlFeld>
              </Zustand>
              <Zustand name="Auswahl mit dynamischem Richtwert-Hinweis (aus services.ts erzeugt)">
                <AuswahlFeld
                  id="sg-leistung-hinweis"
                  label="Gewünschte Leistung"
                  defaultValue="installateur"
                  hilfe={serviceHint(SERVICES[0])}
                  rahmenClassName="w-full"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </AuswahlFeld>
              </Zustand>
              <Zustand name="Auswahl im Fehlerzustand">
                <AuswahlFeld
                  id="sg-zeit-fehler"
                  label="Wann benötigen Sie Hilfe?"
                  defaultValue=""
                  fehler="Bitte wählen Sie aus, wann Sie Hilfe benötigen."
                  rahmenClassName="w-full"
                >
                  <option value="">Bitte auswählen</option>
                  {ZEIT_OPTIONEN.map((z) => (
                    <option key={z}>{z}</option>
                  ))}
                </AuswahlFeld>
              </Zustand>
              <Zustand name="Textbereich (die eine Pill-Ausnahme: 24px Radius)">
                <TextBereich
                  id="sg-anliegen"
                  label="Kurz zum Anliegen"
                  optional
                  placeholder={'Ein Satz genügt, z. B. „Abfluss in der Küche verstopft“.'}
                  rahmenClassName="w-full"
                />
              </Zustand>
            </div>
          </Schau>

          {/* ---- 5 · Karte ---- */}
          <Schau
            titel="Karte"
            hinweis="Das Karten-Token ist unteilbar: Füllung, 1px Tintenrahmen und 8px-Versatzschatten (Karte gegen Fläche sind 1,07:1 — ohne Rahmen und Schatten wäre sie unsichtbar). Serienelemente tragen stattdessen die Listenzeile: gleiche Füllung, Pflicht-Rahmen, kein Schatten."
          >
            <div className="grid items-start gap-10 lg:grid-cols-2">
              <Karte>
                <h3 className="font-display text-heading-sm">
                  Was geprüft wird, bevor jemand für uns tätig wird
                </h3>
                <ul className="mt-6 flex flex-col gap-3">
                  {['Gewerbeberechtigung', 'Qualifikationsnachweise', 'Haftpflichtversicherung'].map(
                    (punkt, i) => (
                      <li key={punkt} className="flex items-baseline gap-3">
                        <span className="font-display text-heading-sm" aria-hidden="true">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-bold">{punkt}</span>
                      </li>
                    ),
                  )}
                </ul>
                <p className="text-caption mt-6">
                  Rückmeldungen und Qualitätsstandards werden laufend berücksichtigt.
                </p>
              </Karte>
              <div className="flex flex-col gap-4">
                <p className="text-caption font-bold tracking-wide uppercase">Listenzeile (Serie, ohne Schatten)</p>
                {SERVICES.slice(0, 3).map((s) => (
                  <div key={s.id} className="listenzeile flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-6 py-4">
                    <span>
                      <span className="font-display text-heading-sm">{s.name}</span>{' '}
                      <span className="text-caption block">{s.subline}</span>
                    </span>
                    <span className="text-caption font-bold tabular-nums">{s.richtwert}/Std.</span>
                  </div>
                ))}
              </div>
            </div>
          </Schau>

          {/* ---- 6 · Aufklapper ---- */}
          <Schau
            titel="Aufklapper (FAQ)"
            hinweis="details/summary — ohne JavaScript bedienbar. Aufklapp-Zeichen + und −, Wortlaut und Reihenfolge der Fragen sind eingefroren."
          >
            <div className="flex max-w-[44rem] flex-col gap-4">
              <Aufklapper item={FAQ_ITEMS[0]} offen />
              <Aufklapper item={FAQ_ITEMS[1]} />
              <Aufklapper item={FAQ_ITEMS[2]} />
            </div>
          </Schau>

          {/* ---- 7 · Gruppenmarker und Chips ---- */}
          <Schau
            titel="Gruppenmarker und Chips"
            hinweis="Handwerk trägt Orange, Technik trägt Cyan — nur als Fläche, nie als Text. Die Gruppe läuft nie über Farbe allein: Label und Icon-Motiv (Werkzeug/Platine) tragen das Signal, in Graustufen erkennbar."
          >
            <div className="flex flex-wrap items-center gap-4">
              <GruppenMarker gruppe="handwerk" />
              <GruppenMarker gruppe="technik" />
              <span className="pille pille-papier">Auch kurzfristig</span>
            </div>
            <p className="text-caption mt-8 font-bold tracking-wide uppercase">Gegenprobe in Graustufen</p>
            <div className="mt-3 flex flex-wrap items-center gap-4 grayscale">
              <GruppenMarker gruppe="handwerk" />
              <GruppenMarker gruppe="technik" />
            </div>
          </Schau>

          {/* ---- 8 · Icons und Illustrationstechnik ---- */}
          <Schau
            titel="Icons und Illustrationstechnik"
            hinweis="Linien-Icons in gefüllten Kreisen (Kante immer mit Tintenrahmen). Illustrationen: handgezeichnet, flach, unschattiert, 1,5–2px Strich in einer Tinte, im Negativraum — nie innerhalb von Karten. Motive: Werkzeug, Rohr, Türschloss, Therme."
          >
            <div className="flex flex-wrap items-center gap-6">
              <IconKreis farbe="orange"><IconWerkzeug /></IconKreis>
              <IconKreis farbe="orange"><IconRohr /></IconKreis>
              <IconKreis farbe="orange"><IconSchloss /></IconKreis>
              <IconKreis farbe="cyan"><IconTherme /></IconKreis>
              <IconKreis farbe="cyan"><IconTechnik /></IconKreis>
            </div>
            <p className="text-caption mt-6 max-w-[42rem]">
              Freistehend im Negativraum (2px-Strich, ohne Kreis) — Vorgeschmack auf die
              Illustrationssprache:
            </p>
            <div className="text-ink mt-4 flex flex-wrap items-center gap-10">
              <IconWerkzeug className="h-16 w-16" strokeWidth={1.5} />
              <IconRohr className="h-16 w-16" strokeWidth={1.5} />
              <IconSchloss className="h-16 w-16" strokeWidth={1.5} />
              <IconTherme className="h-16 w-16" strokeWidth={1.5} />
            </div>
          </Schau>
        </div>

        {/* ---- 9 · Sektionsrahmen (Demo in Originalbreite) ---- */}
        <div className="border-ink/20 border-t">
          <Sektion
            randmarke="05 — Richtpreise"
            titel="Richtpreise auf einen Blick"
            lead="Fixify-Richtwerte zur Orientierung. Sie erhalten vor Arbeitsbeginn eine nachvollziehbare Kostenübersicht."
          >
            <p className="text-caption max-w-[42rem]">
              ↑ Der Sektionsrahmen: Randmarke, kondensierte Überschrift, Vorspann. Rasterbreite
              1200px, Sektionsabstand 80px (ab 1024px: 120px).
            </p>
          </Sektion>
        </div>

        {/* ---- 10 · Dunkles Band ---- */}
        <Sektion
          dunkel
          randmarke="Dunkles Band"
          titel="Ihr Problem wartet nicht."
          lead="Wechsel aus heller Fläche und dunklen Bändern — der Verlauf gehört nur hierher. Auf Dunkel: weiße Schrift, Cyan als Umriss-Akzent, Fokusring in Cyan."
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Knopf variante="primaer" href="#anfrage" pfeil>Anfrage starten</Knopf>
            <Knopf variante="hell" href="tel:+436608356548">Jetzt anrufen</Knopf>
            <TextLink href="#preise" className="text-snow">Alle Richtpreise</TextLink>
            <span className="pille border-cyan text-snow">✓ Österreichweit</span>
          </div>
          <p className="text-caption mt-8 max-w-[42rem]">
            Fokusprobe (Cyan-Ring, 6,45:1 auf Tinte):{' '}
            <a href="#hauptinhalt" data-zustand="fokus" className="font-bold text-snow underline">
              fokussierter Link auf Dunkel
            </a>
          </p>
        </Sektion>

        {/* ---- 11 · Bewegung ---- */}
        <div className="wrap pb-24">
          <Schau
            titel="Bewegung"
            hinweis="Das Konzept steht in docs/MOTION.md. Beispielanwendung: der Kopf dieser Seite tritt mit dem Einstands-Reveal an (opacity 0→1, y 24→0, 500 ms, power2.out, 80 ms Stagger) — Startzustände per gsap.set() in prefers-reduced-motion: no-preference, nie per CSS. Knöpfe quittieren Hover und Druck in 150 ms; der Lade-Kreisel steht bei reduzierter Bewegung still."
          >
            <p className="max-w-[42rem]">
              Bewegung erklärt Reihenfolge, bestätigt Interaktion, beweist eine Zahl — mehr nicht.
              Keine Dauerschleifen, kein Parallax: Das System ist plakathaft, Plakate hängen still.
            </p>
          </Schau>
        </div>
      </main>
    </>
  )
}
