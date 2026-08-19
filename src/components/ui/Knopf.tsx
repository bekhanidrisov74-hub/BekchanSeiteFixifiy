import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

/* Knopf nach Textla: volle Pille, 1px Tintenrahmen als Teil des Tokens (B2a),
   KEIN Versatzschatten (der gehört nur gehobenen Karten). Der Haupt-CTA trägt
   Tinte auf Orange — Weiß fiele mit 2,80:1 durch (Kontrastregel 1). */

type Variante = 'primaer' | 'sekundaer' | 'hell'

const VARIANTE: Record<Variante, string> = {
  primaer: 'btn-primaer',
  sekundaer: 'btn-sekundaer',
  hell: 'btn-hell',
}

type Basis = {
  variante?: Variante
  /** Pfeil „→" am Ende — für Screenreader ausgeblendet (CONTENT_SOURCE A.4) */
  pfeil?: boolean
  ladend?: boolean
  className?: string
  children: ReactNode
  /** Nur für die statische Zustands-Schau im Styleguide */
  'data-zustand'?: 'hover' | 'fokus' | 'aktiv'
}

type AlsKnopf = Basis & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type AlsLink = Basis & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

export function Knopf(props: AlsKnopf | AlsLink) {
  const { variante = 'primaer', pfeil, ladend, className, children, ...rest } = props
  const klassen = cn('btn', VARIANTE[variante], className)
  const inhalt = (
    <>
      {children}
      {pfeil && <span aria-hidden="true">→</span>}
    </>
  )
  if (props.href !== undefined) {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={klassen} aria-busy={ladend || undefined}>
        {inhalt}
      </a>
    )
  }
  return (
    <button
      type="button"
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      className={klassen}
      aria-busy={ladend || undefined}
      disabled={(rest as ButtonHTMLAttributes<HTMLButtonElement>).disabled || ladend}
    >
      {inhalt}
    </button>
  )
}

/** Textlink mit Pfeil — der Partner jedes gefüllten Knopfs (Textla-Muster). */
export function TextLink({
  href,
  className,
  children,
  pfeil = true,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  pfeil?: boolean
  'data-zustand'?: 'hover' | 'fokus' | 'aktiv'
}) {
  return (
    <a {...rest} href={href} className={cn('textlink', className)}>
      {children}
      {pfeil && <span aria-hidden="true">→</span>}
    </a>
  )
}
