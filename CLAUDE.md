# CLAUDE.md — Fixify Landingpage (Neubau, neues Design)

> **Diese Datei kommt beim Neubau als `CLAUDE.md` ins Wurzelverzeichnis des neuen Projekts.**
> Sie ist die Regeldatei. Sie beschreibt, was **nicht** verhandelbar ist. Alles, was hier
> nicht steht, ist gestalterisch frei.

## Ausgangslage

Es gibt eine bestehende Fixify-Landingpage. **Ihre Inhalte, ihr Anfrageformular und ihre
Regeln sind erprobt und bleiben.** Was neu gemacht wird, ist ausschließlich die
**visuelle Gestaltung**. Der Auftraggeber hat die alte Designsprache („öffentlicher
Aushang": Radius 0, keine Schatten, Linolschnitt-Ikonografie, Randmarken) verworfen.

Daraus folgt die wichtigste Regel dieses Projekts:

> **Zwei Schichten. Die Inhaltsschicht ist eingefroren, die Designschicht ist frei.**
> Wer eine eingefrorene Regel „verbessert", hat das Projekt beschädigt — auch wenn es
> hübscher aussieht.

---

## Schicht 1 — EINGEFROREN (nicht ändern, nicht umformulieren, nicht „optimieren")

### 1.1 Positionierung und Wortverbote

Fixify ist **alleiniger Ansprechpartner** und spricht in der ersten Person Plural
(„wir kümmern uns"). Fixify ist keine Vermittlung und darf nie so klingen.

**Diese Wörter und Wendungen dürfen auf der gesamten Website nicht vorkommen:**

- vermitteln, Vermittlung, Vermittlungsplattform
- Fachbetrieb finden, Fachkraft finden, passenden Betrieb suchen
- Partnerbetrieb, Partnernetzwerk, unsere Partner
- „Sie erhalten Kontakt zu …"

**Ausführende Fachkräfte** dürfen ausschließlich in den dafür vorgesehenen
FAQ-Antworten erwähnt werden (siehe `src/data/faq.ts`) — nirgends sonst.

**Diese Berufsgruppen werden nie erwähnt:** Glaser, Metalltechniker,
Sicherheitstechniker, Tischler, Dachdecker, Spengler.

### 1.2 Preisregeln

- Nie: „Fixpreis", „WKO-Preis", „keine weiteren Kosten", „immer nur X €",
  pauschale Aufschläge wie „+100 %".
- Alle Stundenwerte sind ausdrücklich **„Fixify-Richtwerte zur Orientierung"**.
- **19,90 € gilt ausschließlich für den Schlüsseldienst.** Überall sonst 39,90 €
  Anfahrt Wien.
- **Jeder Geldbetrag auf der Website muss aus `src/data/services.ts` ableitbar sein.**
  Erfundene Beträge sind ein Fehler, kein Gestaltungsmittel. Das prüft
  `tools/_seriositaet.mjs` automatisch.

### 1.3 Inhaltsquellen — wortwörtlich

| Inhalt | Quelle | Regel |
|---|---|---|
| 13 Leistungen (Name, Subline, Richtwert, Anfahrt, Hinweis, Chip) | `src/data/services.ts` | Datei unverändert übernehmen. Keine Werte abtippen — immer aus der Datei lesen. |
| 12 FAQ-Fragen + Antworten | `src/data/faq.ts` | **Wortwörtlich.** Reihenfolge ist nach Einwandstärke sortiert und bleibt. |
| Telefon, E-Mail | `src/data/contact.ts` | Anzeige `0660 8356548`, Link `tel:+436608356548`. E-Mail ist `[EMAIL-PLATZHALTER]` — bleibt Platzhalter, bis der Auftraggeber eine echte Adresse nennt. |
| Alle übrigen Texte (Hero, Ablauf, Qualität, Preisrahmen, Rechtstext, Kontakt, Footer, Meta, Impressum, Datenschutz) | `CONTENT_SOURCE.md` | Wortwörtlich übernehmen. |

Die fünf Rechtstext-Absätze **„Was diese Werte bedeuten"** unter der Preistabelle
stehen wortwörtlich und **in Lesegröße** — nicht als Kleingedrucktes, nicht
eingeklappt, nicht gekürzt.

### 1.4 Seriosität — die Conversion-Grenze

Seriosität ist bei Fixify das Verkaufsargument. Deshalb verboten:

- Erfundene Bewertungen, Kundenstimmen, Zitate, Zahlen, Logos, Auszeichnungen,
  Zertifikatssiegel.
- **Keine Bewertungssektion.** Sie wurde bewusst entfernt. Wiederaufnahme nur mit
  echten, belegbaren Bewertungen.
- Keine Dark Patterns: kein Countdown, keine künstliche Verknappung („nur noch 2
  Termine frei"), keine erfundene Dringlichkeit, kein vorausgewähltes Newsletter-Häkchen,
  kein schwer auffindbarer Abbruch.
- Die einzige freigegebene Dringlichkeitsformulierung ist **„auch kurzfristig"**.

### 1.5 Anfrageformular — Verhalten ist eingefroren, Aussehen ist frei

Das Formular funktioniert gut und wird **im Verhalten 1:1 übernommen**. Nur sein
Aussehen darf sich ändern.

- **Genau vier Pflichtfelder:** Leistung, PLZ, Kontakt (E-Mail **oder** Telefon), Zeit.
  **Keine neuen Pflichtfelder.** Name bleibt optional. Anliegen bleibt optional.
- **Einstufig.** Kein Mehrschritt-Wizard, kein „Frage 1 von 5".
- **Validierung erst nach dem ersten Absendeversuch**, danach live beim Tippen.
- Fehlertexte wortwörtlich aus `CONTENT_SOURCE.md`, je mit `role="alert"`,
  `aria-describedby` und `aria-invalid`; Fokus springt ins erste Fehlerfeld.
- **Hinweise und Fehler stehen nie im `<label>`.**
- **Dynamischer Richtwert-Hinweis:** Sobald eine Leistung gewählt ist, erscheint der
  aus `services.ts` erzeugte Hinweis (`serviceHint()`) in einer `aria-live="polite"`-Region.
- **Honeypot-Feld `fx-firma`** bleibt (versteckt, gegen Spam-Bots).
- **Erfolgszustand ersetzt das Formular** und trägt `role="status"`.
- **Reihenfolge am Absende-Moment:** Vertrauenssignale **vor** dem Knopf (in Lesegröße),
  Telefon-Banderole **unter** dem Knopf.
- **PLZ steht vor dem optionalen Namen.**
- **Klick auf eine Leistung im Raster belegt das Formularfeld vor** (per Fensterereignis);
  der Link muss **auch ohne JavaScript** funktionieren.
- **Zeit wird nicht vorbelegt.** Der Kontakt-Standard wird nicht geändert.
- Absenden mit `aria-busy` und Schutz gegen Mehrfachauslösung.
- Versand ist weiterhin **simuliert** und hinter einem `TODO-ENDPOINT` gekapselt.

### 1.6 Barrierefreiheit (Mindeststand, nicht verhandelbar)

- Sichtbarer Fokusring auf **allen** interaktiven Elementen, nie `outline: none`.
- Touch-Targets **≥ 44 × 44 px**, Formularfelder mit **≥ 16 px** Schriftgröße
  (sonst zoomt iOS beim Fokus).
- Ein einziges `<h1>`, saubere Überschriftenhierarchie, `main`-Landmark, Skip-Link.
- Echtes `required` an Pflichtfeldern.
- **Kein horizontales Scrollen** bei 320, 375, 390 und 1440 px.
- Zoom nicht deaktivieren (`user-scalable=no` ist verboten).
- Preistabelle unter 720 px als Karten — **mit** expliziten Rollen
  (`role="table/rowgroup/row/cell/columnheader"`); `thead` visuell versteckt,
  **nicht** `display: none`.
- Alles Bewegte in `prefers-reduced-motion: no-preference` kapseln. Bei reduzierter
  Bewegung: Endzustände sofort, keine Puls-/Loop-Animationen.
- Startzustände von Animationen **nur per JS** setzen (`gsap.set()`), nie per CSS
  `opacity: 0` — die Seite muss **ohne JavaScript vollständig lesbar** sein.
- Farbkontrast mindestens WCAG AA (4.5:1 für Fließtext, 3:1 für große Schrift und
  Bedienelemente). Das gilt für **jede** neue Farbpalette.

### 1.7 Technische Rahmenbedingungen

- `lang="de-AT"`, Meta-Title und -Description wortwörtlich aus `CONTENT_SOURCE.md`.
- Drei Routen: `/`, `/impressum`, `/datenschutz`. Die beiden Rechtsseiten tragen
  `noindex`.
- Alle Routen werden **vorgerendert** ausgeliefert (Prerender/SSG) und hydratisieren
  sauber — ohne Hydration-Warnungen.
- **Keine CDN-Einbindungen** für Fonts, Skripte oder Icons. Alles selbst gehostet.
  Grund: Ein CDN-Abruf überträgt die IP-Adresse des Besuchers an Dritte und wäre in der
  Datenschutzerklärung anzugeben.
- Lighthouse ≥ 95 in allen vier Kategorien (Performance, A11y, Best Practices, SEO),
  mobil und Desktop.

---

## Schicht 2 — FREI (hier wird neu gestaltet)

Alles Folgende aus der alten Seite ist **ausdrücklich aufgehoben** und darf ersetzt werden:

- **Radius 0 und „keine Schatten"** — aufgehoben. Rundungen, Tiefe und Ebenen sind erlaubt.
- **Linolschnitt-Ikonografie, Job-Medaillons und die beiden Szenen-Illustrationen** —
  werden **nicht** übernommen. Sämtliche Assets werden von Grund auf neu erstellt.
  `services.ts` trägt deshalb keine Bildfelder mehr.
- **2px-Regeln, Haarlinien, Randmarken je Sektion** — aufgehoben.
- **Schriftwahl** (Söhne, Source Serif 4) — frei, solange selbst gehostet.
- **Farbpalette** — frei, solange Kontrast AA erfüllt ist (Rückfrage siehe unten).
- **Sektionstakt 56/62/76/88, `cqi`-Bindung der H1** — aufgehoben.
- **Notfall-Leiste, Dock, CurvedMenu** als konkrete Bauformen — frei. Die
  **Funktionen** dahinter (Anruf jederzeit erreichbar, Weg zum Formular, Navigation)
  müssen erhalten bleiben, die Bauform nicht.
- **Motion-Konzept** — frei, im Rahmen von 1.6.
- **Sektionsreihenfolge** — anpassbar, solange jeder Abschnitt mit Kaufabsicht einen
  nächsten Schritt anbietet und der Erstblick (siehe unten) erfüllt bleibt.

### Erstblick — die eine inhaltliche Design-Vorgabe

Ohne zu scrollen muss bei 375 × 812, 390 × 844 und 1440 × 900 erkennbar sein:

1. **Was** angeboten wird (die Leistungen sind benannt),
2. **was es kostet** (die Stundenrichtwert-Spanne, gerechnet aus `services.ts`),
3. **was der nächste Schritt ist** (ein `tel:`-Ziel ≥ 44 px **und** ein Ziel auf das
   Anfrageformular).

Wie das gestaltet ist, ist frei. Dass es erfüllt ist, ist Pflicht.

### CTA-Hierarchie

Je Handlungsgruppe (`data-cta-gruppe`) **genau ein** primäres Ziel (`data-cta="primaer"`).
Der Ablauf-Abschnitt bekommt bewusst **keinen** eigenen CTA — er mündet direkt in die
Qualitätssektion. Das ist Absicht und keine Lücke.

---

## Das gewählte Designsystem

Die Gestaltung folgt dem Refero-System **„Textla"**:
https://styles.refero.design/style/fb812ddb-d7c0-4540-82d7-1562dff16f09

Kondensierte Riesenüberschriften, Pill-Knöpfe, 40px-Karten, harte 8px-Versatzschatten
statt weicher Schatten, handgezeichnete Linien-Illustrationen, eine warme nie-weiße
Seitenfläche. Die Tokens, Komponenten und Do's-and-Don'ts stehen auf der verlinkten
Seite und sind die Referenz — nicht das alte Fixify-Theme.

### Die Farben sind die eigenen

Textlas Creme/Waldgrün/Marigold wird ersetzt. Die **Farbrollen** des Systems bleiben:

| Rolle im System | Fixify | Token |
|---|---|---|
| Die einzige Tinte — Text, Rahmen, Icons, Schatten | `#0A3338` | primary / brandText |
| Text auf dunklen Flächen | `#FFFFFF` | primaryForeground |
| Akzent und Haupt-CTA | `#F97316` · `#FF6B00` | secondary · orange |
| Zweitakzent, Umrisse | `#33C4D1` · `#0B7D88` | cyan (Techniker) · cyanDark |
| Knopf Hover / gedrückt | `#08292D` · `#062124` | primaryDark · primaryPressed |
| Verlaufsmitte, nur dunkle Bänder | `#124C54` | primaryGradientMid |
| Seitenfläche und Kartenfläche | **noch offen** | — |

**Die Seitenfläche fehlt in der Palette und wird in Prompt 1 entschieden.** Reines
Weiß scheidet aus: Das System verbietet es als Fläche, und es nimmt der Seite ihren
Charakter. Bis zur Entscheidung wird nichts gebaut.

### Drei Farbregeln, nachgerechnet — nicht verhandelbar

1. **Weiß auf Orange fällt durch** (2,80:1). Der Haupt-CTA trägt **Teal-Schrift auf
   Orange** (4,85:1) — wie Textlas Marigold-Knopf dunkle Tinte trägt. Auf
   Teal-Flächen ist Weiß dagegen richtig (13,61:1).
2. **Orange (2,80:1) und Cyan (2,11:1) sind auf heller Fläche kein Text und kein
   Fokusring.** Sie sind Fläche, Rahmen auf Dunkel und Zierform. Fokusringe und
   Feldrahmen auf hellem Grund: **Teal `#0A3338`** (13,61:1).
3. **Muss ein Akzent als Text erscheinen, nur cyanDark `#0B7D88`** (4,88:1 auf Weiß)
   — und der wiederum nicht auf dunklem Teal (2,79:1).

Der Fehlerzustand im Formular darf nicht allein über Farbe laufen: Die Palette
enthält kein Rot, und Farbe allein genügt ohnehin nicht (WCAG 1.4.1).

### Drei Bausteine des Systems werden NICHT gebaut

Sie kollidieren mit Abschnitt 1.4 (Seriosität) und lassen sich nicht ehrlich füllen:

1. **Sterne-Bewertungen, Testimonial-Karten, Award-Ribbons, Video-Testimonials.**
   Es gibt keine echten Bewertungen. Erfundene sind verboten.
2. **Die Stat-Counter-Leiste mit vier großen Zahlen.** Es gibt keine belegbaren
   Kennzahlen. Die einzige Zahl der Seite ist `8×` für die acht Prüfpunkte.
3. **Kakteen und Wüstenflora als Motive.** Die Illustrationstechnik wird übernommen
   (handgezeichnet, flach, unschattiert, 1,5–2px in einer Tinte, im Negativraum, nie
   innerhalb von Karten), die Motive werden Werkzeug, Rohr, Türschloss, Therme.

### Zur Schrift

**National 2 Condensed ist lizenzpflichtig** (Klim, dieselbe Gießerei wie die alte
Söhne). Liegt keine Lizenz vor, gilt die im System genannte Ersatzwahl: Bebas Neue,
Oswald oder Antonio. Für RethinkSans entsprechend Inter, Manrope oder Plus Jakarta
Sans. In jedem Fall **selbst gehostet, kein CDN**.

Die Displayschrift trägt −0,03em Laufweite in allen Größen und 0,8 Zeilenhöhe in den
Displaygrößen. Deutsche Wörter sind länger als englische — `Haushaltsgeräte-Techniker`
und `Verlässlich. Nachvollziehbar. Ohne Überraschungen.` in der größten Stufe prüfen,
bevor die Skala festgeschrieben wird.

## Offene Frage — mit dem Auftraggeber klären

**Emoji-Verbot.** Bisher waren nur `✓ → + − ×` erlaubt. Das Referenzsystem arbeitet
mit Linien-Icons in marigoldfarbenen Kreisen, Icons sind also gesetzt. Offen ist nur,
ob im **Fließtext** Emoji erscheinen dürfen. Empfehlung: beim Verbot bleiben.

*(Die früheren Fragen zur Farbwelt und zu Fotos sind durch die Wahl des Designsystems
beantwortet: Grün/Lime entfällt, Fotografie sieht das System praktisch nicht vor.)*

---

## Prüfskripte — vor jeder Abgabe grün

Diese Skripte werden aus dem alten Projekt übernommen. Sie prüfen **Inhalt, Verhalten
und Barrierefreiheit** und sind vom Design unabhängig — sie müssen also auch beim
Neubau grün sein.

Das ist die **kanonische Liste**. Sie steht wortgleich in `PROMPTS.md` (Prompt 0 und
Prompt 12). Wird hier etwas ergänzt oder gestrichen, dort mit ändern.

```bash
npm run build
node tools/_seriositaet.mjs
node tools/_a11ytest.mjs
node tools/_overflowtest.mjs
node tools/_formtest.mjs
node tools/_reibungstest.mjs
node tools/_phonetest.mjs
node tools/_faqtest.mjs
node tools/_typotest.mjs
node tools/_erstblick.mjs
node tools/_ctatest.mjs
node tools/_routestest.mjs
node tools/_hydrationtest.mjs
node tools/_seccmp.mjs
node tools/_lighthouse.mjs
```

**Nicht übernommen** werden die designgebundenen Prüfungen der alten Seite
(`_rhythmus.mjs`, `_vergleich.mjs`, `_mobilshots.mjs`, `_sektionshots.mjs`,
`_menutest.mjs`, `_processtest.mjs`, `_fontaudit.mjs`, `_checkboxtest.mjs`,
`_motiontest.mjs`, `_headertest.mjs`, `_shot.mjs`) — sie prüfen die alte Gestaltung und
würden den Neubau zu Unrecht durchfallen lassen. Was `_headertest.mjs` inhaltlich
sicherstellte (Ankersprünge landen nicht unter der Kopfzeile), bleibt trotzdem Pflicht
und wird beim Neubau von Hand gemessen.

**Arbeitsweise:** in Schleifen, nicht in einem Durchlauf — bauen → prüfen → fixen →
erneut prüfen. Maximal fünf Runden je Abschnitt, danach Restpunkte ehrlich melden statt
weiterzudrehen.

## Offene Punkte (aus dem alten Projekt übernommen)

- [ ] Kontakt-E-Mail — ersetzt `[EMAIL-PLATZHALTER]`
- [ ] Formular-Endpunkt — aktuell simuliert, `TODO-ENDPOINT`
- [ ] Impressum- und Datenschutz-Texte — Endfassung vom Auftraggeber
- [ ] Schriftlizenz für die neu gewählte Schrift
