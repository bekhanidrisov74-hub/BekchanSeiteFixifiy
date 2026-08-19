import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/* Sektionsrahmen: Randmarke (Eyebrow), kondensierte Überschrift, Vorspann.
   Rasterbreite 1200px, Sektionsabstand 80px (ab 1024px: 120px).
   `dunkel` schaltet auf das dunkle Band (Verlauf, weiße Schrift) und setzt
   data-surface="dark" — darüber wechselt der Fokusring auf Cyan. */

export function Sektion({
  id,
  randmarke,
  titel,
  lead,
  dunkel,
  className,
  children,
  ueberschriftEbene: H = 'h2',
}: {
  id?: string
  randmarke?: string
  titel?: string
  lead?: string
  dunkel?: boolean
  className?: string
  children?: ReactNode
  ueberschriftEbene?: 'h1' | 'h2' | 'h3'
}) {
  return (
    <section id={id} className={cn('sektion', dunkel && 'band-dunkel', className)} data-surface={dunkel ? 'dark' : undefined}>
      <div className="wrap">
        {(randmarke || titel || lead) && (
          <header className="mb-10 max-w-[52rem] lg:mb-16">
            {randmarke && <p className="randmarke">{randmarke}</p>}
            {titel && <H className={cn('font-display text-display-fluid mt-4 text-balance')}>{titel}</H>}
            {lead && <p className="text-subheading mt-6 max-w-[36rem]">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
