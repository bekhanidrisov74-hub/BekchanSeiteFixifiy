# ABNAHME — Fixify Landingpage (Prompt 12, 2026-08-20)

Abnahme gegen den Build-Stand dieses Commits. Vollständige Abgleichtabelle:
[docs/abnahme-abgleich.md](abnahme-abgleich.md) · Verlauf: [FORTSCHRITT.md](FORTSCHRITT.md).

## 1 · Vollständigkeitsabgleich Inhalt

**403/403 Einträge wortgleich vorhanden** (CONTENT_SOURCE Teil A–E gegen den
gebauten Stand, inklusive aller dynamischen Zustände: Fehlersubmit,
Richtwert-Hinweis, Telefon-Modus mit 9 Ländern, Erfolgszustand, Filterzähler,
FAQ-Suche/Trefferzähler/Leerzustand, mobiles Menü, Meta-Daten aller drei
Routen). Besonders geprüft: alle 13 Leistungen (Name, Subline, Richtwert,
Anfahrt — in Raster UND Tabelle), alle 12 FAQ (Frage + Antwort zeichengenau),
die fünf Rechtstext-Absätze, alle vier Formular-Fehlermeldungen, alle
Knopfbeschriftungen.

**Dokumentierte Nicht-Übernahmen** (kein Fehler — Entscheidungen mit Quelle):

| Eintrag | Warum nicht wortgleich übernommen |
|---|---|
| B.2/B.7 Illustrations-Alt-Texte + Bildunterschriften | CONTENT_SOURCE selbst: „Nicht wortwörtlich übernehmbar … Entfällt das Bild ersatzlos, entfallen beide Texte mit." Die alten Bilder wurden nicht übernommen; die neue Bildsprache ist dekorativ (aria-hidden). Will der Auftraggeber die Bildunterschrift-AUSSAGEN zurück, ist das ein eigener Schritt. |
| B.5 Faktenzeile „schmale Zellen"-Variante (`Anfahrt {Wert}`) | Bewusst durchgehend die „breite" Form `Anfahrt Wien {Wert}` — der Wien-Bezug ist preisrechtlich relevant, die Zellen sind breit genug (Sektion 5). |
| A.5 Dock „Label / Tooltip" | Als sichtbare Mini-Labels umgesetzt (Tab-Bar), nicht als Tooltip — auf Touch gibt es keine Tooltips. Das spezifizierte aria-label „Fixify anrufen" ist gesetzt. |
| B.9 Reset-Zeichen `×` / Erfolgs-`✓` | Als Strichzeichnung (SVG in der Handschrift der Seite) statt Text-Glyphe; aria-Label bzw. role=status tragen die Semantik. Form und Bedeutung identisch. |
| B.1 theme-color | `#F6F2EA` statt `#073b3a` — die von CONTENT_SOURCE ausdrücklich vorgesehene einzige Meta-Änderung. |

## 2 · Prüfskripte (gegen den Abnahme-Build)

`npm run build` sauber; danach **ALLE GRÜN, 0 übersprungen**: `_seriositaet`
(37 o. B.) · `_a11ytest` (axe 0 Verstöße auf 3 Routen × 2 Breiten) ·
`_overflowtest` · `_formtest` · `_reibungstest` · `_phonetest` · `_faqtest` ·
`_erstblick` · `_ctatest` · `_routestest` · `_hydrationtest`.
`_lighthouse` (3 Läufe): **mobil 98/97/98, Desktop 100/100/100 — alle vier
Kategorien mobil und Desktop ≥ 95**, LCP mobil stabil 1,96 s, CLS 0.
`_seccmp.mjs` ist ein Screenshot-Werkzeug ohne grün/rot-Ausgang: die
dev-Sektionsbilder wurden erzeugt (shots/sec); MISS melden nur die Selektoren
der bewusst nicht kopierten Alt-Referenz (`design_handoff/_preview.html` und
das alte `main > div.wrap`-Layout) — dokumentierter Dauerzustand, kein Fehler.

## 3 · Handprüfungen (alle bestanden)

- **Ohne JavaScript**, alle drei Routen: alle Textproben je Sektion lesbar,
  nichts unsichtbar, auf `/` 45 Illustrationen sichtbar mit 0 ungezeichneten
  Strichen (plus je ~10 auf den Rechtsseiten — die frühere „56"-Zählung in
  FORTSCHRITT.md war die Summe über alle Routen), alle 13 Rasterzellen
  verlinken auf `#anfrage`.
- **prefers-reduced-motion: reduce:** Endzustände sofort, keine Bewegung, die
  Tropfen-Schleife steht.
- **Tastatur-Volldurchgang:** 70 Fokus-Stopps ohne Falle, Fokusring an jedem
  Stopp sichtbar (0 ohne), 0 Rücksprünge gegen die Dokumentreihenfolge;
  Aufklapper öffnet mit Enter; Menü fängt den Fokus und gibt ihn bei Escape an
  den Burger zurück.
- **320/375/390/768/1440 px:** kein horizontales Scrollen auf allen Routen.
- **Ankersprünge:** alle 8 Ziele auf allen 5 Breiten landen unter der
  Kopfzeile (gemessen, nicht geschätzt).
- **Lighthouse:** siehe Abschnitt 2 — mobil und Desktop alle vier Kategorien
  über 95.

## 4 · Baustellen-Reste

- `tools/OFFEN.md`: keine offenen Skript-Punkte, SKIP-Zähler überall 0. ✔
- `og-fixify.png`: liegt in `public/`, landet im Build (`dist/og-fixify.png`,
  50 KB), `og:image` zeigt darauf; alle vier eingebrannten Textzeilen aus
  B.1 enthalten (die vierte — „SICHER · TRANSPARENT · ÖSTERREICHWEIT" — wurde
  bei dieser Abnahme als fehlend gefunden und ergänzt). ✔
- `/styleguide`: Route, Seite und Prerender-Eintrag entfernt; `dist/styleguide/`
  existiert nicht mehr. Hinweis: Der Client-Router fällt bei unbekannten Pfaden
  auf die Startseite zurück — ein alter /styleguide-Link zeigt also künftig
  die Startseite bzw. den 404 des Hosts, je nach Hosting-Konfiguration. ✔
- **robots-Konsistenz (Bericht, nichts geändert):** Im NEUEN Projekt existiert
  keine Server-Header-Konfiguration (kein vercel.json, keine _headers-Datei) —
  es wird also KEIN `X-Robots-Tag: noindex` mehr gesetzt. Stand: `robots.txt`
  erlaubt alles (`Allow: /`); `/impressum` und `/datenschutz` tragen
  Meta-`noindex` (bis echte Rechtstexte da sind, siehe TODO-NOINDEX in
  tools/prerender.mjs); die Startseite ist indexierbar, SOBALD deployt wird.
  Wer die Vorschau-Phase geschützt halten will, muss den `X-Robots-Tag` beim
  Host selbst setzen — **Zeitpunkt und Freischaltung sind Entscheidung des
  Auftraggebers.**

## 5 · Bewegungsmodi am fertigen Build (GSAP als nachgeladener Chunk)

- **Mit Bewegung:** alle Selbstzeichnungen und Reveals laufen (0 offene
  Striche nach Scroll-Eintritt).
- **Ohne JavaScript:** alle Illustrationen sofort sichtbar, kein
  ungezeichneter Strich, kein unsichtbarer Text (siehe Abschnitt 3).
- **reduced-motion:** alles sofort im Endzustand, die eine Schleife steht.
- **Erfolgszustand vor dem Bewegungs-Chunk:** Motion-Chunk künstlich um 6 s
  verzögert, Formular sofort abgesendet — alle Erfolgszeilen sofort sichtbar;
  nach Chunk-Ankunft weiterhin sichtbar (Animation holt sauber nach, nichts
  bleibt auf opacity 0 hängen).

## 6 · Restliste — was NICHT grün ist (ehrlich)

Kein Prüfskript ist rot. Offen sind ausschließlich Inhalts- und
Betriebsentscheidungen, die nicht beim Bau liegen:

| # | Punkt | Warum offen | Aufwand nach Vorliegen |
|---|---|---|---|
| 1 | `[EMAIL-PLATZHALTER]` an 5 sichtbaren Stellen (Menü, Footer, Impressum, 2× Datenschutz) | Echte Adresse existiert nicht; nichts erfinden ist Regel | ~5 Min. (ein Wert in `src/data/contact.ts`) |
| 2 | Formular-Versand simuliert (`TODO-ENDPOINT` in `src/hooks/useRequestForm.ts`) — die Erfolgsmeldung ist bis dahin unwahr | Endpunkt/Empfängersystem ist Auftraggeber-Entscheidung | ~1–2 Std. inkl. Fehlerpfad + Datenschutz-Abschnitt 03/04 nachziehen |
| 3 | Impressum: alle Pflichtangaben `[…]`-Platzhalter | § 5 ECG / § 25 MedienG — Daten müssen vom Auftraggeber kommen | ~15 Min. eintragen; danach `noindex` der Rechtsseiten entfernen (TODO-NOINDEX) |
| 4 | Datenschutzerklärung: alle Inhalte Platzhalter | Hosting, Endpunkt, Verantwortlicher offen | folgt Punkten 2+3; juristische Prüfung extern |
| 5 | Indexierungs-Freischaltung (robots/X-Robots-Tag beim Host) | Ausdrücklich Auftraggeber-Entscheidung (siehe Abschnitt 4) | Minuten, hostabhängig |
| 6 | Station 04 „Sie bewerten uns" ohne Bewertungsweg | `[PRÜFEN]` in CONTENT_SOURCE: „nicht eigenmächtig entscheiden" — wortwörtlich übernommen | Textentscheidung; Umsetzung Minuten |
| 7 | Footer-Link „Über Fixify" → `#start` ohne Über-uns-Sektion | `[PRÜFEN]`, wortwörtlich übernommen | Umbenennen: Minuten; echte Sektion: eigener Prompt |
| 8 | Footer-Link „Notdienst" verspricht mehr als die FAQ-Antwort | `[PRÜFEN]`, wortwörtlich übernommen | Umbenennen: Minuten |
| 9 | Jahreszahl `© 2026` fest | Bewusste Entscheidung (deterministisches Prerender, wortwörtliche Quelle); jährlich anfassen oder beim Endpunkt-Einbau dynamisieren | Minuten |
| 10 | Schriftlizenz | Antonio + Manrope sind SIL Open Font License — **faktisch erledigt**, solange die Wahl bleibt | — |
| 11 | Handprüfung „echtes Telefon" (ruckelt nichts, wird nichts heiß) | Hier nicht prüfbar — beim Auftraggeber | — |
