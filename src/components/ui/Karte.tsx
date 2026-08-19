import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

/* Das Karten-Token ist UNTEILBAR (B2d / Kontrastregel 5): Füllung #FCFAF4 +
   1px Tintenrahmen + 8px-Versatzschatten. Karte gegen Fläche sind 1,07:1 —
   ohne Rahmen und Schatten wäre die Karte unsichtbar. Es gibt sie deshalb
   nur als Ganzes; wer eine schattenlose card-Fläche braucht (Serienelemente),
   nimmt .listenzeile — auch dort bleibt der Tintenrahmen Pflicht. */
export function Karte({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('karte p-6 sm:p-10', className)} {...rest} />
}
