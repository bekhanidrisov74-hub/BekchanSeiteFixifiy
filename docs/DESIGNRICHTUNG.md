# DESIGNRICHTUNG — Fixify × Textla

Ergebnis von Prompt 1. Noch kein Website-Code. Das zugehörige Style Tile liegt in
`docs/designrichtung-styletile.html` — im Browser öffnen, dort sind alle Antworten
dieses Dokuments sichtbar gemacht.

**Status: ENTSCHIEDEN (19.08.2026).** Seitenfläche = A „Warmes Papier" `#F6F2EA`,
Cyan = Farbgruppen Handwerk/Technik (Elektrotechniker → Handwerk). Prompt 2 kann
starten.

---

## Übernommen wird das komplette Textla-System

Quelle: https://styles.refero.design/style/fb812ddb-d7c0-4540-82d7-1562dff16f09

Unverändert übernommen (nur Farbwerte getauscht):

| Baustein | Wert |
|---|---|
| Typo-Skala | caption 16 · body 18/28 · subheading 20/32 · heading-sm 24/30 · heading 32/38 · heading-lg 56/62 · display 86/70 · display-xl 180/144 |
| Displayschrift | −0.03em Laufweite in **allen** Größen, 0.8er-Zeilenhöhen in den Displaystufen, nie unter 20px |
| Body-Schrift | nie unter Gewicht 600 (die Referenzschrift hat keine leichten Schnitte) |
| Radien | Knöpfe/Eingaben/Badges volle Pille (1440px) · Karten/Bilder 40px · Navigation 16px · Minimum 16px, nie 0 |
| Schatten | ausschließlich `8px 8px 0 0 <Tinte>` — hart, ohne Blur. Nur auf gehobenen Karten, **nie** auf Knöpfen, Eingaben oder Inline-Elementen |
| Abstände | 8px-Basis: 8·16·24·32·40·64·80·120·160 |
| Raster | max. 1200px · Sektionsabstand 80–120px · Kartenpolster 24–40px · Elementabstand 24px |
| Muster | zweispaltige Aufteilungen · Wechsel helle Fläche / dunkle Bänder · gefüllter Knopf immer mit Textlink-Partner daneben · Linien-Icons in gefüllten Kreisen · Illustrationen im Negativraum, nie in Karten |
| Haltung | plakathaft, neobrutalistisch, warm |

## Die Farbrollen (Textla-Rollen, Fixify-Werte)

| Rolle | Wert | Token |
|---|---|---|
| Die einzige Tinte — Text, Rahmen, Icons, Schatten | `#0A3338` | `ink` |
| Text auf dunklen Flächen | `#FFFFFF` | `snow` |
| Akzent, Haupt-CTA | `#F97316` (Variante `#FF6B00`) | `orange` |
| Umriss-Akzent („Techniker") | `#33C4D1` · dunkel `#0B7D88` | `cyan` · `cyanDark` |
| Knopf Hover / gedrückt | `#08292D` · `#062124` | `inkHover` · `inkPress` |
| Verlaufsmitte, nur dunkle Bänder | `#124C54` | `gradMid` — Knöpfe und Karten bleiben flach |
| Seitenfläche | `#F6F2EA` — „Warmes Papier", gewählt in Prompt 1 | `canvas` |
| Kartenfläche | `#FCFAF4` — eine Stufe heller als die Fläche | `card` |

Die Farb-Don'ts des Systems gelten weiter: Eine Tinte macht die Strukturarbeit,
der Akzent sparsam und nie für Fließtext oder große Flächen, kein Weiß als
Seitenfläche (Weiß nur in Feldern/Mockups und auf Dunkel).

## Kontrastregeln — nachgerechnet, nicht verhandelbar

Die zwei Regeln aus dem Auftrag plus zwei Folgen, die sich beim Nachrechnen der
Kandidatenflächen ergeben haben:

1. **Weiß auf Orange fällt durch (2,80:1).** Der Haupt-CTA trägt Teal-Schrift auf
   Orange (4,85:1). Auf Teal-Flächen ist Weiß richtig (13,61:1).
2. **Orange (≈2,5:1) und Cyan (≈2,1:1) sind auf heller Fläche kein Text und kein
   Fokusring.** Sie sind Fläche, Rahmen auf Dunkel und Zierform. Fokusringe und
   Feldrahmen auf heller Fläche: Teal `#0A3338`. Auf dunklen Bändern: Cyan
   (6,45:1 — Textlas „focused UI"-Rolle) oder Weiß.
3. **Jede akzentfarbene Fläche, deren Kante etwas bedeutet oder die bedienbar
   ist, trägt einen 1px-Tintenrahmen.** Orange erreicht auf `#F6F2EA` nur 2,51:1,
   Cyan als Fläche sogar nur 1,89:1 — beide unter den 3:1 aus CLAUDE.md 1.6.
   Die Regel gilt darum nicht nur für Orange-Knöpfe, sondern genauso für
   cyanfarbene Gruppenmarker, Badges, Chips und die !‑Plakette. Ohne sie hätte
   die Technik-Gruppe eine unsichtbare Kante, während die Handwerk-Gruppe eine
   hat. Der Rahmen ist systemkonform (Textlas Outlined-Button nutzt denselben);
   Schatten bekommen Knöpfe und Inline-Elemente trotzdem nie. *(Bestätigt vom
   Auftraggeber, 19.08.2026.)*
4. **cyanDark `#0B7D88` schafft AA nur auf Kartenfläche oder Weiß** (4,68:1 auf
   `card`), auf der Seitenfläche nur 4,37:1. Als Textfarbe in Lesegröße also
   ausschließlich auf `card`/`snow`; auf `canvas` nur ab Großtext (3:1). Auf
   dunklem Teal gar nicht (2,79:1). *(Bestätigt vom Auftraggeber, 19.08.2026.)*
5. **Das Karten-Token ist unteilbar: Füllung `#FCFAF4` + 1px Tintenrahmen +
   8px-Versatzschatten.** Karte gegen Fläche sind 1,07:1 — die Füllung allein ist
   praktisch unsichtbar, die Karte liest sich ausschließlich über Rahmen und
   Schatten. Beides gehört fest ins Token, nicht als Zutat pro Fall; eine Karte
   ohne Rahmen und Schatten darf es nicht geben. (Das Referenzsystem löst es
   genauso, dort sind es 1,17:1.) Wo die `card`-Füllung bewusst ohne Schatten
   auftritt — die mobilen Preiszeilen unter 720px sind Listenzeilen, keine
   Instanzen des Karten-Tokens —, bleibt der 1px-Tintenrahmen trotzdem Pflicht:
   Eine `card`-Fläche ohne Tintenrahmen existiert nirgends. *(Verbindlich,
   Auftraggeber 19.08.2026.)*

Fehlerzustand im Formular läuft nie über Farbe allein (es gibt ohnehin kein Rot):
Rahmenstärke 1px→2px **+** runde !‑Plakette (Orange-Fläche, Tinten-Glyphe und
-Rahmen) **+** eingefrorener Fehlertext in 16px/700. Dazu die eingefrorene
ARIA-Verkabelung aus CLAUDE.md 1.5.

## Schriftwahl

**National 2 Condensed liegt nicht lizenziert vor** → Ersatz aus der Systemliste:

- **Display: Antonio** (600/700; die 800er-Stufe des Systems wird auf 700
  abgebildet). Bebas Neue scheidet aus — reine Versalschrift, die deutschen
  gemischten Zeilen („Ein Ansprechpartner.") brauchen Kleinbuchstaben. Antonio ist
  von den dreien am nächsten an National 2 Condensed.
- **Body/UI: Manrope** (600/700/800) — warm-geometrisch, passt zur Haltung; Inter
  bleibt Zweitkandidat, falls Manrope im Styleguide zu rund wirkt.
- Selbst gehostet als woff2, Subset latin + latin-ext, `font-display: swap`,
  `font-synthesis-weight: none`. **Kein CDN** — Datenschutz-Zusage aus
  CONTENT_SOURCE Teil D.
- Lizenz: beide SIL Open Font License — Punkt „Schriftlizenz" der offenen Liste ist
  damit erledigt, sofern es bei dieser Wahl bleibt.

**Typo-Skala vorläufig bis zum Antonio-Check.** Das Style Tile prüft die beiden
Teststrings bereits mit dem lokalen Stellvertreter (Bahnschrift Condensed); der
verbindliche Test läuft in Prompt 2 mit Antonio. Jetzt schon absehbar:

- Die 180px-Stufe ist für deutsche H1-Zeilen unbrauchbar („Ein Ansprechpartner."
  liefe über 1200px hinaus). Sie bleibt der **8×-Kennzahl** vorbehalten.
- H1 läuft fluid, Deckel ≈110px. „Verlässlich. Nachvollziehbar. Ohne
  Überraschungen." steht als H2 in der 86px-Stufe zweizeilig.
- „Haushaltsgeräte-Techniker" passt bei 24px in eine 280px-Zelle; als Fallback
  `hyphens: auto` mit `lang="de-AT"`.

---

## Antworten auf die vier Fragen

### 0 · Seitenfläche — drei Kandidaten, Entscheidung offen

| | Fläche | Karte | Tinte darauf | Charakter |
|---|---|---|---|---|
| **A — Warmes Papier** (Empfehlung) | `#F6F2EA` | `#FCFAF4` | 12,2:1 | ruhig, seriös, Orange leuchtet am klarsten; der Wert aus PROMPTS.md |
| B — Buttermilch | `#F4EFD9` | `#FBF8E9` | 11,8:1 | am nächsten an Textlas Gelb, am plakativsten |
| C — Aprikose | `#F9EFE2` | `#FEF9F1` | 12,0:1 | pfirsichwarm, harmoniert mit Orange, dämpft den CTA etwas |

Der kühle Weg `#EDF3F3` aus PROMPTS.md tritt nicht an — er widerspricht der
geforderten warmen Haltung. Auf Wunsch nachreichbar.

**Der gewählte Wert wird zugleich `theme-color`** (ersetzt das alte `#073b3a`,
CONTENT_SOURCE B.1) und Referenzgrund aller Kontrastprüfungen in Prompt 2.

> **ENTSCHEIDUNG (19.08.2026): A — Warmes Papier.** `canvas: #F6F2EA`,
> `card: #FCFAF4`, `theme-color: #F6F2EA`.

### 1 · Preistabelle

**Eine** Karte trägt die ganze Tabelle: 40px-Radius, 1px Tintenrahmen und der
8px-Versatzschatten sitzen am Container — innen trennen Haarlinien (Tinte, 25%)
die 13 Zeilen, der Kopf mit 2px-Linie. Berufsgruppe in der Displayschrift (24px),
Subline in Body 14px, Zahlen rechtsbündig mit Tabellenziffern. So bleibt das
Plakat-System erhalten, ohne dass 13 Zeilen zu 13 schreienden Karten werden.

Unter 720px wird jede Zeile eine flache **Listenzeile** (keine Instanz des
Karten-Tokens, siehe Kontrastregel 5): 24px Radius, 1px Tintenrahmen (Pflicht),
16–20px Polster, Labelpaar „Richtwert/Std." / „Anfahrt Wien" (eingefrorene
Kartenlabels), **ohne Versatzschatten** — der Schatten ist ein
Auszeichnungsmittel für gehobene Einzelflächen, kein Zeilenstil. Regel fürs
ganze Projekt: Versatzschatten nie auf Elementen, die in Serie >4 auftreten.

Die eingefrorenen Tabellenrollen (`role="table/rowgroup/row/cell/columnheader"`,
`thead` visuell versteckt) sind Verhaltens-, nicht Designfragen und gelten
unverändert (CLAUDE.md 1.6).

### 2 · Rechtstext

Die fünf Absätze „Was diese Werte bedeuten" stehen direkt auf der Seitenfläche —
kein Kasten, kein Aufklapper, keine reduzierte Größe: **18px/1.6 auf max. 68
Zeichen**, dieselbe Type wie jeder Fließtext. Hierarchie entsteht plakat-typisch
von oben: Überschrift in der Displayschrift (40px), darunter ein kurzer
2px-Tintenstrich, die fetten Absatzanfänge (800) gliedern. Der Rechtstext wird
damit sichtbar Teil der Seite statt Fußnote — das ist bei Fixify Positionierung
(Seriosität als Verkaufsargument), nicht nur Pflicht.

### 3 · Anfrageformular

- **Felder:** volle Pille, weiße Füllung (Weiß ist im System für Feld-/Mockup-
  Flächen erlaubt), 1px Tintenrahmen, 16px Schrift (iOS-Zoom-Grenze), Polster
  13px/22px → Trefferhöhe ≥48px.
- **Labels** stehen über dem Feld (16px/700), Zusatz „(optional)" in 600.
  Hilfetexte und Fehler stehen darunter — nie im Label (eingefroren).
- **Zustände** (im Style Tile am PLZ-Feld gezeigt):
  - Ruhe: 1px Rahmen, Platzhalter in abgemischter Tinte — 70% Tinte auf Weiß,
    ≈5,3:1 (AA gewahrt).
  - Fokus: 3px Teal-Ring, 2px Abstand — nie Orange/Cyan (Kontrastregel 2).
  - Fehler: Rahmen 2px **+** !‑Plakette **+** eingefrorener Fehlertext — drei
    Signale, keines davon nur Farbe.
  - Ausgefüllt: wie Ruhe mit Wert; das ✓ erscheint nur bei plausibler
    Telefonnummer (eingefrorenes Verhalten).
- **Die eine Pill-Ausnahme:** „Kurz zum Anliegen" (mehrzeilig) bekommt 24px
  Radius — eine mehrzeilige Pille existiert nicht. Selects bleiben Pillen mit
  eigenem Chevron-Icon in der Tinte.
- Das Formular selbst sitzt als gehobene Karte (40px, Rahmen, Versatzschatten) im
  Hero. Sein komplettes Verhalten ist eingefroren (CLAUDE.md 1.5) und von dieser
  Gestaltung unberührt.

### 4 · Cyan: Zweitakzent oder Farbgruppen? — Entscheidung des Auftraggebers

Nicht von mir entschieden, da inhaltliche Aussage. Beide Varianten im Style Tile:

- **Variante 1:** Cyan ist reiner Zweitakzent (Umrisse, Tags, Akzente auf Dunkel);
  alle 13 Gewerke gleichwertig in der Tinte.
- **Variante 2:** Handwerk trägt Orange, Technik trägt Cyan — nur als Fläche/
  Punkt/Rahmen, nie als Text (Kontrastregel 2). Erfordert eine Zuordnung aller
  13 Leistungen durch den Auftraggeber.

> **ENTSCHEIDUNG (19.08.2026): Variante 2 — Farbgruppen.** Zuordnung, vom
> Auftraggeber bestätigt (inkl. Grenzfall Elektrotechniker → Handwerk, weil er im
> Raster bei den drei anderen Notfall-Gewerken steht):
>
> | Gruppe | Akzent | Leistungen |
> |---|---|---|
> | Handwerk | Orange | Installateur · Elektrotechniker · Rohrreinigung · Schlüsseldienst · Maler · Fliesenleger · Bodenleger · Montage |
> | Technik | Cyan | Haushaltsgeräte-Techniker · Klima-/Kältetechniker · IT-/Netzwerktechniker · SAT-/Antennentechniker · Smart-Home-Techniker |
>
> Damit ist die erste Rasterreihe (die vier kurzfristigen Gewerke) einfarbig
> Orange. Der Gruppenakzent erscheint nur als Fläche, Punkt oder Rahmen — nie als
> Text und nie als Fokusring auf heller Fläche (Kontrastregel 2).
>
> **Die Gruppe läuft nie über Farbe allein** (WCAG 1.4.1; Cyan trägt auf heller
> Fläche mit 2,1:1 auch grafisch keine alleinige Unterscheidung): Der Farbakzent
> wird immer mit einem farbunabhängigen Träger gepaart — sichtbares Gruppenlabel
> („Handwerk"/„Technik") oder je Gruppe ein eigenes Icon-Motiv. Die Gruppierung
> muss in Graustufen erkennbar bleiben; Farbe ist Verstärkung, nie das Signal.
>
> Die Zuordnung wird in Prompt 2 als Datenfeld (`gruppe: 'handwerk' | 'technik'`)
> neben `services.ts` geführt, ohne die eingefrorene Datei zu verändern.

---

## Was NICHT gebaut wird (kollidiert mit der Seriositäts-Regel)

1. Sterne-Bewertungen, Testimonial-Karten, Award-Ribbons, Video-Testimonials —
   keine echten Bewertungen vorhanden, erfundene verboten.
2. Die Stat-Counter-Leiste mit vier großen Zahlen — keine belegbaren Kennzahlen.
   Einzige Zahl der Seite: **8×** in der Qualitätssektion.
3. Kakteen/Wolken/Wüstenflora als Motive. Die **Technik** bleibt vollständig:
   handgezeichnete, flache, unschattierte Linien in einer Tinte, 1,5–2px Strich,
   im Negativraum, nie innerhalb von Karten. Die **Motive** werden Werkzeug, Rohr,
   Türschloss, Therme, Wiener Altbau.

## Offene Punkte für die nächsten Prompts

- [x] Seitenfläche gewählt: `#F6F2EA` / Karte `#FCFAF4` — `theme-color` mitziehen
- [x] Cyan-Rolle gewählt: Farbgruppen Handwerk/Technik, Zuordnung siehe Frage 4
- [ ] Typo-Skala mit Antonio verifizieren (Prompt 2, beide Teststrings)
- [ ] Emoji-Verbot im Fließtext: Empfehlung **beibehalten** (`✓ → + − ×` genügen);
      finale Bestätigung durch Auftraggeber steht aus
- [ ] Beim Anlegen des neuen Projekts (Prompt 0) den Ordner `docs/` **mitkopieren**
      — Prompt 2 liest `docs/DESIGNRICHTUNG.md` im neuen Projekt, Prompt 0 nennt
      `docs/` aber nicht in seiner Kopierliste
