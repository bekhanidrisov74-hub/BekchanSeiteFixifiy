import type { FaqProItem } from '@/components/ui/faq-pro'

/* Die 12 Fragen + Antworten wortwörtlich aus dem Prototyp — NICHT umformulieren.
   Nur diese Antworten dürfen ausführende Fachkräfte erwähnen.

   ÄA-2: Die REIHENFOLGE ist nach Einwandstärke geordnet, nicht mehr nach Alltag —
   zuerst die Einstiegshürde („Was kostet eine Anfrage?"), dann Tempo, dann Wer und
   Qualität, dann die Nachbetreuung, dann die Kostendetails, zuletzt Verfügbarkeit.
   Am Wortlaut wurde dabei kein Zeichen geändert. */
export const FAQ_ITEMS: FaqProItem[] = [
  {
    id: 'kosten-anfrage',
    question: 'Was kostet eine Anfrage?',
    answer:
      'Das Absenden Ihrer Anfrage ist unverbindlich. Die konkreten Kosten der Arbeit richten sich nach Aufwand, Arbeitszeit und Material und werden vor Arbeitsbeginn transparent dargestellt.',
  },
  {
    id: 'wie-schnell',
    question: 'Wie schnell ist jemand bei mir?',
    answer:
      'Das hängt von Ort, Leistung, Auslastung und Dringlichkeit ab. Bei der Anfrage geben Sie Ihren gewünschten Zeitraum an und erhalten anschließend die passende Terminmöglichkeit.',
  },
  {
    id: 'wer-fuehrt-aus',
    question: 'Wer führt die Arbeiten aus?',
    answer:
      'Die Ausführung übernehmen qualifizierte Fachkräfte, mit denen Fixify zusammenarbeitet. Ihre Ansprechperson bleibt in jedem Fall Fixify – von der ersten Anfrage bis nach Abschluss der Arbeiten. Sie müssen sich um nichts weiter kümmern.',
  },
  {
    id: 'qualitaet',
    question: 'Wie wird die Qualität sichergestellt?',
    answer:
      'Fixify prüft unter anderem Gewerbeberechtigung, Qualifikationsnachweise und Haftpflichtversicherung, bevor jemand für uns tätig wird. Rückmeldungen und Qualitätsstandards werden laufend berücksichtigt.',
  },
  {
    id: 'rueckfragen',
    question: 'An wen wende ich mich bei Rückfragen oder Problemen?',
    answer:
      'Immer an Fixify. Egal ob Terminverschiebung, Rückfrage zur Rechnung oder Nachbesserung – Sie brauchen nur eine Nummer. Alles Weitere klären wir intern.',
  },
  {
    id: 'unzufrieden',
    question: 'Was passiert, wenn ich mit der Leistung nicht zufrieden bin?',
    answer:
      'Kontaktieren Sie uns mit den Details zu Ihrem Auftrag. Wir nehmen Ihr Anliegen ernst, dokumentieren den Fall und unterstützen Sie bei der Klärung.',
  },
  {
    id: 'anfahrt',
    question: 'Was kostet die Anfahrt?',
    answer:
      'Anfahrt innerhalb Wiens: 19,90 € beim Schlüsseldienst, 39,90 € bei allen anderen Fixify-Leistungen. Für andere Bundesländer können abweichende Anfahrtskosten gelten.',
  },
  {
    id: 'kostenvoranschlag',
    question: 'Ist ein Kostenvoranschlag kostenpflichtig?',
    answer:
      'Für Konsument:innen ist ein Kostenvoranschlag grundsätzlich unentgeltlich, sofern nicht vorab ausdrücklich etwas anderes vereinbart wurde. Wird ein Kostenvoranschlag erstellt, ist er gegenüber Verbraucher:innen grundsätzlich auch verbindlich, sofern der ausführende Betrieb nicht ausdrücklich das Gegenteil erklärt. Diese Regelungen betreffen den ausführenden Fachbetrieb – Fixify stellt sie hier als Verbraucherinformation bereit.',
  },
  {
    id: 'zuschlaege',
    question: 'Fallen abends, am Wochenende oder an Feiertagen Zuschläge an?',
    answer:
      'Außerhalb üblicher Geschäftszeiten können zusätzliche Zuschläge anfallen. Diese werden vor Arbeitsbeginn transparent kommuniziert.',
  },
  {
    id: 'diagnose',
    question: 'Wird eine Diagnose oder Besichtigung extra verrechnet?',
    answer:
      'Je nach Leistung und Aufwand. Falls eine kostenpflichtige Diagnose oder Besichtigung erforderlich ist, wird der Preis vor Beginn der Leistung transparent kommuniziert.',
  },
  {
    id: 'notdienst',
    question: 'Gibt es einen Notdienst?',
    answer:
      'Für dringende Fälle können Sie „so bald wie möglich“ auswählen. Die Verfügbarkeit hängt von Berufsgruppe, Region und Zeitpunkt ab.',
  },
  {
    id: 'verfuegbarkeit',
    question: 'Ist Fixify in ganz Österreich verfügbar?',
    answer:
      'Fixify ist österreichweit ausgerichtet. Die konkrete Verfügbarkeit kann je nach Region und gewünschter Leistung variieren.',
  },
]
