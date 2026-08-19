import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Klassen zusammenführen: clsx für Bedingungen, twMerge gegen Duplikate. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
