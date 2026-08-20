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

## Stand nach Prompts 3–10 (2026-08-20): SKIP-Zähler überall 0

Alle Sektionen existieren; der Gesamtlauf gegen den finalen Build meldet:
`_seriositaet` · `_overflowtest` · `_formtest` · `_reibungstest` ·
`_phonetest` · `_erstblick` · `_ctatest` · `_routestest` · `_hydrationtest`
**ALLE GRÜN, 0 übersprungen**. `_lighthouse`: mobil 99/100/100/100,
Desktop 100/100/100/100 (ein einzelner Desktop-SEO-91-Lauf war ein
flüchtiger robots.txt-Fetch-Fehler des Audits — robots.txt ist valide,
Wiederholung grün). **Nachtrag 2026-08-20 (Freigabe Auftraggeber):** Die zwei Palette-Sollwerte
wurden umgestellt (`_a11ytest`: Fokusring Gold → Tinte `#0A3338`; `_faqtest`:
mark Lime → Orange `#F97316`) — geändert wurde nur der erwartete WERT, nie die
Prüfung. Damit sind **alle Skripte komplett grün, SKIP-Zähler 0**.

Die Skip-Mechanik bleibt in den Skripten (Bedingung der A5-Ausnahme:
Abnahme nur bei Zähler 0 — aktuell erfüllt).

## Merkposten

- ~~`og-fixify.png` fehlt bewusst~~ **ERLEDIGT (2026-08-20):** neu erzeugt aus
  der eigenen Zeichensprache (1200×630, 45 KB, Wortmarke + Claim + Dächerlinie
  + Figur), liegt in `public/` und landet im Build.
- `/styleguide` ist temporär (noindex) und wird vor dem Livegang entfernt —
  die Skripte kennen die Route nicht, das ist in Ordnung.
- ~~Zwei Erwartungswerte aus der ALTEN Palette~~ **ERLEDIGT (2026-08-20):**
  Freigabe erteilt und umgesetzt — Fokusring-Soll jetzt Tinte `#0A3338`,
  mark-Soll Orange `#F97316` (nur Werte geändert, Prüfungen unverändert).
