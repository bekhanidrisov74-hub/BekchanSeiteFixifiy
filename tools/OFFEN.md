# tools/OFFEN.md — Stand der 13 Prüfskripte im Neubau

Die Skripte sind wortgleich aus dem alten Projekt übernommen (Vorgabe A5:
nicht inhaltlich anpassen — stattdessen behalten die neuen Sektionen die
erwarteten IDs `#leistung`, `#anfrage`, `#plz`, `#zeit`, `#preise`, `#faq`,
`#hauptinhalt` usw.). Alle laufen gegen den Production-Build
(`npm run build`, dann `vite preview` auf Port 4173/5199 — vorher laufende
Dev-/Preview-Server beenden, die Ports sind strict).

**Eng begrenzte Ausnahme von A5 (Freigabe Auftraggeber, 2026-08-20):** Eine
Prüfung, deren Ziel nachweislich fehlt (Element nicht im DOM), zählt als
`SKIP` statt das Skript mit Stacktrace zu beenden. Übersprungen wird NIE,
weil eine Prüfung fehlschlägt — nur bei fehlendem Ziel. Jedes betroffene
Skript endet mit der Zeile „N Prüfungen übersprungen: <Liste>".
**Bei der Abnahme muss dieser Zähler überall 0 sein.**

## Läuft jetzt schon vollständig

| Skript | Anmerkung |
|---|---|
| `_seriositaet.mjs` | Prüft dist-HTML + src-Quelltexte. Muss ab sofort in jeder Runde grün sein. |
| `_lighthouse.mjs` | Läuft gegen `/`. Aussagekräftig, sobald echte Sektionen da sind; startet aber jetzt schon. |

## Läuft, meldet aber erwartbare FAILs bis die Sektionen gebaut sind

| Skript | Blockiert durch |
|---|---|
| `_routestest.mjs` | Rechtsseiten sind bisher nur Platzhalter-Überschriften (A6) — die Prüfungen auf `Platzhalter — Inhalte folgen`, `[FIRMENWORTLAUT]` … sowie Footer-/Formular-Verlinkung schlagen fehl, bis Rechtsseiten-Inhalte und Fußbereich gebaut sind. Datei-, Title-, noindex- und Hydration-Prüfungen greifen jetzt schon. |
| `_overflowtest.mjs` | Läuft; endgültig aussagekräftig erst mit allen Sektionen. |
| `_ctatest.mjs` | Es gibt noch keine `data-cta-gruppe`-Handlungsgruppen. |
| `_erstblick.mjs` | Braucht den Hero (Leistungswörter, Richtwert, tel:-Ziel, `#anfrage`-Ziel im ersten Viewport). |
| `_seccmp.mjs` | Erzeugt Sektions-Screenshots; meldet MISS je fehlender Sektion. Zusätzlich referenziert die Proto-Seite `design_handoff/_preview.html` aus dem ALTEN Projekt (alte Gestaltung, bewusst nicht kopiert) — die Proto-Hälfte bleibt dauerhaft MISS. |

## Übersprungen (SKIP), bis die zugehörige Sektion existiert

Diese Skripte brachen früher ab; seit der A5-Ausnahme laufen sie vollständig
durch und melden die fehlenden Ziele als SKIP:

| Skript | Übersprungen, solange fehlt |
|---|---|
| `_a11ytest.mjs` | Preistabelle `#preise` (8 Strukturprüfungen), Dock. Axe über alle Routen läuft immer. |
| `_formtest.mjs` | Anfrageformular (`<form>`) — alle 7 Prüfblöcke. |
| `_reibungstest.mjs` | Anfrageformular + Leistungsraster `#leistungen`. |
| `_phonetest.mjs` | Formular mit Telefon-Umschalter, Kontaktfeld `#kontakt`. |
| `_faqtest.mjs` | FAQ-Sektion `#faq`. |
| `_hydrationtest.mjs` | Formular (`#leistung`, `[data-progress-bar]`), `#faq`. Der reine Hydration-Check läuft immer. |
| `_ctatest.mjs` | Sektionsabdeckung (`#leistungen` … `#ablauf`), Daumen-Test (Dock), Hero-Knöpfe. |
| `_routestest.mjs` | Footer-/Formular-Verlinkung, Klickweg ins Impressum, Header-Anker. |

## Merkposten

- `og-fixify.png` fehlt bewusst: Das alte OG-Bild trägt die alte Bildsprache und
  wird nicht kopiert. Vor dem Livegang neu erzeugen (1200×630, neue Gestaltung,
  eingebrannter Text aus CONTENT_SOURCE B.1); die Meta-Tags stehen schon.
- `/styleguide` ist temporär (noindex) und wird vor dem Livegang entfernt —
  die Skripte kennen die Route nicht, das ist in Ordnung.
- Zwei Erwartungswerte aus der ALTEN Palette stehen noch in den Skripten und
  werden unter dem neuen Design dauerhaft FAIL bleiben: `_a11ytest.mjs`
  erwartet den Fokusring in Gold `rgb(227, 173, 18)` (neu ist Teal `#0A3338`),
  `_faqtest.mjs` erwartet die Suchtreffer-Hervorhebung in Lime
  `rgb(216, 243, 106)`. Anpassung braucht eine Freigabe des Auftraggebers —
  sie fällt NICHT unter die A5-Ausnahme (die deckt nur die Skip-Mechanik).
