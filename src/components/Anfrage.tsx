import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SERVICES, ZEIT_OPTIONEN } from '@/data/services'
import { TELEFON, TEL_HREF } from '@/data/contact'
import { useRequestForm } from '@/hooks/useRequestForm'
import { AuswahlFeld, TextBereich, TextFeld } from '@/components/ui/Feld'
import { PhoneInput } from '@/components/ui/phone-input'
import { Knopf } from '@/components/ui/Knopf'
import { IconTelefon } from '@/components/icons'
import { cn } from '@/lib/cn'

/* Anfrageformular (CONTENT_SOURCE B.3) — Verhalten Zeichen für Zeichen aus dem
   alten Projekt (useRequestForm), Gestaltung neu: gehobene Karte im Hero,
   Pillen-Felder, Fehlerzustand = Rahmen 2px + !‑Plakette + Fehlertext.
   Eingefroren: 4 Pflichtfelder, einstufig, Validierung erst nach erstem
   Absendeversuch, err-*-Ids, Fokus ins erste Fehlerfeld, Erfolg ersetzt das
   Formular (role=status), Honeypot fx-firma, PLZ vor Name, Zeit nie vorbelegt. */

export function Anfrage() {
  const f = useRequestForm()
  const [modus, setModus] = useState<'email' | 'telefon'>('email')
  const erfolgRef = useRef<HTMLDivElement>(null)

  /* Erfolgsmoment (MOTION.md V5): das Häkchen zeichnet sich einmal, die Zeilen
     treten gestaffelt an. Nur ohne reduced-motion; ohne JS steht der Zustand
     ohnehin nie (Versand braucht JS). Während der EINGABE bewegt sich nichts. */
  useGSAP(
    () => {
      if (!f.done) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const karte = erfolgRef.current
        if (!karte) return
        const haken = karte.querySelector<SVGPathElement>('[data-erfolgs-haken]')
        const zeilen = karte.querySelectorAll('[data-erfolg-zeile]')
        const tl = gsap.timeline()
        if (haken) {
          const laenge = haken.getTotalLength()
          gsap.set(haken, { strokeDasharray: laenge, strokeDashoffset: laenge })
          tl.to(haken, { strokeDashoffset: 0, duration: 0.4, ease: 'power1.inOut' })
        }
        gsap.set(zeilen, { opacity: 0, y: 16 })
        tl.to(zeilen, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, 0.15)
      })
    },
    { dependencies: [f.done] },
  )

  /* Beim Wechsel nur verwerfen, was im anderen Modus nicht mehr passt */
  const wechsleModus = (next: 'email' | 'telefon') => {
    if (next === modus) return
    const wert = f.values.kontakt
    if (next === 'telefon' && wert.includes('@')) f.set('kontakt', '')
    if (next === 'email' && wert.trim().startsWith('+')) f.set('kontakt', '')
    setModus(next)
  }

  if (f.done) {
    return (
      <div id="anfrage" data-success role="status" ref={erfolgRef} className="karte p-6 sm:p-10">
        <span className="icon-kreis icon-kreis-orange" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
          >
            <path data-erfolgs-haken d="M4.5,13 l5,5 L19.5,6.5" />
          </svg>
        </span>
        <h2 className="font-display text-heading mt-6" data-erfolg-zeile>
          Danke! Ihre Anfrage ist eingegangen.
        </h2>
        <p className="mt-3" data-erfolg-zeile>
          Wir melden uns über die angegebene Kontaktmöglichkeit.
        </p>
        <p className="mt-5 font-extrabold" data-erfolg-zeile>
          Dringend?{' '}
          <a href={TEL_HREF} className="inline-flex min-h-11 items-center underline underline-offset-4">
            {TELEFON}
          </a>
        </p>
        <p className="mt-4" data-erfolg-zeile>
          <Knopf variante="sekundaer" onClick={f.reset}>
            Weitere Anfrage senden
          </Knopf>
        </p>
      </div>
    )
  }

  return (
    <form id="anfrage" noValidate onSubmit={f.onSubmit} className="karte overflow-hidden">
      {/* Kopf des Formblatts */}
      <div className="border-b border-ink flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-6 py-4 sm:px-10">
        <span className="randmarke">Anfrage — Formblatt</span>
        <span className="text-caption">Ein Schritt, vier Angaben</span>
      </div>
      <div className="p-6 sm:p-10 sm:pt-8">
        <p className="text-caption">
          Beschreiben Sie kurz Ihr Anliegen. Wir melden uns mit Terminvorschlag und Kostenrahmen
          zurück – vor Arbeitsbeginn erhalten Sie eine nachvollziehbare Kostenübersicht.
        </p>
        <div className="mt-6 grid gap-5">
          <div className="grid gap-2">
            <AuswahlFeld
              id="leistung"
              label="Gewünschte Leistung"
              required
              value={f.values.service}
              onChange={(e) => f.set('service', e.target.value)}
              fehler={f.errors.leistung}
              fehlerId="err-leistung"
            >
              <option value="">Bitte auswählen</option>
              {SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </AuswahlFeld>
            {/* Dynamischer Richtwert-Hinweis — höflich vorlesende Region */}
            <div aria-live="polite">
              {f.hint && (
                <p className="listenzeile text-caption mt-1 px-4 py-3">{f.hint}</p>
              )}
            </div>
          </div>

          {/* Pflicht vor Kür: PLZ steht bewusst VOR dem optionalen Namen */}
          <div className="grid content-start gap-5 min-[520px]:grid-cols-2">
            <TextFeld
              id="plz"
              label="Postleitzahl"
              required
              type="text"
              inputMode="numeric"
              maxLength={4}
              placeholder="z. B. 1010"
              autoComplete="postal-code"
              value={f.values.plz}
              onChange={(e) => f.set('plz', e.target.value)}
              fehler={f.errors.plz}
              fehlerId="err-plz"
              rahmenClassName="content-start"
            />
            <TextFeld
              id="name"
              label="Ihr Name"
              optional
              type="text"
              maxLength={80}
              autoComplete="name"
              placeholder="Max Mustermann"
              value={f.values.name}
              onChange={(e) => f.set('name', e.target.value)}
              rahmenClassName="content-start"
            />
          </div>

          {/* Kontakt: E-Mail ODER Telefon — die Umschaltung ändert nur die Eingabehilfe */}
          <div className="flex flex-col gap-2">
            <label htmlFor="kontakt" className="text-caption font-bold">
              E-Mail oder Telefon
            </label>
            <div role="group" aria-label="Kontaktweg wählen" className="flex rounded-pille border border-ink p-1">
              {(['email', 'telefon'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={modus === m}
                  onClick={() => wechsleModus(m)}
                  className={cn(
                    'text-caption min-h-11 flex-1 cursor-pointer rounded-pille font-bold transition-colors duration-150',
                    modus === m ? 'bg-ink text-snow' : 'text-ink',
                  )}
                >
                  {m === 'email' ? 'E-Mail' : 'Telefon'}
                </button>
              ))}
            </div>
            {modus === 'email' ? (
              <input
                id="kontakt"
                type="text"
                inputMode="email"
                autoComplete="email"
                required
                placeholder="name@beispiel.at"
                value={f.values.kontakt}
                onChange={(e) => f.set('kontakt', e.target.value)}
                aria-invalid={f.errors.kontakt ? true : undefined}
                aria-describedby={cn('kontakt-hilfe', f.errors.kontakt && 'err-kontakt')}
                className="feld"
              />
            ) : (
              <PhoneInput
                id="kontakt"
                required
                value={f.values.kontakt}
                error={!!f.errors.kontakt}
                describedBy={cn('kontakt-hilfe', f.errors.kontakt && 'err-kontakt')}
                onChange={(_digits, formatted) => f.set('kontakt', formatted)}
              />
            )}
            {f.errors.kontakt && (
              <p id="err-kontakt" role="alert" className="text-caption flex items-start gap-2 font-bold">
                <span className="plakette" aria-hidden="true">
                  !
                </span>
                {f.errors.kontakt}
              </p>
            )}
            <p id="kontakt-hilfe" className="text-caption">
              Eines von beidem genügt – damit wir uns bei Ihnen melden können.
            </p>
          </div>

          <AuswahlFeld
            id="zeit"
            label="Wann benötigen Sie Hilfe?"
            required
            value={f.values.zeit}
            onChange={(e) => f.set('zeit', e.target.value)}
            fehler={f.errors.zeit}
            fehlerId="err-zeit"
          >
            <option value="">Bitte auswählen</option>
            {ZEIT_OPTIONEN.map((z) => (
              <option key={z} value={z}>
                {z}
              </option>
            ))}
          </AuswahlFeld>

          <TextBereich
            id="anliegen"
            label="Kurz zum Anliegen"
            optional
            rows={3}
            placeholder="Ein Satz genügt, z. B. „Abfluss in der Küche verstopft“."
            value={f.values.anliegen}
            onChange={(e) => f.set('anliegen', e.target.value)}
          />

          {/* Honeypot — muss leer bleiben (sr-only, für Menschen unsichtbar) */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="fx-firma">Firma</label>
            <input id="fx-firma" name="firma" type="text" tabIndex={-1} autoComplete="off" />
          </div>
        </div>

        {/* Fortschritt */}
        <div className="mt-6">
          <div className="h-2.5 overflow-hidden rounded-pille border border-ink bg-snow">
            <div
              data-progress-bar
              className="fortschritt-balken bg-orange h-full"
              style={{ width: `${(f.filled / 4) * 100}%` }}
            ></div>
          </div>
          <p className="randmarke mt-2 text-[0.8125rem]">{f.filled} von 4 Angaben ausgefüllt</p>
        </div>

        {/* Vertrauenssignale — VOR dem Knopf, in Lesegröße */}
        <p data-vertrauen className="text-caption mt-5 mb-3 flex flex-wrap gap-x-5 gap-y-1 font-bold">
          <span>✓ Unverbindlich</span>
          <span>✓ Kostenübersicht vorab</span>
          <span>✓ Kostenlos anfragen</span>
        </p>

        <div data-cta-gruppe="formular">
          <Knopf type="submit" pfeil className="w-full" data-cta="primaer" ladend={f.busy}>
            Anfrage senden
          </Knopf>
          <p className="text-caption mt-3">
            Wie wir Ihre Daten verarbeiten, steht in der{' '}
            <a href="/datenschutz" className="font-bold underline underline-offset-4">
              Datenschutzerklärung
            </a>
            .
          </p>
          {/* Der gleichwertige Telefonweg — bewusst NACH dem Knopf */}
          <p className="border-ink/25 text-caption mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-4 font-bold">
            Lieber direkt sprechen?{' '}
            <a
              href={TEL_HREF}
              data-cta="sekundaer"
              className="inline-flex min-h-11 items-center gap-2 font-extrabold underline underline-offset-4"
            >
              <IconTelefon className="h-5 w-5" />
              {TELEFON}
            </a>
          </p>
        </div>
      </div>
    </form>
  )
}
