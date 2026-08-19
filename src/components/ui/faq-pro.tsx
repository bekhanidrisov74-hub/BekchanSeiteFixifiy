import { cn } from '@/lib/cn'

/* Aufklapper für die FAQ — details/summary, dadurch ohne JavaScript bedienbar.
   Aufklapp-Zeichen + (geschlossen) und − (geöffnet) laufen über CSS-content,
   damit Server- und Client-HTML identisch bleiben (keine Hydration-Differenz).
   Die Such-/Filterlogik der FAQ-Sektion kommt in einem späteren Prompt dazu. */

export type FaqProItem = {
  id: string
  question: string
  answer: string
}

export function Aufklapper({
  item,
  offen,
  className,
}: {
  item: FaqProItem
  offen?: boolean
  className?: string
}) {
  return (
    <details className={cn('aufklapper', className)} open={offen}>
      <summary>
        <span>{item.question}</span>
        <span data-marke aria-hidden="true" />
      </summary>
      <div>
        <p className="max-w-[62ch]">{item.answer}</p>
      </div>
    </details>
  )
}
