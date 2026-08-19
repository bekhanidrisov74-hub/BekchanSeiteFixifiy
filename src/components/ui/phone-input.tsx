import * as React from 'react'
import { cn } from '@/lib/cn'
import { IconChevron } from '@/components/icons'

/* PhoneInput — Verhalten 1:1 aus dem alten Projekt (Verhaltensreferenz Prompt 4),
   Gestaltung neu im Pillen-Feldstil. Regeln unverändert:
   - keine Flaggen-Emoji; Länder als Text mit Vorwahl (✓ → + − × bleiben erlaubt)
   - Österreich + Nachbarn, Österreich zuerst
   - natives <select> (auf Mobil besser als jedes Custom-Dropdown)
   - Validierung beratend (✓ bei plausibler Nummer), verbindlich bleibt „nicht leer" */

export interface PhoneCountry {
  code: string
  name: string
  phoneCode: string
  placeholder: string
  /** Ziffernbereich der nationalen Rufnummer ohne führende 0 */
  min: number
  max: number
}

/* Österreich zuerst, dann die Nachbarländer alphabetisch */
export const PHONE_COUNTRIES: PhoneCountry[] = [
  { code: 'AT', name: 'Österreich', phoneCode: '+43', placeholder: '664 1234567', min: 6, max: 13 },
  { code: 'DE', name: 'Deutschland', phoneCode: '+49', placeholder: '151 12345678', min: 6, max: 12 },
  { code: 'IT', name: 'Italien', phoneCode: '+39', placeholder: '312 345 6789', min: 9, max: 11 },
  { code: 'LI', name: 'Liechtenstein', phoneCode: '+423', placeholder: '660 123456', min: 7, max: 9 },
  { code: 'CH', name: 'Schweiz', phoneCode: '+41', placeholder: '78 123 45 67', min: 9, max: 9 },
  { code: 'SK', name: 'Slowakei', phoneCode: '+421', placeholder: '905 123 456', min: 9, max: 9 },
  { code: 'SI', name: 'Slowenien', phoneCode: '+386', placeholder: '31 234 567', min: 8, max: 8 },
  { code: 'CZ', name: 'Tschechien', phoneCode: '+420', placeholder: '601 123 456', min: 9, max: 9 },
  { code: 'HU', name: 'Ungarn', phoneCode: '+36', placeholder: '20 123 4567', min: 8, max: 9 },
]

/** Nur Ziffern; eine führende 0 ist die nationale Verkehrsausscheidungsziffer und
    entfällt hinter der Ländervorwahl (0664… → +43 664…). */
export function normalizeDigits(input: string) {
  return input.replace(/\D/g, '').replace(/^0+/, '')
}

/** Lesbare Gruppen: 3 + 3 + Rest */
export function formatNationalNumber(digits: string) {
  if (digits.length <= 3) return digits
  if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
}

export function isPlausiblePhone(digits: string, country: PhoneCountry) {
  return digits.length >= country.min && digits.length <= country.max
}

export interface PhoneInputProps {
  id?: string
  /** vollständiger Wert, z. B. „+43 664 123 4567" */
  value?: string
  onChange?: (value: string, formatted: string, countryCode: string, isValid: boolean) => void
  placeholder?: string
  className?: string
  disabled?: boolean
  defaultCountry?: string
  /** dezentes ✓, sobald die Nummer vollständig wirkt */
  showValidation?: boolean
  error?: boolean
  required?: boolean
  describedBy?: string
}

export function PhoneInput({
  id,
  value = '',
  onChange,
  placeholder,
  className,
  disabled = false,
  defaultCountry = 'AT',
  showValidation = true,
  error = false,
  required = false,
  describedBy,
}: PhoneInputProps) {
  const findCountry = (code: string) =>
    PHONE_COUNTRIES.find((c) => c.code === code) ?? PHONE_COUNTRIES[0]

  /* Vorwahl aus dem übergebenen Wert lesen — längste zuerst, damit +43 nicht +4 schlägt */
  const parse = (raw: string) => {
    const match = [...PHONE_COUNTRIES]
      .sort((a, b) => b.phoneCode.length - a.phoneCode.length)
      .find((c) => raw.startsWith(c.phoneCode))
    if (match) return { country: match, digits: normalizeDigits(raw.slice(match.phoneCode.length)) }
    return { country: findCountry(defaultCountry), digits: normalizeDigits(raw) }
  }

  const initial = parse(value)
  const [country, setCountry] = React.useState(initial.country)
  const [digits, setDigits] = React.useState(initial.digits)

  const valid = digits.length > 0 && isPlausiblePhone(digits, country)

  const emit = (nextDigits: string, nextCountry: PhoneCountry) => {
    const formatted = nextDigits
      ? `${nextCountry.phoneCode} ${formatNationalNumber(nextDigits)}`
      : ''
    onChange?.(
      nextDigits,
      formatted,
      nextCountry.code,
      nextDigits.length > 0 && isPlausiblePhone(nextDigits, nextCountry),
    )
  }

  const onCountry = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const next = findCountry(event.target.value)
    setCountry(next)
    emit(digits, next)
  }

  const onDigits = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = normalizeDigits(event.target.value).slice(0, country.max)
    setDigits(next)
    emit(next, country)
  }

  return (
    /* unter 520px gestapelt, darüber nebeneinander — sonst schneidet der
       geschlossene Select den Ländernamen ab */
    <div className={cn('flex w-full min-w-0 flex-col gap-2 min-[520px]:flex-row min-[520px]:gap-3', className)}>
      <span className="relative block shrink-0 min-[520px]:w-44">
        <select
          aria-label="Ländervorwahl"
          value={country.code}
          onChange={onCountry}
          disabled={disabled}
          className="feld tabular-nums"
        >
          {PHONE_COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.phoneCode} {c.name}
            </option>
          ))}
        </select>
        <IconChevron className="pointer-events-none absolute top-1/2 right-5 h-5 w-5 -translate-y-1/2" />
      </span>
      <span className="relative flex min-w-0 flex-1">
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required={required}
          disabled={disabled}
          value={formatNationalNumber(digits)}
          onChange={onDigits}
          placeholder={placeholder ?? country.placeholder}
          aria-invalid={error || undefined}
          aria-describedby={describedBy}
          className="feld pr-11 tabular-nums"
        />
        {showValidation && valid && (
          /* B2c: cyanDark als Text nur auf Karte/Weiß — hier auf weißer Feldfläche */
          <span
            aria-hidden="true"
            className="text-cyan-dark pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 font-extrabold"
          >
            ✓
          </span>
        )}
      </span>
    </div>
  )
}

PhoneInput.displayName = 'PhoneInput'
