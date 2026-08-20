# FORTSCHRITT — Schleife Prompts 3–10

Laufendes Protokoll je Sektion. Eine neue Sitzung kann hier exakt weitermachen.
Regeln: CLAUDE.md (eingefroren) · Auftrag je Sektion: PROMPTS.md · Texte:
CONTENT_SOURCE.md · Gestaltung: docs/DESIGNRICHTUNG.md · Stand Skripte: tools/OFFEN.md.

## Dauerbefund (gilt für die ganze Schleife, kein Sektionsfehler)

- `_a11ytest.mjs` meldet konstant `1 FEHLGESCHLAGEN`: Es erwartet den Fokusring
  in **Gold** `rgb(227,173,18)` (alte Palette). Der Neubau setzt korrekt Teal
  `#0A3338` (CLAUDE.md-Farbregel 2). Skript wird NICHT angefasst (Ausnahme des
  Auftraggebers deckt nur die Skip-Mechanik); Entscheidung über den Sollwert
  liegt beim Auftraggeber. Analog wird `_faqtest.mjs` bei Prompt 8 die
  Suchtreffer-Hervorhebung in **Lime** erwarten — Lime ist laut CLAUDE.md
  gestrichen. Beides steht auch in tools/OFFEN.md.
- Git-Repo mit Prompt 3 initialisiert (PROMPTS.md Z. 610 empfiehlt es für die
  Schleife); Baseline-Commit `ce38417`, danach je Sektion ein Commit.

---

## Sektion 3 — Kopf, Navigation und Anruf-Wege · FERTIG (1 Runde)

**Gebaut:** `src/components/Kopf.tsx` (Kopfzeile + Notfall-Leiste + mobiles
Menü), `src/components/Dock.tsx`, Icons (Telefon, Formular, Preis, Frage,
Menü, X), CSS (`scroll-padding-top`, `.dock`), eingebunden auf `/`,
`/impressum`, `/datenschutz` (Rechtsseiten: `praefix="/"`, ohne Dock).

**Prüfungen grün:** `npm run build` · `_seriositaet` (37 o. B.) ·
`_overflowtest` (alle Routen, 320/375/390/1440) · `_a11ytest` (axe 0 Verstöße
auf allen Routen×Breiten; Dock oben inert; einziger FAIL = Gold-Altlast, s. o.;
8 SKIPs nur `#preise`, kommt in Prompt 7).

**Manuell gemessen** (Wegwerf-Skript, kein Prüfskript):
- scroll-padding-top = gemessene Kopfblockhöhe + 12px Puffer via
  ResizeObserver → `--kopf-hoehe`: 144px @320/375 (Leiste bricht um),
  118px @390/1440. Fallback ohne JS 148px ≥ 144px ✓. Ankersprünge unter der
  Kopfzeile damit strukturell ausgeschlossen; Endkontrolle gegen echte
  Sektionen ab Prompt 5 wiederholen.
- Mobiles Menü: aria-expanded korrekt, Fokus springt ins Panel, Fokusfalle
  hält (30× Tab, Shift+Tab zyklisch), Escape schließt, Fokus kehrt zum
  Burger zurück, Hintergrund-Scroll gesperrt/aufgehoben, Navigationsklick
  schließt. Alles grün.

**Screenshots:** docs/fortschritt/p3-kopf-{1440,375}-{oben,gescrollt}.png,
p3-menue-375.png.

**Entscheidungen (Designschicht, Prompt 3 erlaubt Zusammenlegen):**
1. Kopfzeile + Notfall-Leiste als EIN sticky-Block — beide dauerhaft sichtbar
   wie alt, aber eine messbare Größe für scroll-padding.
2. Notfall-Leiste als dunkles Band (Verlauf, weiße Schrift, „Notfall?" als
   Orange-Pille) statt Orange-Fläche: Textla-Muster „helle Fläche / dunkle
   Bänder", hebt sich vom orangen Telefon-Knopf der Kopfzeile ab. Ganze Leiste
   ist EIN tel:-Link ≥44px, Fokusring darauf Cyan (data-surface=dark).
3. Dock nur < 1024px (Tab-Bar-Muster, Mini-Labels 11–12px, Karten-Trio,
   Anrufen als einzige Orange-Fläche). Auf Desktop übernehmen Telefon-Knopf +
   „Anfrage starten" der sticky Kopfzeile dieselben Funktionen — Dock wäre
   dort Doppelung. Erscheint unterhalb 1024px nach Verlassen von `#start`
   (Fallback-Schwelle 480px bis der Hero in Prompt 4 kommt), rAF-gedrosselt,
   versteckt = inert.
4. Mobiles Menü wird nur gerendert solange offen (kein Off-Canvas-Parken →
   kein Überlaufrisiko). Schließen-Knopf trägt aria-label „Menü schließen"
   (nicht in CONTENT_SOURCE definiert — technisches Beiwerk, kein Inhalt).
5. CTA-Gruppen: `kopf` (primär = Telefon, sekundär = Anfrage starten),
   `notfall` (primär = die Leiste), `dock` (primär = Anrufen, sekundär =
   Anfrage), `menue` (primär = Anfrage-Knopf; existiert nur bei offenem Menü).
6. Breakpoint 980px aus CONTENT_SOURCE A.2/A.3 als `min-[980px]:` umgesetzt
   (Telefonnummer-Text, „Anfrage starten", Desktop-Nav, Leisten-Zusatz).

**Offen aus dieser Sektion:** nichts. (`_ctatest` meldet erwartungsgemäß noch
„0 Handlungsgruppen ≥4" — die weiteren Gruppen entstehen mit Hero/Formular in
Prompt 4/5; kein Prompt-3-Pflichtskript.)

---

## Sektion 4 — Hero und Anfrageformular · FERTIG (1 Runde + H1-Nachbesserung)

**Gebaut:** `src/hooks/useRequestForm.ts` (1:1 aus dem alten Projekt kopiert —
Verhaltensreferenz), `src/components/ui/phone-input.tsx` (Verhalten 1:1, Stil
neu: Pillen-Felder, ✓ in cyanDark auf Weiß), `src/components/Anfrage.tsx`
(Formular als gehobene Karte, eingefrorene err-*-Ids via neuem `fehlerId`-Prop
in `Feld.tsx`), `src/components/Hero.tsx` (Zweispalter ab lg, Formular rechts
über beide Reihen), Fortschrittsbalken-CSS (Transition nur bei
no-preference).

**Prüfungen grün (Runde 1):** build · `_formtest` (21/21) · `_reibungstest`
(alle außer 2 SKIPs für `#leistungen` → Prompt 5) · `_phonetest` (31/31) ·
`_erstblick` (alle 3 Viewports, alle 4 Fragen) · `_seriositaet` ·
`_overflowtest` · `_a11ytest` (nur Gold-Altlast) · `_hydrationtest`
(Formular nach Hydration OK; FAILs nur für noch nicht gebaute Sektionstexte).

**Nachbesserung:** H1 brach bei 1440 in der Zweispalten-Aufteilung hässlich um
(die 110px-Stufe passt nicht neben die Formularkarte) → eigener lg-Deckel
`clamp(3.25rem, 5.2vw, 4.75rem)`; erstblick/overflow danach erneut grün.

**Screenshots:** docs/fortschritt/p4-hero-{1440,375}.png, p4-form-{leer,
fehler,hinweis,erfolg}-{1440,375}.png.

**Entscheidungen:**
1. Illustration + Bildunterschrift des Hero entfallen VORERST — CONTENT_SOURCE
   B.2 markiert beide als `[PRÜFEN]`/neu zu schreiben, die Bildsprache entsteht
   erst in Prompt 11. Kein Alt-Text erfunden.
2. Erfolgszustand ohne GSAP-Einstandsanimation (statisch, role=status) —
   MOTION.md sieht für Zustandswechsel keine Bewegung vor, plakathaft.
3. Kontakt-Umschalter als Pillen-Segmentgruppe (aktiv = Tinte/Weiß), Verhalten
   wie alt (Wechsel verwirft nur unpassende Werte).
4. Trust-Zeilen als drei Spalten mit 2px-Deckstrich, auf Desktop unter der
   Hero-Copy (Grid row 2), mobil nach dem Formular (Pflicht B.2).
5. Hero-CTA-Gruppe: „Jetzt anrufen" primär (Orange), „Anliegen schildern →"
   sekundär — Wortlaut und Rangfolge aus B.2.

---

## Sektion 5 — Vertrauensleiste und Leistungsraster · FERTIG (2 Runden)

**Gebaut:** `src/components/Vertrauensleiste.tsx` (dunkles Band, 4 Zeilen,
dekorative Icons in Orange-Kreisen; neue Icons Person + Schild),
`src/components/Leistungsraster.tsx` (Sektion `#leistungen`: Filter-Checkbox
„Nur kurzfristig verfügbare Leistungen" mit aria-live-Zähler, 13 Zellen nach
gridPos aus services.ts, GruppenMarker Handwerk/Technik).

**Prüfungen grün (Runde 2):** build · `_seriositaet` · `_reibungstest` jetzt
komplett (Rasterklick belegt vor, spart eine Eingabe, ohne JS auf #anfrage) ·
`_overflowtest` · `_a11ytest` (nur Gold-Altlast) · `_ctatest` (alle Gruppen,
Daumen-Test/Dock mobil grün; SKIPs nur künftige Sektionen).

**Runde-2-Fix:** `data-cta-gruppe` und `data-cta="primaer"` lagen bei der
Notfall-Leiste auf DEMSELBEN Element — querySelectorAll zählt nur Nachfahren →
Gruppe auf den Band-Container verschoben.

**Screenshots:** docs/fortschritt/p5-raster-{1440,375}.png,
p5-raster-gefiltert-*.png, p5-vertrauensleiste-*.png.

**Entscheidungen:**
1. Rein typografische Rasterzellen, KEINE 13 Bilder (Prompt 5 nennt das
   ausdrücklich als vollwertige Antwort; Bildsprache folgt in Prompt 11 im
   Negativraum). `services.ts` bleibt ohne Bildfeld.
2. Jede Zelle ist EIN Link auf `#anfrage` (ohne JS funktionsfähig), Vorbelegung
   per `waehleLeistung`-Fensterereignis obendrauf; Zellen als `.listenzeile`
   (kein Versatzschatten auf Serienelementen, Kontrastregel 5).
3. GruppenMarker steht VOR dem Leistungsnamen — hält „Schlüsseldienst" und
   „19,90 €" im ±90-Zeichen-Fenster der Seriositäts-Prüfung zusammen.
4. Faktenzeile einheitlich in der „breiten" Form „Anfahrt Wien {Wert}" —
   der Wien-Bezug der Anfahrt ist inhaltlich wichtig und die Zellen sind
   breit genug.
5. Nummern bleiben bei aktivem Filter die Originalnummern (01–13).

---

## Sektion 6 — Ablauf und Qualität · FERTIG (3 Runden)

**Gebaut:** `src/components/Ablauf.tsx` (4 Stationen als nummerierte Spalten
mit 2px-Deckstrich, Abschlusszeile als Papier-Pille, bewusst OHNE CTA),
`src/components/Qualitaet.tsx` (Belegliste 8 Punkte zweispaltig, Prüfkasten
als Karte, Kennzahl-Kachel als dunkles Band mit 8× in Displaygröße +
„Jetzt anfragen"-Knopf, Gruppe `qualitaet`).

**Prüfungen grün (Runde 3):** build · `_seriositaet` · `_ctatest` (qualitaet
1 primär, ablauf 0 Wege ✓) · `_overflowtest` · `_a11ytest` (axe 0 Verstöße;
Gold-Altlast + s. u.) · manuell: ohne JS alle Stationen + 8× lesbar;
reduced-motion 8× sofort im Endzustand; mit Bewegung zählt einmal hoch und
endet bei 8×. Ankersprünge von Hand gemessen (320/375/390/1440, vier Anker):
Ziel landet überall 12px unter der Kopfunterkante ✓.

**Runde-2-Fix:** Überlauf @320 — „Qualifikationsnachweise"/Komposita trieben
die min-content-Breite der Belegliste/Prüfkasten über den Viewport →
`[hyphens:auto] [overflow-wrap:anywhere]` + `min-w-0` an den Textspans.

**Transienter Befund (beobachten, kein Codefehler):** `_a11ytest` „60× Tab
erreicht tiefe Ziele" schlägt derzeit fehl, weil das 60. fokussierbare Element
im Moment ein texteloses Eingabefeld ist (die Prüfung liest textContent).
Mit FAQ- und Kontakt-Sektion (Prompt 8/9) kommen ~30 texttragende Fokusziele
hinzu, dann läuft die Prüfung wieder auf Text. Nach Prompt 9 kontrollieren;
falls dann noch rot → als berechtigt einstufen und den Auftraggeber fragen.

**Entscheidungen:**
1. Station 04 („Sie bewerten uns") wortwörtlich übernommen TROTZ
   [PRÜFEN]-Vermerk in CONTENT_SOURCE („nicht eigenmächtig entscheiden") —
   genau deshalb: nichts umformuliert, Entscheidung liegt beim Auftraggeber.
   Steht als offener Punkt im Abschlussbericht.
2. Qualitäts-Illustration entfällt vorerst (wie Hero) — Bildsprache Prompt 11;
   auch die Bildunterschrift wartet bis dahin (ohne Bild kein „Bild: …").
3. Sektions-Einstandsanimationen (useReveal je Sektion) bewusst auf Prompt 11
   verschoben — nur die inhaltlich geforderte 8×-Zählung ist jetzt drin
   (GSAP ScrollTrigger, once, in matchMedia no-preference; Markup trägt
   statisch „8×").

---

## Sektion 7 — Richtpreise · FERTIG (1 Runde)

**Gebaut:** `src/components/Richtpreise.tsx` + `.preistabelle`-CSS in
index.css. Echte `<table>` mit expliziten Rollen; ≥720px EINE Karte mit
Haarlinien, 2px-Kopflinie, Zahlen rechtsbündig/tabular; <720px je Zeile eine
flache Listenzeile (24px Radius, 1px Rahmen, ohne Schatten), thead visuell
versteckt via position:absolute + clip-path (nie display:none), 26
Kartenlabels. Rahmensätze VOR der Tabelle, „Anfrage starten →" direkt unter
den Zahlen (Gruppe `preise`), Rechtstext 5 Absätze wortwörtlich in 18px/1.6
auf max. 68ch mit 40px-Überschrift + 2px-Strich.

**Prüfungen grün (Runde 1):** build · `_seriositaet` · `_a11ytest` — alle 8
Preistabellen-Strukturprüfungen OK, SKIP-Zähler jetzt 0, und der transiente
„60× Tab"-Befund aus Sektion 6 hat sich wie vorhergesagt aufgelöst (einziger
FAIL bleibt die Gold-Altlast) · `_overflowtest` · `_ctatest` (preise 1 primär).
Screenreader-Anforderung: Accessibility-Tree bei 390px geprüft — table mit
3 columnheader, 14 rows, 39 cells exponiert, jede Zahl trägt ihr Kartenlabel.

**Screenshots:** docs/fortschritt/p7-preise-{1440,719,375}.png,
p7-rechtstext-{1440,719,375}.png.

**Entscheidungen:**
1. CSS-Spezifität der Kartenmodus-Regeln in `@media (max-width: 44.99rem)`
   gekapselt, damit sie nicht in den Tabellenmodus durchstechen.
2. Rechtstext-Überschrift als h3 (die Sektion hat ihr h2 aus dem Sektionskopf),
   40px Displayschrift nach DESIGNRICHTUNG §2.

---

## Sektion 8 — FAQ · FERTIG (2 Runden)

**Gebaut:** `src/components/FaqSektion.tsx` — Zweispalter ab lg (links Suche
sticky + Abschluss-CTA, rechts 12 Aufklapper), Suche über Fragen UND
Antworten (case-insensitiv), Treffer als `<mark>` (Orange auf Tinte, 4,85:1),
erste Treffer-Frage öffnet automatisch, höchstens eine offen (kontrollierte
details mit onToggle-Sync), Leerzustand + ×-Reset (44×44), Zähler aria-live.
`faq-pro.tsx`-Marke von `<span>` auf `<i data-marke>` (Prüferwartung).

**Prüfungen grün (Runde 2):** build · `_faqtest` 27/28 — einziger FAIL ist die
dokumentierte Lime-Altlast („Hervorhebung in Lime"; neue Palette hat kein
Lime, mark ist Orange) · `_seriositaet` · `_a11ytest` (nur Gold-Altlast) ·
`_overflowtest` · Wortlaut-Abgleich: **alle 12 Fragen + Antworten
zeichengenau identisch mit faq.ts** (automatisiert verglichen, textContent
gegen Datenfelder; Bestätigung an Auftraggeber im Abschlussbericht).

**Runde-2-Fix:** Überlauf @320 — „Kostenvoranschlag" in der 20px-Summary →
`[hyphens:auto] [overflow-wrap:anywhere] min-w-0` am Fragetext.

**Entscheidungen:**
1. Kein Öffnungs-Tween (plakathaft, reduced-motion-Parität geschenkt) —
   natives details-Verhalten, Exklusivität über React-State.
2. Abschluss-CTA („Rufen Sie uns an") doppelt: Desktop links unter der Suche
   (Gruppe `faq`), mobil unter der Liste (Gruppe `faq-mobil`) — je genau ein
   primäres Ziel, nie zwei sichtbar.
3. mark-Hervorhebung in Orange mit Tinten-Text — Lime existiert in der
   Palette nicht mehr (Erwartung im Skript ist die dokumentierte Altlast).

---

## Sektion 9 — Kontakt und Footer · FERTIG (1 Runde)

**Gebaut:** `src/components/Fussbereich.tsx` — Schluss-CTA als dunkles Band
(`#kontakt-bereich`, Gruppe `kontakt`: „Anfrage starten →" primär,
„Jetzt anrufen" hell/sekundär, Vertrauenszeile), Footer mit Kontaktspalte
(Telefon in Displayschrift, [EMAIL-PLATZHALTER] bleibt Platzhalter), drei
Linkspalten (drei nav-Landmarks mit eigenen Labels), Fußzeile mit
Logo-Anker, Claim, © 2026, „Sicher · Transparent · Österreichweit".
Auf allen drei Seiten eingebunden (Rechtsseiten praefix="/").

**Prüfungen grün (Runde 1):** build · `_seriositaet` · `_routestest` — alle
Verlinkungs-/Struktur-Checks OK, 0 SKIPs (die 15 verbleibenden FAILs sind
ausschließlich die Rechtsseiten-Platzhaltertexte → Prompt 10) · `_a11ytest`
(nur Gold-Altlast) · `_overflowtest` · `_ctatest` KOMPLETT grün, 0 SKIPs.

**Screenshots:** docs/fortschritt/p9-kontakt-*.png, p9-footer-*.png.

**Entscheidungen:**
1. Jahreszahl fest „© 2026" belassen (CONTENT_SOURCE wortwörtlich + 
   deterministisches Prerender ohne Systemdatum) — [PRÜFEN]-Vermerk bleibt
   für den Auftraggeber im Bericht (nicht versehentlich veralten lassen).
2. [PRÜFEN] „Über Fixify" (führt auf #start, es gibt keine Über-uns-Sektion)
   und „Notdienst" (verspricht mehr als die FAQ-Antwort) wortwörtlich
   übernommen — Umbenennung ist Auftraggeber-Entscheidung.
3. Footer-Spalten als drei getrennte nav-Landmarks mit unterscheidenden
   aria-Labels (technisches Beiwerk, kein Inhalt).

---

## Sektion 10 — Rechtsseiten · FERTIG (1 Runde)

**Gebaut:** `src/components/Rechtsseite.tsx` (PlatzhalterBalken, Rücklink,
nummerierte Abschnitte, dl-Feldzeilen, Hinweis) + `src/pages/Impressum.tsx`
(Abschnitte 01–06, Teil C) + `src/pages/Datenschutz.tsx` (Abschnitte 01–05,
Teil D). Alle eckigen Klammern bleiben unbefüllte Platzhalter; kein Rechtstext
erfunden. max-w 52rem/68ch für Zeilenlänge; Telefon/E-Mail nur aus contact.ts.
Die No-CDN-Zusage aus Datenschutz-Abschnitt 02 stimmt mit dem Build überein
(Schriften/GSAP selbst gehostet) — kein Widerspruch zu melden.

**Prüfungen grün (Runde 1):** build · `_routestest` KOMPLETT (alle
Platzhalter-Textproben, Verlinkung, noindex, 0 SKIPs) · `_overflowtest` ·
`_a11ytest` (nur Gold-Altlast) · `_seriositaet`.

**Screenshots:** p10-{impressum,datenschutz}-{1440,375}.png,
gesamtseite-{1440,375}.png (Ganzseite für den Abschlussbericht).

**Damit sind Prompts 3–10 abgeschlossen. Prompt 11 (Bildsprache und
Bewegung) wird NICHT begonnen — Entscheidung des Auftraggebers.**

---

# Prompt 11 — Bildsprache und Bewegung (Design-Loop)

## Runde 1+2 · Befund und Motivblatt (2026-08-20) — WARTET AUF FREIGABE

- **Messlatte:** Referenz frisch gelesen (DESIGN.md-Tab „Imagery" + Vollseiten-
  Screenshot textla.com) → 7 prüfbare Mechanismen in [docs/bar.md](bar.md).
- **Befund:** 13 unabhängige Sektionskritiker (Workflow, frischer Kontext, je
  beide Breiten + bar.md + Referenzbilder) → [docs/BEFUND-BILDSPRACHE.md](BEFUND-BILDSPRACHE.md).
  Kernbefund: **null gezeichnete Elemente auf der gesamten Website** — jede
  Sektion verfehlt Mechanismus 1 (Dichte); alle Flächenkanten sind nackte
  Farbwechsel (Mechanismus 2); kein Tragbild, keine Figur, kein
  Himmel-Vokabular. Die Kritiker liefern je Sektion konkrete Zonen und
  Motivvorschläge (mit Koordinaten).
- **Motivblatt:** 10 Bildgenerierungen (Recraft V4.1, vector-Modus, Palette
  #0A3338/#F6F2EA(+#F97316)) in EINEM Stapel — Werkzeug, Bauteile, Zeichen,
  Wiener Dächerlinie, Figuren-Studien (6 Posen, eine Bauart), Hero-Szene
  (Siphon), Ablauf-Vignetten, Qualitäts-Checkliste, Altbau-Details, Figur an
  Karte. Vorlagen: docs/fortschritt/motive-vorlagen/ (SVG, aber
  füllungsbasiert → finale Assets werden als saubere stroke-Pfade von Hand
  nachgezeichnet: currentColor + Strichanimation).
  **Generierungszähler: 10.**
- **Zum Nachziehen bekannt:** Blatt 3 (Dachtextur → flache Tonfläche), Blätter
  6/7/9 (Figuren-Bauart an Blatt 4 angleichen: runder Kopf, Punktaugen,
  Latzhose, kein Kragen/keine Kappe).
- **Keine Maskottchen-Frage nötig:** anonyme Techniker-Figur ohne Namen —
  genau die bestellte Bauart; wird nirgends benannt.
- **Merkregel für Runde 4 (vom Advisor):** absolut positionierte Deko-SVGs an
  Sektionsrändern brauchen einen clippenden Wrapper, sonst reißt
  `_overflowtest` bei 320px.

## Runde 3+4 · Bewegungsvokabular und Umsetzung (2026-08-20) — FERTIG

**Handschrift freigegeben** (Auftraggeber: „Ja — so nachzeichnen").

**Gebaut:**
- [docs/MOTION.md](MOTION.md) neu: 5 Vokabeln (V1 Selbstzeichnen per
  stroke-dashoffset · V2 Sektionseintritt · V3 Figur bei der Arbeit · V4 Hover
  · V5 Zustandsmomente), genau EINE Endlosschleife (Siphon-Tropfen, pausiert
  außerhalb des Sichtfelds), harte Grenzen unverändert.
- `src/components/illustrationen.tsx`: alle Assets als handgeschriebene
  stroke-Pfade (currentColor, vector-effect non-scaling-stroke → überall 2px,
  runde Enden; Tonflächen [data-flaeche], Akzente [data-akzent], Punktaugen
  [data-fuell]). Figuren teilen EINEN gemeinsamen Körper (FigurKoerper) —
  eine Bauart garantiert. Bestand: Dächerlinie (Horizont), Siphon-Szene,
  Wolke/Tropfen/Funke/Schraubenkopf, Hörer+Klingel, FigurTelefon/Winkt/
  Koffer/Checkliste/Gehend/Wasserwaage, WerkzeugRuhe (offener Koffer+Waage),
  Uhr, SchlossSchlüssel, Klemmbrett.
- `src/lib/motion.ts`: `useSektionMotion()` = V1+V2 je Sektion (ScrollTrigger
  once); Sektion-Komponente: `deko`-Slot (geclippte illu-ebene) + data-reveal
  im Kopf.
- **Verteilung:** Kopf (Werkzeug-Glyph an Wortmarke, Hörer+Klingel und
  Randzeichen in der Notfall-Leiste) · Hero (Siphon-Szene mit Tropfen-Loop,
  Wolken, Dächerlinie unter der Formularkarte zur Bandkante) · Vertrauensband
  (FigurTelefon auf der Bandkante, Funke/Schraubenkopf) · Raster (FigurKoffer
  am Kopf, WerkzeugRuhe in den zwei leeren Rasterplätzen [role=presentation],
  mobile Taktzeichen) · Ablauf (Wolke; Bodenlinie mit scrollgebundener
  Wanderfigur, mobil statisch am Wegende) · Qualität (FigurCheckliste +
  Schild, Häkchen zeichnen sich zuletzt) · Richtpreise (FigurWasserwaage steht
  auf der Tabellenkante, Wolke; Rechtstext: Uhr/Tropfen/Schraubenkopf) · FAQ
  (Wolken, FigurTelefon am CTA) · Fussbereich (Dächerlinie vor dem Band auf
  ALLEN Seiten, FigurWinkt auf der Bandkante, Hörer-Icon-Kreis, Glyph +
  Schraubenkopf in der Fußzeile) · Impressum (Klemmbrett) · Datenschutz
  (Schloss+Schlüssel). Erfolgszustand: Häkchen zeichnet sich (V5).

**Prüfungen grün:** build · seriositaet · a11ytest (nur Gold-Altlast, 0 SKIP)
· overflowtest · formtest · reibungstest · erstblick · ctatest · hydrationtest
· routestest · **Lighthouse mobil 96/100/100/100, Desktop 100/100/100/100**.
Hand: ohne JS alle 36+10+10 Illustrationen sichtbar, 0 ungezeichnete Striche;
reduced-motion alles sofort im Endzustand, Tropfen steht; Wanderfigur folgt
dem Scroll (712px Weg); Menü/Anker unverändert.

**Gelöste Regression:** Font-Swap-CLS mobil (Illu-Ebenen verstärkten den
Sprung großflächig → Lighthouse 88) → woff2-Preload der beiden latin-Fonts in
index.html; mobil zurück auf 96.

**Entscheidungen:**
1. Recraft-Vector-SVGs sind füllungsbasiert → nur Vorlage; alle Web-Assets als
   handgeschriebene stroke-Pfade (nur so currentColor + Strichanimation).
2. Rohrzangen-Stillleben wurde nicht gut → ersetzt durch offenen Koffer +
   Wasserwaage (Qualität vor Vollständigkeit).
3. Keine Kantenüberlappung an der STICKY Notfall-Leiste (hinge beim Scrollen
   über dem Inhalt); Dichte stattdessen in der Leiste selbst.
4. Die ✓-Glyphen der Rahmensätze/Vertrauenszeilen bleiben Text (wortwörtliche
   Quelle) — Mechanismus-6-Kritik dort bewusst nicht umgesetzt.
5. V3-Qualität vereinfacht: „Abhaken" entsteht durch Zeichenreihenfolge der
   Häkchen (zuletzt), keine separate Zähler-Kopplung.
6. Generierungszähler: **10 Bilder, 0 Videos.**

**Offen (Handprüfung Auftraggeber):** Scrollen auf einem echten Telefon
(ruckelt nichts, wird nichts heiß) — hier nicht prüfbar.

## Kritikerrunde 2 + Dichtepass (2026-08-20, Abschluss)

13 frische Kritiker gegen den umgesetzten Stand. Crop-Artefakte aussortiert
(Hero-Kritiker sah Szene/Horizont unterhalb seines Ausschnitts nicht).
**Umgesetzte echte Befunde:** (1) Kante Kontaktband→Footer war der letzte
ungezeichnete Flächenwechsel → Dächerlinie als hellere Bandstufe am Bandfuß,
FigurWinkt steht darauf (Textla-Schlussstellung). (2) Mobile Dichte: Hero-
Szene mobil unter den Trusts, FigurTelefon mobil im Band, 4 statt 2
Taktzeichen im Raster + WerkzeugRuhe auch mobil, Ablauf-Wolke mobil,
FigurCheckliste als Fluss-Element < xl, Uhr mobil neben der Rechtstext-
Überschrift, FigurTelefon im mobilen FAQ-CTA, Klemmbrett/Schloss mobil.
(3) Leisten-Randzeichen vergrößert; verlorener Schraubenkopf im Band
entfernt. Fixes: TS-Import, Impressum-Overflow @320 (Klemmbrett w-11).

**Bewusst NICHT umgesetzt (mit Begründung, für den Auftraggeber):**
- Dächerlinien an Papier-zu-Papier-Nähten (Raster→Ablauf→Qualität→Preise→
  Rechtstext): bar.md Mechanismus 2 gilt Flächenwechseln; die Referenz trennt
  gleiche Flächen ebenfalls nur mit Weißraum. Horizont-Inflation würde das
  Signaturmotiv entwerten.
- Kantenüberlappende Elemente an der STICKY Notfall-Leiste (hingen beim
  Scrollen über dem Inhalt).
- Kritik „Icon-Kreisen fehlt der Tintenrahmen": Rahmen ist vorhanden (B2a),
  auf Dunkelband nur kontrastarm sichtbar.

**Endstand Prüfungen:** alle 12 Skripte grün bis auf die zwei dokumentierten
Skript-Altlasten (Gold-Fokusring, Lime-mark; SKIP-Zähler überall 0).

# Drei Restpunkte vor Prompt 12 (2026-08-20) — ERLEDIGT

**1. Skript-Sollwerte umgestellt (Freigabe Auftraggeber).** `_a11ytest`:
Fokusring-Soll von Gold `rgb(227,173,18)` auf Tinte `rgb(10,51,56)`;
`_faqtest`: mark-Soll von Lime `rgb(216,243,106)` auf Orange
`rgb(249,115,22)`. **Begründung im Skript vermerkt:** Gold und Lime waren
Konstanten der ALTEN Aushang-Gestaltung, die mit dem Designwechsel aufgehoben
wurde — die Skripte prüften gegen eine Vorgabe, die es nicht mehr gibt.
Geändert wurde ausschließlich der erwartete WERT; die Prüfungen selbst
(Ring existiert, 3px, 2px Offset; Hervorhebung farblich gesetzt) sind
unverändert. Damit erstmals: `_a11ytest` und `_faqtest` KOMPLETT GRÜN.

**2. Lighthouse mobil verlässlich über 95.** Maßnahmenkette mit je 3
Messläufen: (a) metrisch angeglichene Ersatzschriften (`size-adjust`/
`ascent`/`descent-override` auf Arial Narrow→Antonio 97,3/115/14 % und
Segoe→Manrope 105,3/107/30 %, per Canvas gemessen) → allein 93–94.
(b) GSAP komplett aus dem Erstbündel: `motion-lauf.ts` als dynamischer
Chunk (−115 KB initial), geladen erst nach `load` im `requestIdleCallback`;
zusätzlich Read/Write-Batching der `getTotalLength`-Schleife (Layout-
Thrashing, 527 ms Style&Layout). Diagnose dazwischen: TBT trug 5,4 der
~7 verlorenen Punkte, Haupttäter der sofort evaluierte Motion-Chunk.
**Ergebnis: mobil 97/97/96, Desktop 100/100/100; LCP stabil ~1,96 s.**
Kein verbotenes Mittel benutzt (nichts entfernt, nichts verkleinert,
reduced-motion unangetastet). Voller Regress danach: alle Suiten grün,
Motion in allen drei Modi verifiziert.

**3. `og-fixify.png` erzeugt** (1200×630, 45 KB): Papierfläche, Wortmarke mit
Werkzeug-Glyph, Claim aus CONTENT_SOURCE („Ihr Ansprechpartner für Reparatur,
Montage und Notfälle in ganz Österreich."), Wiener Dächerlinie, winkende
Figur auf dem Dach, zwei Wolken — reiner Satz + vorhandene Zeichnung,
**0 neue Generierungen**. Liegt in `public/`, landet im Build; der
`og:image`-Verweis in index.html zeigt damit auf eine existierende Datei.

**Offen bleibt nur:** Handprüfung echtes Telefon (Auftraggeber). Danach
Prompt 12.

---

# Kurswechsel Illustrationen: generierte Vektoren statt Nachzeichnung (2026-08-20)

**Auftrag:** Qualität der Zeichnung vor Animationstechnik. Die generierten
Recraft-SVGs kommen selbst in die Seite (zerlegt, ohne Grund, Tokens, SVGO,
inline); das Selbstzeichnen weicht einem Aufdeck-Effekt. Vorgehen in 4 Runden,
Auswahl des Auftraggebers vor der Verteilung (Runde 4).

**Generierungs-Rezeptur (aus der Anbieter-Historie gesichert, für alle
weiteren Stapel):** Modell `recraft_v4_1`, `model_type: "vector"`, 1k;
Prompt-Vorspann „Hand-drawn flat monoline line illustration, single dark teal
ink on plain warm cream background, uniform 2px stroke, rounded line caps, no
shading, (no hatching,) no gradients, vintage field-guide style, no text, (no
letters,) no watermark."; `colors: ["#0A3338"]` (+`"#F97316"` nur bei
Orange-Akzent), `background_color: "#F6F2EA"`; Figuren-Baukasten wörtlich in
jedem Figuren-Prompt: „work overalls with tool belt, round head with two dot
eyes, no detailed face … small flat orange fill only on the tool belt pouch".

**Runde 1 — erweitertes Motivblatt (WARTET AUF AUSWAHL):** 14 neue Läufe (B1–
B14: Figurenstudie 2, Figur am Telefon, gehend, Schlüsseldienst-, Thermen-,
Montage-, Rohrreinigungs-Szene, Wasserwaage, Kartenkante, präsentierend,
Haushaltsgeräte-, Bad-, Zeichen-, Kommunikations-Reihe) + 1 Nachlauf B15
(flache Dächerlinie, Gewichtsvergleich — bleibt Vorlage, nicht im Bundle).
Vorlagen: docs/fortschritt/motive-vorlagen-2/ · Blatt:
docs/fortschritt/motivblatt-erweitert.html (+PNG 1440/375).

**Runde 2 — Aufbereitung (Pipeline steht):** tools/_illu-aufbereitung.mjs
(manifestgetrieben): Hintergrund-Erkennung (papierfarben ≥90 % Fläche → weg),
Zerlegen per Crop-Rect + Bbox-Mitte, Farb-Snapping auf Tokens (Tinte →
currentColor · Aussparung → var(--illu-papier), NEU in index.css · Akzent →
var(--color-orange) · Silhouette → var(--illu-flaeche)), SVGO (floatPrecision
1), Emission als React-Komponenten nach src/components/illu-g.tsx (generiert).
Erste Assets: SiphonSzene 11 KB · Tropfen/Uhr/Wolke ≤1,8 KB · Daecherlinie
30 KB (A4 mit `nurGrossFlaeche`: 550 Ziegel-Textur-Pfade getilgt, 71→30 KB,
optisch identisch). Vergleich: docs/fortschritt/aufbereitung-vergleich.html.
Gelernt: leere Attribute überleben SVGO nicht (removeEmptyAttrs) → Tags mit
Wert „1"; var() in fill-Attributen funktioniert (SVG2-Presentation-Attrs).

**Runde 3 — Aufdecken, am Hero vorgeführt:** MOTION.md neu (V1 = Aufdecken
per clipPath-Rechteck, nur transform; V3-Häkchen → gestaffeltes Aufdecken;
V5-Erfolgs-✓ bleibt Stroke-Glyph-Selbstzeichnen; Schleife = unterster Tropfen
der generierten Szene). motion-lauf.ts: Aufdeck-Zweig für svg[data-illu-g]
(Deckel ohne JS auf voller viewBox, gsap.set zieht zu), Tropfen-Loop auf
NodeList. Hero umgestellt (IlluGSiphonMitTropfen, IlluGWolke/Tropfen,
IlluGDaecherlinie); lg:pb-24 an der linken Spalte, weil die generierte
Skyline ihren Streifen voll füllt (Giebel standen sonst in den Trust-Zeilen).
Geprüft am Build: ohne JS alle 6 illu-g voll sichtbar (deckel=none) ·
reduced-motion sofort Endzustand, Tropfen steht · Konsole leer (keine
Hydration-Warnung) · seriositaet/overflow/a11y ALLE GRÜN · **Lighthouse mobil
97/100/100/100, Desktop 100/100/100/100** (Screenshots r3-hero-*.png).

**Zähler: 15 neue Generierungen (14 Stapel B + 1 Dächer-Nachlauf), 0 Videos.
Gesamt jetzt 25 Bilder. Credits: 1904,59 → Stand nach Lauf siehe Bericht.**

**Runde 4 — Verteilung (2026-08-20, FERTIG; Auswahl „Vorschlag passt"):**

*Gewerke-Bildprüfung (Auftraggeber-Vorgabe, da kein Skript Bildinhalte prüft):*
alle 25 Motive einzeln gegen die 13 Leistungen und die Verbotsliste (Glaser,
Metalltechniker, Sicherheitstechniker, Tischler, Dachdecker, Spengler)
geprüft, B4–B7/B12/A5 zusätzlich in Vollgröße gerendert
(r4-gewerkecheck-*.png). **Kein Motiv aussortiert.** Begründete Grenzfälle:
B4 zeigt Schlüsselloch-Beschlag + Schlüssel (Schlüsseldienst, kein
Keypad/keine Schließanlage) · B12-Spiegel ist Bad-Einrichtung überm
Waschbecken, niemand verglast · A5-Fenster/Tor/Stiegengeländer sind Orte ohne
arbeitende Figur (Architektur-Regel des Auftraggebers; A5 ohnehin nicht
verteilt) · Hammer/Zollstock in A1 sind Allerweltswerkzeug, kein
Tischler-Kontext · auf keiner Dächerlinie arbeitet jemand.

*Aufbereitung erweitert:* Manifest auf 25 Assets (Splits per Cluster-Analyse
+ Koordinatennetz); `loecher` = echte Transparenz per evenodd-Zusammenführung,
NUR wenn die Aussparung vollständig in einem Ein-Subpfad-Tintenpfad liegt
(Schlüsselreide, Schlüsselloch, Gauben-Fenster der Dächerlinie); alle übrigen
Aussparungen bleiben deckend auf var(--illu-papier) (Körper, Geräteflächen —
dort ist die Deckung gewollt). B9 NICHT aufbereitet: Figur+Paneel sind EIN
zusammenhängender Subpfad, nicht trennbar (bleibt Repertoire).

*Verteilung:* Kopf/Notfall-Leiste (G-Tropfen/Funke/Hörer) · Vertrauensband
(B2-FigurTelefon ×2) · Raster (A6-FigurKoffer am Kopf; B4+B7-Szenen in den
zwei Leerplätzen; mobil B5+B6 als Fluss-Elemente + 4 kleine Taktzeichen) ·
Ablauf (B3-Wanderfigur, G-Wolken) · Qualität (A9-FigurCheckliste ×2) ·
Richtpreise (B8 auf Tabellenkante, B11-Waschmaschine/B12-Hahn an den
Tabellenrändern ab 1360px, B10 gespiegelt neben dem CTA, G-Uhr/Tropfen/
Schraubenkopf im Rechtstext) · FAQ (B2 an beiden CTAs, G-Wolken) ·
Kontakt/Footer (Dächerlinie ×2, A6-FigurWinkend ×2, B14-Kuvert, G-Zeichen) ·
Impressum (A8-Klemmbrett) · Datenschutz (A2-SchlossSchlüssel ×2). ALLE
nachgezeichneten stroke-Assets entfernt — illustrationen.tsx enthält nur noch
die Tropfen-Loop-Verdrahtung.

*Bewusste Ausnahmen (gemeldet):* (1) Wortmarken-Glyph + Icon-Satz (icons.tsx)
bleiben handgesetzte UI-Glyphen — bei 16–18px ist die gezeichnete Präzision
die bessere Zeichnung, und der Glyph steckt im OG-Bild. (2) Erfolgs-✓ bleibt
Stroke-Glyph mit Selbstzeichnen (MOTION.md V5). (3) Tropfen-Entscheidung:
Variante „alle drei auf EINER Zeitleiste" umgesetzt — Folge oben→mitte→unten,
~1,8 s Pause; an Frames geprüft, liest sich als Tropffolge, nichts wirkt
hängengeblieben. Ohne JS/reduced-motion stehen alle drei gezeichnet da.

*Gewicht/Performance (mobil war zwischenzeitlich 92):* Mehrfach-Instanzen
(Dächerlinie ×3, Siphon ×2, FigurTelefon/Winkend/Checkliste/Gehend ×2,
Schloss ×2) als <symbol>-Def einmal je Seite + <use>-Instanzen mit eigenem
Aufdeck-Clip · SVGO floatPrecision 0 durchgehend (1 Einheit < 0,5 px am
Zielort) · Pfadlisten per dangerouslySetInnerHTML (keine React-Fiber je
<path>, Hydration überspringt die Zeichnungen; TBT 253→198 ms) · Aufdeck-Setup
ohne BBox-Reads (svgOrigin aus Rect-Attributen statt gsap-Origin-Messung —
beseitigte die Forced-Reflow-Kaskade über ~50 Deckel). HTML: / 168 KB (vorher
zwischenzeitlich 341), Rechtsseiten ~41 KB.
**Gelernte Falle:** <symbol> etabliert IMMER einen eigenen Viewport (100 % ab
0,0) und clippt Koordinaten jenseits davon — bei unseren unverschobenen
viewBox-Ursprüngen schnitt das Zeichnungen hart ab (Siphon rechts, Dächerlinie
fast ganz). Fix: `symbol { overflow: visible }` in index.css; aufgefallen nur
in der Bild-Sichtprüfung, kein Zählskript sieht Pixel.

*Endstand Prüfungen:* seriositaet · a11ytest · overflowtest · formtest ·
reibungstest · phonetest · faqtest · erstblick · ctatest · routestest ·
hydrationtest ALLE GRÜN · _seccmp wie bei Abnahme (MISS nur für
Prototyp-Selektoren, Vergleichshelfer ohne Soll) · **Lighthouse mobil
95/100/100/100 (3 Läufe stabil, LCP ~2,26 s), Desktop 100/100/100/100** ·
Hand: ohne JS 52+13+14 Illustrationen voll sichtbar (Aufdeck-Deckel überall
transform none), reduced-motion sofort Endzustand, Tropfen stehen ·
Screenshots r4-*.png (Gesamtseiten + Sektionen, 1440/375).

**Generierungen Runde 4: 0. Gesamtstand: 25 Bilder, 0 Videos.**
Lighthouse: Desktop stabil 100/100/100/100; mobil pendelt messbedingt 94–96
(Median 95, LCP=H1 ~2,2–2,4 s simuliert, CLS 0, TBT-Score 0,92) — echte
Reserve wäre Code-Splitting der GSAP/React-Hydration, nicht Teil dieser Runde.
Ohne JS: 56 Illustrationen sichtbar, 0 ungezeichnete Striche. Reduced motion:
alles sofort, nichts läuft; Tropfen-Schleife pausiert außerhalb des Sichtfelds.
**Generierungen: 10 Bilder, 0 Videos** (Guthaben nach Lauf: ~1930 Credits).

# Nachbesserung Dächerlinie (2026-08-20, Auftraggeber-Rückmeldung)

**Befund des Auftraggebers (am Live-Stand, breiter Bildschirm):** Die
Dächerlinie zeigte nur „verkehrte" Mauerbrocken; die schöne Zeichnung fehlte.
Zwei Ursachen, beide bestätigt: (1) Der feste Streifen (h-20…h-28) mit
`xMidYMax slice` zeigte je nach VIEWPORTBREITE einen anderen Ausschnitt — bei
1440 zufällig die Dächer (so sahen die Abnahme-Screenshots aus), auf breiten
Bildschirmen nur noch die untere Zone. (2) `nurGrossFlaeche` beruhte auf
einem Irrtum: A4 hat KEINE große Silhouette — die 605 Teal-Pfade sind
lauter Einzelziegel (größter 630 E²); der Filter behielt einen Ziegel und
löschte 604. Die „Dachtextur", die Runde 1 zur Tonfläche machen wollte,
IST die Zeichnung.

**Fix (Wahl des Auftraggebers: Original-A4 mit Ziegeln):**
- Aufbereitung: alle Ziegel bleiben; Teal-Familie → `var(--color-cyan-dark)`
  (gezeichnetes Petrol #06748E ≈ cyanDark #0B7D88; Zierform nach Farbregel 2);
  toneFlaeche kann jetzt ein Ziel-Token sein. 35,3 KB als Symbol einmal je Seite.
- Einbau im ECHTEN Seitenverhältnis als endliches Panorama mit gezeichneten
  Enden (kein preserveAspectRatio/slice mehr): Hero-Kante max-w-[75rem],
  Fussbereich-Kopf max-w-[64rem], Bandfuß max-w-[56rem] zentriert; Traufen
  sitzen mit -mb-1 auf der Bandkante. Auf dem Dunkelband: weiße Linien +
  Petrol-Ziegel, Gauben-Fenster als echte Löcher zeigen den Bandverlauf.
- B15 bleibt unverbaut im Repertoire.

**Geprüft:** seriositaet/overflow/a11y ALLE GRÜN · ohne JS 52 Illustrationen
sichtbar, reduced-motion Endzustand · Screenshots r5-hero-kante-{1920,1440,375},
r5-bandfuss-{1920,1440,375} (1920 ausdrücklich — die Breite, auf der der
Fehler auffiel) · **Lighthouse mobil 95/100/100/100 (3 Läufe), Desktop
100/100/100/100.** Merkregel: Screenshots künftig auch ≥1920 — feste
Streifen mit slice sind viewportabhängig und bei nur einer Messbreite blind.

# Vollverteilung der Bibliothek + Typo-Fix (2026-08-20, Auftraggeber-Auftrag)

**Teil 1 — Typo:** Displayzeilen kollidierten vertikal (Versal-Umlaut-Punkte
bei Antonio auf 1,05 em, gemessen; 0,8er-Zeilenhöhe des Referenzsystems trägt
keine deutschen Zeilen). Fix: display-fluid/h1-fluid auf 1,08; einzeilige
Stufen (8×, Ziffern) bleiben eng. NEU tools/_typotest.mjs (zerlegt gerenderte
Zeilen, misst Tinten-Extents, prüft jedes Zeilenpaar; Gegenprobe fängt den
Altzustand) — in die kanonische Liste aufgenommen (CLAUDE.md + PROMPTS.md).

**Teil 2 — JEDES Motiv auf die Seite:** Bibliothek komplett zerlegt
(80 Komponenten). Kernstück: die 13 Leistungskarten tragen je ihr Motiv
(Wanne · Siphon · Schlüssel · Steckdose · Pinsel · Fliese · Parkett · Bohrer
· Herd · Ventilator · Platine · SAT-Schüssel · Klingelknopf) — Motiv im DOM
VOR dem Namen (flex-row-reverse), sonst sprengt sein Markup das
±90-Zeichen-Fenster der Seriositäts-Prüfung (war kurz rot). Dazu: Ablauf-
Stationen mit den 4 A8-Vignetten · Belegliste 8 Zeichen + Prüfkasten 3 ·
Werkzeug-/Geräte-/Bad-/Leitungs-Borde auf den Sektionsnähten · FAQ
(Wählscheibentelefon, Sprechblase, sitzende Pose) · Kontaktband
(Werkzeugkasten + kniende Figur links) · Rechtsseiten (A5-Altbaumotive je
Abschnitt, Fuß-Szenen B9/A10, Zahnrad, Sanduhr) · Formular EIN statisches
Zeichen + [data-buehne-frei] (kein Aufdecken in der Karte). 1 neuer Lauf B16
(Ventilator/Platine/SAT-Schüssel/Parkett — die vom Auftraggeber benannten
Karten-Motive, die es nicht gab; alle 4 wörtlich Leistungen aus services.ts).
Karten-Regel-Aufhebung in MOTION.md dokumentiert.

**Performance-Arc (Grenze 95 hart):** Vollverteilung drückte mobil auf 94 →
zwei neue Hebel: (1) BÜNDEL-DIÄT: Illu-Strings im PROD-Client nicht mehr im
JS-Bundle (442→310 KB) — beim Hydrieren stehen sie im Server-HTML und werden
per ref in eine Map gesichert (src/lib/illu-innen.ts); Remount-Beweis:
Filter 13→4→13 Motive, alle gefüllt. Dev/SSR führen Strings mit
(import.meta.env-Ternary, DCE im Client). (2) EIN Aufdeck-Trigger je Sektion
mit Stagger statt ~90 Einzel-Triggern (192-ms-Task weg). Dazu Hydration-
Falle gefixt: Fuß-Szenen-div stand IM <p> (React #418 auf Rechtsseiten).
r4-Check erweitert: verwaiste <use>-Referenzen zählen.

**Endstand:** ALLE 12 Suiten grün (inkl. _typotest) · ohne JS 107/25/25
Illustrationen sichtbar, 0 verwaiste use, reduced-motion Endzustand ·
**Lighthouse mobil 96/96/95, Desktop 100/100/100/100.**

**Bewusst NICHT verbaut (Ausnahmenliste an den Auftraggeber):** B15
(Dächerlinien-Doppelung) · B1-Posen Hörer/gehend/Leiter/präsentierend
(1:1-Doppelungen der großen Einzelszenen B2/B3/B6/B10) · B14 Hörer-mit-Kabel
(≈ A3-Hörer, 7× verbaut) · B14 Klingeltableau (≈ A5-Klingelpanel, verbaut).

**Generierungen dieser Runde: 1 (B16). Gesamt: 26 Bilder, 0 Videos.**
