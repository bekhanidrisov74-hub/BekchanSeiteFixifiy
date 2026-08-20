import type { ReactNode, Ref } from 'react'
import { cn } from '@/lib/cn'

/* Sektionsrahmen: Randmarke (Eyebrow), kondensierte Überschrift, Vorspann.
   Rasterbreite 1200px, Sektionsabstand 80px (ab 1024px: 120px).
   `dunkel` schaltet auf das dunkle Band (Verlauf, weiße Schrift) und setzt
   data-surface="dark" — darüber wechselt der Fokusring auf Cyan.
   `deko` legt Zeichnungen in die geclippte Illustrationsebene der Sektion;
   die Kopfzeilen tragen data-reveal für den Sektionseintritt (MOTION.md V2). */

export function Sektion({
  id,
  randmarke,
  titel,
  lead,
  dunkel,
  className,
  children,
  deko,
  ref,
  ueberschriftEbene: H = 'h2',
}: {
  id?: string
  randmarke?: string
  titel?: string
  lead?: string
  dunkel?: boolean
  className?: string
  children?: ReactNode
  deko?: ReactNode
  ref?: Ref<HTMLElement>
  ueberschriftEbene?: 'h1' | 'h2' | 'h3'
}) {
  return (
    <section
      id={id}
      ref={ref}
      className={cn('sektion relative', dunkel && 'band-dunkel', className)}
      data-surface={dunkel ? 'dark' : undefined}
    >
      {deko && (
        <div className="illu-ebene" aria-hidden="true">
          {deko}
        </div>
      )}
      <div className="wrap">
        {(randmarke || titel || lead) && (
          <header className="mb-10 max-w-[52rem] lg:mb-16">
            {randmarke && (
              <p className="randmarke" data-reveal>
                {randmarke}
              </p>
            )}
            {titel && (
              <H className={cn('font-display text-display-fluid mt-4 text-balance')} data-reveal>
                {titel}
              </H>
            )}
            {lead && (
              <p className="text-subheading mt-6 max-w-[36rem]" data-reveal>
                {lead}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
