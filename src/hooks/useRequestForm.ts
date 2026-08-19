import { useEffect, useRef, useState } from 'react'
import { SERVICES, serviceHint } from '@/data/services'

export interface FormValues {
  service: string
  name: string
  plz: string
  kontakt: string
  zeit: string
  anliegen: string
}

/* Fehler-Keys = Feld-ids (Fokus-Ziel bei Fehlern) */
export type ErrorKey = 'leistung' | 'plz' | 'kontakt' | 'zeit'
export type Errors = Partial<Record<ErrorKey, string>>

const EMPTY: FormValues = { service: '', name: '', plz: '', kontakt: '', zeit: '', anliegen: '' }

function validate(v: FormValues): Errors {
  const e: Errors = {}
  if (!v.service) e.leistung = 'Bitte wählen Sie eine Leistung aus.'
  if (!/^\d{4}$/.test(v.plz.trim()))
    e.plz = 'Bitte geben Sie eine vierstellige Postleitzahl ein, z. B. 1010.'
  if (!v.kontakt.trim()) e.kontakt = 'Bitte geben Sie eine E-Mail-Adresse oder eine Telefonnummer an.'
  if (!v.zeit) e.zeit = 'Bitte wählen Sie aus, wann Sie Hilfe benötigen.'
  return e
}

/** Ereignis, mit dem eine Leistungszelle ihre Leistung ins Formular trägt.
    Bewusst ein Fensterereignis statt gemeinsamem Zustand: der Link bleibt ein
    echter Link auf `#anfrage` und funktioniert ohne JavaScript unverändert —
    die Vorbelegung ist reine Zugabe, keine Voraussetzung. */
export const LEISTUNG_EVENT = 'fixify:leistung'

export function waehleLeistung(id: string) {
  window.dispatchEvent(new CustomEvent(LEISTUNG_EVENT, { detail: id }))
}

export function useRequestForm() {
  const [values, setValues] = useState<FormValues>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [tried, setTried] = useState(false)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const set = (key: keyof FormValues, raw: string) => {
    const val = key === 'plz' ? raw.replace(/\D/g, '') : raw
    const next = { ...values, [key]: val }
    setValues(next)
    /* Validierung erst nach erstem Absendeversuch live */
    if (tried) setErrors(validate(next))
  }

  /* Vorbelegung aus dem Leistungsraster. `set` liegt in einer Ref, damit der einmal
     registrierte Zuhörer immer den aktuellen Zustand sieht statt den vom ersten
     Rendern — sonst würde eine bereits eingegebene PLZ beim Klick verschwinden. */
  const setRef = useRef(set)
  setRef.current = set
  useEffect(() => {
    const onWahl = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      if (SERVICES.some((s) => s.id === id)) setRef.current('service', id)
    }
    window.addEventListener(LEISTUNG_EVENT, onWahl)
    return () => window.removeEventListener(LEISTUNG_EVENT, onWahl)
  }, [])

  const filled = [values.service, values.plz, values.kontakt, values.zeit].filter(
    (v) => v.trim() !== '',
  ).length

  const selected = SERVICES.find((s) => s.id === values.service)
  const hint = selected ? serviceHint(selected) : ''

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (busy) return
    const errs = validate(values)
    setTried(true)
    setErrors(errs)
    const keys = Object.keys(errs) as ErrorKey[]
    if (keys.length) {
      /* Fokus ins erste Fehlerfeld nach dem Re-Render */
      requestAnimationFrame(() => document.getElementById(keys[0])?.focus())
      return
    }
    const hp = document.getElementById('fx-firma') as HTMLInputElement | null
    if (hp?.value) {
      /* Honeypot gefüllt → stiller Erfolg ohne Versand */
      setDone(true)
      return
    }
    setBusy(true)
    /* TODO-ENDPOINT: echten Versand hier anbinden — aktuell wie im Prototyp simuliert (~1,1 s) */
    timer.current = window.setTimeout(() => {
      setBusy(false)
      setDone(true)
    }, 1100)
  }

  const reset = () => {
    setValues(EMPTY)
    setErrors({})
    setTried(false)
    setDone(false)
    requestAnimationFrame(() => document.getElementById('leistung')?.focus())
  }

  return { values, set, errors, tried, busy, done, filled, hint, onSubmit, reset }
}
