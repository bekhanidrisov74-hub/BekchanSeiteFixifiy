import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'
import { IconChevron } from '@/components/icons'

/* Formularfelder nach DESIGNRICHTUNG §3: volle Pille, weiße Füllung, 1px
   Tintenrahmen, 16px Schrift (iOS-Zoom-Grenze), Trefferhöhe ≥ 48px.
   Label ÜBER dem Feld (16px/700, „(optional)" in 600); Hilfetexte und Fehler
   stehen darunter — NIE im Label (eingefrorene Regel, CLAUDE.md 1.5).

   Fehlerzustand = drei Signale, keines davon nur Farbe (die Palette hat kein Rot):
   Rahmen 1px→2px + runde !‑Plakette + Fehlertext in 16px/700, mit role="alert",
   aria-describedby und aria-invalid verdrahtet. */

export type FeldRahmenProps = {
  id: string
  label: string
  optional?: boolean
  hilfe?: ReactNode
  fehler?: string
  /** Id des Fehlertexts — das Anfrageformular nutzt die eingefrorenen `err-*`-Ids */
  fehlerId?: string
  className?: string
}

function beschreibungIds({ id, hilfe, fehler, fehlerId }: Pick<FeldRahmenProps, 'id' | 'hilfe' | 'fehler' | 'fehlerId'>) {
  const ids = [hilfe ? `${id}-hilfe` : null, fehler ? (fehlerId ?? `${id}-fehler`) : null].filter(Boolean)
  return ids.length ? ids.join(' ') : undefined
}

function FeldRahmen({
  id,
  label,
  optional,
  hilfe,
  fehler,
  fehlerId,
  className,
  children,
}: FeldRahmenProps & { children: ReactNode }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-caption font-bold">
        {label}
        {optional && <span className="font-semibold"> (optional)</span>}
      </label>
      {children}
      {hilfe && (
        <p id={`${id}-hilfe`} className="text-caption text-ink">
          {hilfe}
        </p>
      )}
      {fehler && (
        <p id={fehlerId ?? `${id}-fehler`} role="alert" className="flex items-start gap-2 text-caption font-bold">
          <span className="plakette" aria-hidden="true">
            !
          </span>
          {fehler}
        </p>
      )}
    </div>
  )
}

type GemeinsameProps = Omit<FeldRahmenProps, 'className'> & {
  rahmenClassName?: string
  /** Nur für die statische Zustands-Schau im Styleguide */
  'data-zustand'?: 'fokus' | 'fehler'
}

export function TextFeld({
  id,
  label,
  optional,
  hilfe,
  fehler,
  fehlerId,
  rahmenClassName,
  className,
  ...rest
}: GemeinsameProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FeldRahmen id={id} label={label} optional={optional} hilfe={hilfe} fehler={fehler} fehlerId={fehlerId} className={rahmenClassName}>
      <input
        id={id}
        className={cn('feld', className)}
        aria-invalid={fehler ? true : undefined}
        aria-describedby={beschreibungIds({ id, hilfe, fehler, fehlerId })}
        {...rest}
      />
    </FeldRahmen>
  )
}

export function AuswahlFeld({
  id,
  label,
  optional,
  hilfe,
  fehler,
  fehlerId,
  rahmenClassName,
  className,
  children,
  ...rest
}: GemeinsameProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FeldRahmen id={id} label={label} optional={optional} hilfe={hilfe} fehler={fehler} fehlerId={fehlerId} className={rahmenClassName}>
      <span className="relative block">
        <select
          id={id}
          className={cn('feld', className)}
          aria-invalid={fehler ? true : undefined}
          aria-describedby={beschreibungIds({ id, hilfe, fehler, fehlerId })}
          {...rest}
        >
          {children}
        </select>
        {/* Eigenes Chevron in der Tinte (currentColor) — kein Hex, kein Bild-Asset */}
        <IconChevron className="pointer-events-none absolute top-1/2 right-5 h-5 w-5 -translate-y-1/2" />
      </span>
    </FeldRahmen>
  )
}

export function TextBereich({
  id,
  label,
  optional,
  hilfe,
  fehler,
  fehlerId,
  rahmenClassName,
  className,
  ...rest
}: GemeinsameProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FeldRahmen id={id} label={label} optional={optional} hilfe={hilfe} fehler={fehler} fehlerId={fehlerId} className={rahmenClassName}>
      <textarea
        id={id}
        className={cn('feld', className)}
        aria-invalid={fehler ? true : undefined}
        aria-describedby={beschreibungIds({ id, hilfe, fehler, fehlerId })}
        {...rest}
      />
    </FeldRahmen>
  )
}
