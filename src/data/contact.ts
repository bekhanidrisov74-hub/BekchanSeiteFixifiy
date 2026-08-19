/* Zentrale Kontakt-Konstanten — an allen Stellen der Website wird nur hierauf zugegriffen. */

/** Anzeige in nationaler Schreibweise */
export const TELEFON = '0660 8356548'
/** Link im internationalen E.164-Format: funktioniert auch aus dem Ausland und in allen Apps */
export const TELEFON_E164 = '+436608356548'
export const TEL_HREF = `tel:${TELEFON_E164}`

/* TODO-EMAIL: echte Kontakt-E-Mail eintragen, dann verschwindet der Platzhalter überall */
export const EMAIL = '[EMAIL-PLATZHALTER]'
export const MAIL_HREF = `mailto:${EMAIL}`
