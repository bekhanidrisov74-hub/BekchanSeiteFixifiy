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
