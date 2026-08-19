import { useEffect, useState } from 'react'
import { TEL_HREF } from '@/data/contact'
import { IconFormular, IconFrage, IconPreis, IconTelefon, IconWerkzeug } from '@/components/icons'

/* Dock (A.5): mitlaufender Schnellzugriff am unteren Rand — nur Startseite,
   nur unter 1024px (auf Desktop sind Anruf und Formularweg dauerhaft in der
   sticky Kopfzeile). Erscheint, sobald der Hero (#start) verlassen ist;
   solange versteckt ist es inert (nicht fokussierbar). Scroll-Update
   rAF-gedrosselt. Anrufen ist das einzige farbig geführte, primäre Element. */

export function Dock() {
  const [sichtbar, setSichtbar] = useState(false)

  useEffect(() => {
    let raf = 0
    const messen = () => {
      raf = 0
      const start = document.getElementById('start')
      /* „Hero verlassen": Unterkante von #start minus eine Handbreit.
         ponytail: 480px-Fallback, solange der Hero (Prompt 4) noch fehlt. */
      const schwelle = start ? start.offsetTop + start.offsetHeight - 80 : 480
      setSichtbar(window.innerWidth < 1024 && window.scrollY > schwelle)
    }
    const anstossen = () => {
      if (!raf) raf = requestAnimationFrame(messen)
    }
    messen()
    window.addEventListener('scroll', anstossen, { passive: true })
    window.addEventListener('resize', anstossen)
    return () => {
      window.removeEventListener('scroll', anstossen)
      window.removeEventListener('resize', anstossen)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <nav
      aria-label="Schnellzugriff"
      inert={!sichtbar || undefined}
      data-cta-gruppe="dock"
      className={`dock ${sichtbar ? 'dock-sichtbar' : 'dock-versteckt'}`}
    >
      <a href={TEL_HREF} aria-label="Fixify anrufen" data-cta="primaer" className="dock-item dock-item-anruf">
        <IconTelefon className="h-5 w-5" />
        <span>Anrufen</span>
      </a>
      <a href="#anfrage" data-cta="sekundaer" className="dock-item">
        <IconFormular className="h-5 w-5" />
        <span>Anfrage</span>
      </a>
      <a href="#leistungen" className="dock-item">
        <IconWerkzeug className="h-5 w-5" />
        <span>Leistungen</span>
      </a>
      <a href="#preise" className="dock-item">
        <IconPreis className="h-5 w-5" />
        <span>Richtpreise</span>
      </a>
      <a href="#faq" className="dock-item">
        <IconFrage className="h-5 w-5" />
        <span>FAQ</span>
      </a>
    </nav>
  )
}
