import { GRUPPE_LABEL, type Gruppe } from '@/data/gruppen'
import { IconTechnik, IconWerkzeug } from '@/components/icons'
import { cn } from '@/lib/cn'

/* Gruppenmarker Handwerk/Technik. Die Gruppe läuft NIE über Farbe allein
   (WCAG 1.4.1): Farbfläche ist Verstärkung — das Signal tragen sichtbares
   Label UND je Gruppe ein eigenes Icon-Motiv (Werkzeug/Platine). In Graustufen
   bleibt die Zuordnung dadurch erkennbar. Kante mit Tintenrahmen (B2a/b). */
export function GruppenMarker({ gruppe, className }: { gruppe: Gruppe; className?: string }) {
  const Icon = gruppe === 'handwerk' ? IconWerkzeug : IconTechnik
  return (
    <span className={cn('pille', gruppe === 'handwerk' ? 'pille-orange' : 'pille-cyan', className)}>
      <Icon className="h-4.5 w-4.5" />
      {GRUPPE_LABEL[gruppe]}
    </span>
  )
}
