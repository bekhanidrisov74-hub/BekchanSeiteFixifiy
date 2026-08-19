import type { ReactNode, SVGProps } from 'react'
import { cn } from '@/lib/cn'

/* Linien-Icons in der Illustrationstechnik des Systems: flach, unschattiert,
   1,5–2px Strich in einer Tinte (currentColor), runde Linienenden.
   Motive: Werkzeug, Rohr, Türschloss, Therme — keine Kakteen, keine Emoji. */

type IconProps = SVGProps<SVGSVGElement>

function Basis({ className, children, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('h-6 w-6', className)}
      {...rest}
    >
      {children}
    </svg>
  )
}

/** Chevron für Auswahlfelder — eigenes Icon in der Tinte statt Browser-Pfeil */
export function IconChevron(props: IconProps) {
  return (
    <Basis {...props}>
      <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />
    </Basis>
  )
}

/** Werkzeug (Schraubenschlüssel) — Icon-Motiv der Gruppe Handwerk */
export function IconWerkzeug(props: IconProps) {
  return (
    <Basis {...props}>
      <path d="M14.2 6.3a3.6 3.6 0 0 1 4.6-4.1l-2.4 2.5.7 2.3 2.3.6 2.4-2.4a3.6 3.6 0 0 1-4.2 4.5L8.4 19a2 2 0 0 1-3.3-2.2z" />
      <path d="m5.6 15.5 3 3" />
    </Basis>
  )
}

/** Platine (Chip) — Icon-Motiv der Gruppe Technik */
export function IconTechnik(props: IconProps) {
  return (
    <Basis {...props}>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
      <path d="M10 10.5h4M10 13.5h2.5" />
      <path d="M9.5 6.5v-3M14.5 6.5v-3M9.5 20.5v-3M14.5 20.5v-3M6.5 9.5h-3M6.5 14.5h-3M20.5 9.5h-3M20.5 14.5h-3" />
    </Basis>
  )
}

/** Rohr mit Bogen */
export function IconRohr(props: IconProps) {
  return (
    <Basis {...props}>
      <path d="M3 8.5h6A6.5 6.5 0 0 1 15.5 15v6" />
      <path d="M3 12.5h6c1.4 0 2.5 1.1 2.5 2.5v6" />
      <path d="M3 6.5v8M9.5 21h8" />
    </Basis>
  )
}

/** Türschloss */
export function IconSchloss(props: IconProps) {
  return (
    <Basis {...props}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V7.4a3.5 3.5 0 0 1 7 0v3.1" />
      <path d="M12 14.5v2.5" />
    </Basis>
  )
}

/** Therme an der Wand */
export function IconTherme(props: IconProps) {
  return (
    <Basis {...props}>
      <rect x="6.5" y="2.5" width="11" height="15" rx="2.5" />
      <path d="M12 6.6c-1.5 1.7-2.3 2.8-2.3 4a2.3 2.3 0 0 0 4.6 0c0-1.2-.8-2.3-2.3-4z" />
      <path d="M9 17.5v3M15 17.5v3" />
    </Basis>
  )
}

/** Gefüllter Icon-Kreis (Textla-Muster: Linien-Icon in farbiger Kreisfläche,
    Kante immer mit Tintenrahmen — B2a/b). */
export function IconKreis({
  farbe = 'orange',
  className,
  children,
}: {
  farbe?: 'orange' | 'cyan'
  className?: string
  children: ReactNode
}) {
  return (
    <span className={cn('icon-kreis', farbe === 'orange' ? 'icon-kreis-orange' : 'icon-kreis-cyan', className)}>
      {children}
    </span>
  )
}
