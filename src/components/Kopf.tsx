import { useEffect, useRef, useState } from 'react'
import { TELEFON, TEL_HREF, EMAIL, MAIL_HREF } from '@/data/contact'
import { Knopf } from '@/components/ui/Knopf'
import { IconMenue, IconTelefon, IconWerkzeug, IconX } from '@/components/icons'
import { IlluGFlamme, IlluGFunke, IlluGHoerer, IlluGTropfen } from '@/components/illu-g'

/* Kopfzeile + Notfall-Leiste als EIN sticky-Block (Entscheidung Prompt 3):
   Die alte Seite hatte beides „dauerhaft sichtbar" übereinander — das bleibt,
   nur zusammengelegt, damit scroll-padding-top EINE messbare Größe hat.
   Gemessen wird per ResizeObserver (--kopf-hoehe auf <html>), nicht geschätzt:
   bei schmalen Viewports wird die Leiste durch Textumbruch höher (CLAUDE.md/Prompt 3).
   Texte wortwörtlich aus CONTENT_SOURCE A.2–A.4, Telefon nur aus data/contact. */

const NAV = [
  ['Leistungen', '#leistungen'],
  ['Ablauf', '#ablauf'],
  ['Qualität', '#qualitaet'],
  ['Richtpreise', '#preise'],
  ['FAQ', '#faq'],
  ['Kontakt', '#kontakt-bereich'],
] as const

export function Kopf({ praefix = '' }: { praefix?: string }) {
  const stickyRef = useRef<HTMLDivElement>(null)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [offen, setOffen] = useState(false)

  /* scroll-padding-top MESSEN: Höhe des gesamten sticky-Blocks als CSS-Variable.
     Ohne JS greift der statische Fallback in index.css (Maximalwert bei 320px). */
  useEffect(() => {
    const el = stickyRef.current
    if (!el) return
    const setzen = () => document.documentElement.style.setProperty('--kopf-hoehe', `${el.offsetHeight}px`)
    setzen()
    const ro = new ResizeObserver(setzen)
    ro.observe(el)
    return () => {
      ro.disconnect()
      document.documentElement.style.removeProperty('--kopf-hoehe')
    }
  }, [])

  /* Mobiles Menü — Verhalten eingefroren (Prompt 3): Fokus gefangen, Escape
     schließt, aria-expanded stimmt, Hintergrund nicht scrollbar solange offen. */
  useEffect(() => {
    if (!offen) return
    const panel = panelRef.current
    if (!panel) return
    const fokussierbar = () =>
      [...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')]
    fokussierbar()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOffen(false)
        return
      }
      if (e.key !== 'Tab') return
      const els = fokussierbar()
      const erste = els[0]
      const letzte = els[els.length - 1]
      if (e.shiftKey && document.activeElement === erste) {
        e.preventDefault()
        letzte.focus()
      } else if (!e.shiftKey && document.activeElement === letzte) {
        e.preventDefault()
        erste.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const overflowVorher = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflowVorher
      burgerRef.current?.focus()
    }
  }, [offen])

  return (
    <>
      <div ref={stickyRef} className="sticky top-0 z-40">
        <header className="border-b border-ink bg-canvas">
          <div className="wrap flex items-center justify-between gap-3 py-3">
            <a
              href={`${praefix}#start`}
              className="font-display text-heading-sm inline-flex min-h-11 items-center gap-1.5 lowercase"
            >
              fixify
              {/* Handschrift-Anker an der Wortmarke (wie der Vogel-Glyph der Referenz) */}
              <IconWerkzeug className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
            <nav aria-label="Hauptnavigation" className="hidden items-center gap-1 min-[980px]:flex">
              {NAV.map(([label, anker]) => (
                <a
                  key={anker}
                  href={`${praefix}${anker}`}
                  className="text-caption inline-flex min-h-11 items-center rounded-nav px-3 font-bold underline-offset-4 hover:underline"
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2" data-cta-gruppe="kopf">
              <a
                href={TEL_HREF}
                aria-label={`Fixify anrufen: ${TELEFON}`}
                data-cta="primaer"
                className="btn btn-primaer px-3.5 min-[980px]:px-6"
              >
                <IconTelefon className="h-5 w-5" />
                <span className="hidden min-[980px]:inline">{TELEFON}</span>
              </a>
              <Knopf
                href={`${praefix}#anfrage`}
                variante="sekundaer"
                data-cta="sekundaer"
                className="hidden min-[980px]:inline-flex"
              >
                Anfrage starten
              </Knopf>
              <button
                ref={burgerRef}
                type="button"
                aria-label="Menü"
                aria-expanded={offen}
                aria-controls={offen ? 'menue-panel' : undefined}
                onClick={() => setOffen(true)}
                className="listenzeile rounded-nav inline-flex h-12 w-12 cursor-pointer items-center justify-center min-[980px]:hidden"
              >
                <IconMenue />
              </button>
            </div>
          </div>
        </header>

        {/* Notfall-Leiste (A.3): die GESAMTE Leiste ist ein Telefon-Link, ≥44px.
            Dunkles Band statt Orange-Fläche: hebt sich von der hellen Kopfzeile
            und vom orangen Telefon-Knopf ab (Textla-Muster „helle Fläche /
            dunkle Bänder"); Fokusring darauf Cyan (data-surface). */}
        <div data-surface="dark" data-cta-gruppe="notfall" className="band-dunkel relative border-b border-ink">
          {/* Zeichen der Fixify-Welt in den leeren Randzonen der Leiste */}
          <div className="illu-ebene" aria-hidden="true">
            <IlluGTropfen className="absolute top-1/2 left-[6%] hidden w-4 -translate-y-1/2 lg:block" />
            <IlluGTropfen className="absolute top-1/2 left-[11%] hidden w-3 -translate-y-1/3 min-[1200px]:block" />
            <IlluGFlamme className="absolute top-1/2 left-[16%] hidden w-3.5 -translate-y-1/2 min-[1360px]:block" />
            <IlluGFunke className="absolute top-1/2 right-[5%] hidden w-4 -translate-y-1/2 lg:block" />
          </div>
          <a
            href={TEL_HREF}
            aria-label={`Fixify im Notfall anrufen: ${TELEFON}`}
            data-cta="primaer"
            className="text-caption flex min-h-11 items-center justify-center no-underline"
          >
            <span className="wrap flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-1.5 text-center">
              <span className="pille pille-orange py-0.5">Notfall?</span>
              <IlluGHoerer className="h-6 w-7" aria-hidden="true" />
              <span className="hidden min-[980px]:inline">
                Schlüsseldienst · Rohrreinigung · Strom &amp; Heizung — direkt anrufen:
              </span>
              <span className="min-[980px]:hidden">Direkt anrufen:</span>
              <span className="font-extrabold underline underline-offset-4">{TELEFON}</span>
            </span>
          </a>
        </div>
      </div>

      {/* Mobiles Menü (A.4) — nur gerendert solange offen: kein Off-Canvas-Parken,
          kein Überlaufrisiko, nichts zu verstecken. */}
      {offen && (
        <div
          ref={panelRef}
          id="menue-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Hauptnavigation"
          className="bg-canvas fixed inset-0 z-50 overflow-y-auto"
        >
          <div className="border-b border-ink">
            <div className="wrap flex items-center justify-between py-3">
              <span className="font-display text-heading-sm lowercase" aria-hidden="true">
                fixify
              </span>
              <button
                type="button"
                aria-label="Menü schließen"
                onClick={() => setOffen(false)}
                className="listenzeile rounded-nav inline-flex h-12 w-12 cursor-pointer items-center justify-center"
              >
                <IconX />
              </button>
            </div>
          </div>
          <div className="wrap pt-8 pb-12">
            <p className="randmarke">Navigation</p>
            <ul className="mt-4">
              {NAV.map(([label, anker], i) => (
                <li key={anker} className="border-b border-ink/25">
                  <a
                    href={`${praefix}${anker}`}
                    onClick={() => setOffen(false)}
                    className="flex items-baseline gap-4 py-3 no-underline"
                  >
                    <span className="text-caption w-8 font-bold" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-heading">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-10" data-cta-gruppe="menue">
              <p className="randmarke">Direkt erreichbar</p>
              <p className="mt-3">
                <a href={TEL_HREF} className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">
                  {TELEFON}
                </a>
              </p>
              <p>
                <a href={MAIL_HREF} className="inline-flex min-h-11 items-center font-bold break-all underline underline-offset-4">
                  {EMAIL}
                </a>
              </p>
              <p className="mt-6">
                <Knopf href={`${praefix}#anfrage`} pfeil data-cta="primaer" onClick={() => setOffen(false)}>
                  Anfrage starten
                </Knopf>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
