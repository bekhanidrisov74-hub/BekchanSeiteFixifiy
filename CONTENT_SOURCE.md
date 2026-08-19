# CONTENT_SOURCE — Fixify Landingpage

**Verbindliche Inhaltsquelle für den Neubau.** Jeder Text der bestehenden Website,
wortwörtlich, nach Seiten und Abschnitten sortiert.

Erfasst am 19.08.2026 aus dem Projektstand `1b53a8f` (ÄA-3).
Quelle: `C:\Users\gesch\Downloads\Bekhan Fixify 16.08`

## Wie diese Datei zu lesen ist

- Alle Texte stehen **wortwörtlich**, inklusive Sonderzeichen (`–` `„ "` `·` `→` `✓`
  `×` `−` `+` `©` `²`). Zeichengenau übernehmen.
- `[PRÜFEN]` markiert Inhalte, die widersprüchlich, veraltet oder klärungsbedürftig
  wirken. **Nicht eigenmächtig ändern** — mit dem Auftraggeber klären.
- `[DUPLIKAT]` markiert Texte, die mehrfach vorkommen. Sie bleiben an allen Stellen
  stehen, solange nicht ausdrücklich anders entschieden.
- `[NICHT AUSLESBAR]` markiert Stellen, an denen Inhalt existiert, der sich nicht
  zuverlässig erfassen ließ.
- Die Website hat **drei Seiten**: `/` (Startseite), `/impressum`, `/datenschutz`.

---

# TEIL A — Seitenübergreifende Bausteine

Diese Elemente erscheinen auf **allen drei Seiten** identisch. Auf den Rechtsseiten
zeigen die Anker zurück auf die Startseite.

## A.1 Skip-Link

| Element | Text | Ziel |
|---|---|---|
| Skip-Link | `Zum Hauptinhalt springen` | `#hauptinhalt` |

## A.2 Kopfzeile

| Element | Text | Ziel |
|---|---|---|
| Wortmarke | `fixify` | `#start` |
| Navigation, aria-label | `Hauptnavigation` | — |
| Nav 1 | `Leistungen` | `#leistungen` |
| Nav 2 | `Ablauf` | `#ablauf` |
| Nav 3 | `Qualität` | `#qualitaet` |
| Nav 4 | `Richtpreise` | `#preise` |
| Nav 5 | `FAQ` | `#faq` |
| Nav 6 | `Kontakt` | `#kontakt-bereich` |
| Telefon-Knopf, aria-label | `Fixify anrufen: 0660 8356548` | `tel:+436608356548` |
| Telefon-Knopf, sichtbarer Text (erst ab 980px; darunter nur Icon) | `0660 8356548` | `tel:+436608356548` |
| Knopf (ab 980px) | `Anfrage starten` | `#anfrage` |
| Burger-Knopf, aria-label | `Menü` | — |

## A.3 Notfall-Leiste

Die gesamte Leiste ist ein Telefon-Link.

| Element | Text |
|---|---|
| aria-label der Leiste | `Fixify im Notfall anrufen: 0660 8356548` |
| Signalwort | `Notfall?` |
| Zusatz, **nur ab 980px** sichtbar | `Schlüsseldienst · Rohrreinigung · Strom & Heizung — direkt anrufen:` |
| Zusatz, **unter 980px** sichtbar | `Direkt anrufen:` |
| Telefonnummer | `0660 8356548` |

## A.4 Mobiles Menü

| Element | Text |
|---|---|
| Panel, aria-label | `Hauptnavigation` |
| Randmarke über der Liste | `Navigation` |
| Nav-Einträge | Nummern `01`–`06` plus die sechs Beschriftungen aus A.2 [DUPLIKAT – identisch mit der Kopfzeilen-Navigation] |
| Footer-Eyebrow | `Direkt erreichbar` [DUPLIKAT – auch im Hero und im Kontaktbereich] |
| Telefon-Link | `0660 8356548` |
| E-Mail-Link | `[EMAIL-PLATZHALTER]` |
| Knopf | `Anfrage starten →` |

Der Pfeil `→` ist in allen Knöpfen für Screenreader ausgeblendet.

## A.5 Dock (mitlaufender Schnellzugriff)

| Element | Label / Tooltip | Ziel | Anmerkung |
|---|---|---|---|
| Nav, aria-label | `Schnellzugriff` | — | — |
| 1 | `Anrufen` (aria-label: `Fixify anrufen`) | `tel:+436608356548` | einziges farbig geführtes, primäres Element |
| 2 | `Anfrage` | `#anfrage` | — |
| 3 | `Leistungen` | `#leistungen` | — |
| 4 | `Richtpreise` | `#preise` | — |
| 5 | `FAQ` | `#faq` | — |

## A.6 Fußbereich

### Schluss-CTA

| Element | Text |
|---|---|
| Randmarke | `07 — Kontakt` |
| H2, Zeile 1 | `Ihr Problem wartet nicht.` |
| H2, Zeile 2 | `Starten Sie jetzt Ihre Anfrage.` |
| Fließtext | `Ein paar Angaben genügen – einfach, sicher und unverbindlich.` |
| Knopf primär | `Anfrage starten →` → `#anfrage` |
| Knopf sekundär | `Jetzt anrufen` → `tel:+436608356548` |

Vertrauenszeile, drei Marken:
- `✓ Unverbindlich` [DUPLIKAT – auch im Anfrageformular]
- `✓ Kostenübersicht vor Arbeitsbeginn`
- `✓ Österreichweit`

### Kontaktspalte

| Element | Text |
|---|---|
| Spaltenkopf | `Direkt erreichbar` [DUPLIKAT] |
| Telefon-Link | `0660 8356548` |
| E-Mail-Link | `[EMAIL-PLATZHALTER]` |
| Fließtext | `Telefon, Nachricht oder Formular – Sie erreichen immer dieselbe Stelle.` |

### Linkspalten

**Spalte „Fixify"**

| Text | Ziel |
|---|---|
| `Über Fixify` | `#start` |
| `Ablauf` | `#ablauf` |
| `Qualität` | `#qualitaet` |
| `Kontakt` | `#kontakt-bereich` |

`[PRÜFEN]` Der Link heißt **„Über Fixify"**, führt aber auf den Seitenanfang. Eine
Über-uns-Sektion existiert nicht. Entweder umbenennen oder beim Neubau eine echte
Über-uns-Sektion vorsehen — Entscheidung liegt beim Auftraggeber.

**Spalte „Service"**

| Text | Ziel |
|---|---|
| `Alle Leistungen` | `#leistungen` |
| `Preisübersicht` | `#preise` |
| `Notdienst` | `#anfrage` |
| `FAQ` | `#faq` |

`[PRÜFEN]` Der Link heißt **„Notdienst"**, die zugehörige FAQ-Antwort formuliert aber
bewusst vorsichtig („Für dringende Fälle können Sie ‚so bald wie möglich' auswählen. Die
Verfügbarkeit hängt von Berufsgruppe, Region und Zeitpunkt ab."). Ein Footer-Link, der
schlicht „Notdienst" heißt, verspricht mehr als die Antwort hält.

**Spalte „Unternehmen"**

| Text | Ziel |
|---|---|
| `Impressum` | `/impressum` |
| `Datenschutz` | `/datenschutz` |

### Fußzeile

| Element | Text |
|---|---|
| Logo, aria-label | `Fixify, zum Seitenanfang` |
| Logo, sichtbarer Text | `fixify` |
| Claim | `Ihr Ansprechpartner für Reparatur, Montage und Notfälle in ganz Österreich.` |
| Copyright links | `© 2026 Fixify. Alle Rechte vorbehalten.` |
| Zeile rechts | `Sicher · Transparent · Österreichweit` |

`[PRÜFEN]` Die Jahreszahl `2026` steht fest im Text. Beim Neubau entweder automatisch
aus dem Systemdatum erzeugen oder bewusst als feste Zahl belassen — nicht versehentlich
veralten lassen.

---

# TEIL B — Startseite (`/`)

## B.1 Meta-Daten

| Feld | Wert |
|---|---|
| `html lang` | `de-AT` |
| Meta Title | `Fixify – Ein Ansprechpartner. Für alles im Haus. Österreichweit.` |
| Meta Description | `Reparatur, Montage und Notfälle rund um Haus und Wohnung in Österreich. Sagen Sie uns kurz, worum es geht – Fixify kümmert sich um den Rest. Anrufen, schreiben oder Formular.` |
| theme-color | `#073b3a` — **einziger Meta-Wert, der sich ändert:** Das ist das Dunkelgrün der alten Gestaltung. Beim Neubau auf die neu gewählte Seitenfläche setzen (die Farbe wird in Prompt 1 entschieden), sonst zeigt die Browserleiste eine Farbe, die auf der Seite nicht mehr vorkommt. |
| og:type | `website` |
| og:title | `Fixify – Ein Ansprechpartner. Für alles im Haus. Österreichweit.` [DUPLIKAT – identisch mit Meta Title] |
| og:description | `Reparatur, Montage und Notfälle rund um Haus und Wohnung in Österreich. Sagen Sie uns kurz, worum es geht – Fixify kümmert sich um den Rest.` |
| og:locale | `de_AT` |
| og:image | `/og-fixify.png` (1200 × 630, PNG) |
| og:image:alt | `Fixify – Ihr Ansprechpartner für Reparatur, Montage und Notfälle in ganz Österreich.` |
| twitter:card | `summary_large_image` |

**Text im OG-Bild** (in die Grafik eingebrannt, nicht als HTML vorhanden):
- `fixify`
- `Ihr Ansprechpartner für Reparatur, Montage`
- `und Notfälle in ganz Österreich.`
- `SICHER · TRANSPARENT · ÖSTERREICHWEIT`

**robots.txt:** `User-agent: *` / `Allow: /`

`[PRÜFEN]` Die `robots.txt` erlaubt die Indexierung, gleichzeitig setzt die
Server-Konfiguration `X-Robots-Tag: noindex` auf **alle** Seiten. Die Website ist damit
derzeit vollständig von Suchmaschinen ausgenommen. Das ist für eine Vorschau richtig,
für den Livegang falsch. Vor dem Start muss das aufgelöst werden.

## B.2 Hero

| Element | Text |
|---|---|
| Randmarke / Eyebrow | `01 — Anrufen · Schreiben · Formular. Alle drei Wege führen direkt zu uns.` |
| Eyebrow mit Strich | `Reparatur · Montage · Notfälle — in ganz Österreich` |
| H1, Zeile 1 | `Ein Ansprechpartner.` |
| H1, Zeile 2 | `Für alles im Haus.` |
| Fließtext | `Von der verstopften Leitung bis zur Montage: Sagen Sie uns kurz, worum es geht – Fixify kümmert sich um den Rest.` |
| Knopf primär | `Jetzt anrufen` → `tel:+436608356548` |
| Knopf sekundär | `Anliegen schildern →` → `#anfrage` |

**Richtwert-Zeile unter den Knöpfen** (eine zusammenhängende Zeile):

> `55–150 € pro Stunde` ` — Fixify-Richtwerte zur Orientierung. ` `Alle Richtpreise`

Der Wert `55–150 €` wird **berechnet**, nicht geschrieben: kleinster und größter
Stundenrichtwert aller 13 Leistungen (siehe Teil E.1). Ändert sich ein Preis, ändert
sich diese Zeile automatisch mit. **Beim Neubau genauso rechnen, nicht abtippen.**
`Alle Richtpreise` ist ein Link auf `#preise`.

### Trust-Zeilen

| Titel | Text |
|---|---|
| `Geprüfte Qualität` | `Qualifiziert, versichert, nachweislich befugt.` |
| `Klare Kosten` | `Kostenübersicht vor Arbeitsbeginn.` [DUPLIKAT – auch in der Vertrauensleiste] |
| `Direkt erreichbar` | `Anrufen, schreiben oder Formular.` [DUPLIKAT] |

**Mobil stehen diese drei Zeilen NACH dem Formular**, nicht davor.

### Illustration

| Element | Text |
|---|---|
| Alternativtext | `Flache Vektorillustration: Installateur in grüner Arbeitskleidung repariert kniend den Siphon unter einem Waschbecken, daneben ein Werkzeugkoffer und ein Smartphone mit Checkliste.` |
| Bildunterschrift | `Bild: Ein Anliegen, ein Termin, eine Ansprechperson – so sieht ein Fixify-Einsatz vor Ort aus.` |

`[PRÜFEN]` **Nicht wortwörtlich übernehmbar.** Der Alternativtext beschreibt das alte
Bild konkret; die Bildsprache wird vollständig neu erstellt. Beide Texte müssen zum
neuen Bild neu geschrieben werden — der Alternativtext beschreibt dann, was tatsächlich
zu sehen ist. Entfällt das Bild ersatzlos, entfallen beide Texte mit.
Die **Aussage** der Bildunterschrift („ein Anliegen, ein Termin, eine Ansprechperson")
gehört zur Positionierung und sollte erhalten bleiben.

Das Anfrageformular sitzt im Hero unter dem Anker `#anfrage` → siehe B.3.

## B.3 Anfrageformular (Anker `#anfrage`)

### Kopf

| Element | Text |
|---|---|
| Kennzeichnung links | `Anfrage — Formblatt` |
| Kennzeichnung rechts | `Ein Schritt, vier Angaben` |
| Einleitung | `Beschreiben Sie kurz Ihr Anliegen. Wir melden uns mit Terminvorschlag und Kostenrahmen zurück – vor Arbeitsbeginn erhalten Sie eine nachvollziehbare Kostenübersicht.` |

### Feld 1 — Leistung · **Pflicht**

| Element | Text |
|---|---|
| Label | `Gewünschte Leistung` |
| Erste Option | `Bitte auswählen` |
| Weitere Optionen | die 13 Leistungsnamen aus Teil E.1, in dortiger Reihenfolge |
| Fehlermeldung | `Bitte wählen Sie eine Leistung aus.` |

**Dynamischer Hinweis**, erscheint nach der Auswahl in einer höflich vorlesenden Region.
Aufbau:

> `Fixify-Richtwert: {Richtwert} pro Stunde. Anfahrt Wien: {Anfahrt}. Richtwerte dienen der Orientierung – die Kostenübersicht erhalten Sie vor Arbeitsbeginn. ` + einer der beiden Schlusssätze:

- Bei Maler, Fliesenleger, Bodenleger, Montage:
  `Bei diesen Arbeiten wird je nach Leistung nach m² oder lfm abgerechnet; oft wird vorab ein individueller Pauschalpreis vereinbart.`
- Bei allen übrigen neun Leistungen:
  `Falls eine kostenpflichtige Diagnose oder Besichtigung erforderlich ist, nennen wir Ihnen den Preis vor Beginn.`

Beispiel, wie es beim Installateur gerendert aussieht:

> `Fixify-Richtwert: 75–130 € pro Stunde. Anfahrt Wien: 39,90 €. Richtwerte dienen der Orientierung – die Kostenübersicht erhalten Sie vor Arbeitsbeginn. Falls eine kostenpflichtige Diagnose oder Besichtigung erforderlich ist, nennen wir Ihnen den Preis vor Beginn.`

### Feld 2 — Postleitzahl · **Pflicht**

| Element | Text |
|---|---|
| Label | `Postleitzahl` |
| Platzhalter | `z. B. 1010` |
| Fehlermeldung | `Bitte geben Sie eine vierstellige Postleitzahl ein, z. B. 1010.` |

### Feld 3 — Name · optional

| Element | Text |
|---|---|
| Label | `Ihr Name` + Zusatz ` (optional)` |
| Platzhalter | `Max Mustermann` |

Das optionale Namensfeld steht **bewusst nach** der Postleitzahl.

### Feld 4 — Kontakt · **Pflicht** (E-Mail **oder** Telefon)

| Element | Text |
|---|---|
| Label | `E-Mail oder Telefon` |
| Umschalter-Gruppe, aria-label | `Kontaktweg wählen` |
| Umschalter 1 | `E-Mail` |
| Umschalter 2 | `Telefon` |
| Platzhalter im E-Mail-Modus | `name@beispiel.at` |
| Hilfetext, immer sichtbar | `Eines von beidem genügt – damit wir uns bei Ihnen melden können.` |
| Fehlermeldung | `Bitte geben Sie eine E-Mail-Adresse oder eine Telefonnummer an.` |

**Telefon-Modus**, Länderauswahl (aria-label `Ländervorwahl`):

| Option | Nummern-Platzhalter |
|---|---|
| `+43 Österreich` | `664 1234567` |
| `+49 Deutschland` | `151 12345678` |
| `+39 Italien` | `312 345 6789` |
| `+423 Liechtenstein` | `660 123456` |
| `+41 Schweiz` | `78 123 45 67` |
| `+421 Slowakei` | `905 123 456` |
| `+386 Slowenien` | `31 234 567` |
| `+420 Tschechien` | `601 123 456` |
| `+36 Ungarn` | `20 123 4567` |

Bei plausibler Nummer erscheint ein `✓`.

### Feld 5 — Zeit · **Pflicht**

| Element | Text |
|---|---|
| Label | `Wann benötigen Sie Hilfe?` |
| Erste Option | `Bitte auswählen` |
| Option 1 | `So bald wie möglich` |
| Option 2 | `Heute` |
| Option 3 | `In den nächsten Tagen` |
| Option 4 | `Wunschtermin` |
| Fehlermeldung | `Bitte wählen Sie aus, wann Sie Hilfe benötigen.` |

Dieses Feld wird **nicht vorbelegt**.

### Feld 6 — Anliegen · optional

| Element | Text |
|---|---|
| Label | `Kurz zum Anliegen` + Zusatz ` (optional)` |
| Platzhalter | `Ein Satz genügt, z. B. „Abfluss in der Küche verstopft“.` |

### Verstecktes Feld gegen Spam-Bots

| Element | Text |
|---|---|
| Label (visuell versteckt) | `Firma` |

### Fortschritt

| Element | Text |
|---|---|
| Zähler | `{n} von 4 Angaben ausgefüllt` |

### Vertrauenssignale — **vor** dem Absende-Knopf, in Lesegröße

- `✓ Unverbindlich` [DUPLIKAT – auch im Fußbereich]
- `✓ Kostenübersicht vorab`
- `✓ Kostenlos anfragen`

### Absenden

| Element | Text |
|---|---|
| Knopf | `Anfrage senden →` |
| Datenschutz-Zeile | `Wie wir Ihre Daten verarbeiten, steht in der ` + Link `Datenschutzerklärung` (→ `/datenschutz`) + `.` |
| Telefon-Banderole **unter** dem Knopf | `Lieber direkt sprechen? ` + Link `0660 8356548` |

Jede Fehlermeldung erscheint mit einer runden Plakette mit dem Zeichen `!`.

### Erfolgszustand — ersetzt das Formular

| Element | Text |
|---|---|
| Häkchen-Kachel | `✓` |
| Überschrift | `Danke! Ihre Anfrage ist eingegangen.` |
| Fließtext | `Wir melden uns über die angegebene Kontaktmöglichkeit.` |
| Zeile fett | `Dringend? ` + Link `0660 8356548` |
| Knopf | `Weitere Anfrage senden` |

`[PRÜFEN]` Der Versand ist derzeit **simuliert** — es geht keine Anfrage irgendwohin.
Die Erfolgsmeldung „Ihre Anfrage ist eingegangen" ist damit auf der Live-Seite unwahr.
Vor dem Livegang muss der Formular-Endpunkt angebunden sein.

## B.4 Vertrauensleiste

Vier Zeilen, die Icons tragen keinen Alternativtext (rein dekorativ):

| Titel | Subline |
|---|---|
| `Ein Ansprechpartner` | `Von Anfrage bis Abschluss` |
| `Schnell erreichbar` | `Telefon, Nachricht, Formular` |
| `Klare Kosten` | `Vor Arbeitsbeginn` [DUPLIKAT – ähnlich im Hero] |
| `Qualität geprüft` | `Nach klaren Standards` |

## B.5 Leistungsraster (Anker `#leistungen`)

### Sektionskopf

| Element | Text |
|---|---|
| Randmarke | `02 — Leistungen` |
| H2 | `Das erledigen wir für Sie` |
| Lead | `Vom akuten Gebrechen bis zum geplanten Projekt – 13 Leistungsbereiche aus einer Hand. Jede Zeile nennt ihren eigenen Richtwert; angefragt wird überall gleich.` |

### Filter

| Element | Text |
|---|---|
| Checkbox-Label | `Nur kurzfristig verfügbare Leistungen` |
| Zähler, gefiltert | `{n} von 13 Leistungsbereichen` |
| Zähler, ungefiltert | `13 Leistungsbereiche` |

### Aufbau je Rasterzelle (13-mal, Daten aus Teil E.1)

| Element | Text |
|---|---|
| Nummer | zweistellig, `01` bis `13` (Reihenfolge im Raster, siehe E.1) |
| Chip, nur bei den vier kurzfristigen Leistungen | `Auch kurzfristig` |
| Name und Subline | aus Teil E.1 |
| Faktenzeile links | `Richtwert {Wert}/Std.` — z. B. `Richtwert 75–130 €/Std.` |
| Faktenzeile rechts, breite Zellen | `Anfahrt Wien {Wert}` — z. B. `Anfahrt Wien 39,90 €` |
| Faktenzeile rechts, schmale Zellen | `Anfahrt {Wert}` — z. B. `Anfahrt 39,90 €` |
| CTA in der Zelle | `Anfragen →` → `#anfrage` |
| Medaillon-Bild | dekorativ, ohne Alternativtext — **entfällt beim Neubau** (Bildsprache wird neu erstellt; ob es überhaupt wieder ein Bild je Leistung gibt, entscheidet die neue Designrichtung) |

Ein Klick auf `Anfragen →` springt zum Formular **und belegt dort die Leistung vor**.

## B.6 Ablauf (Anker `#ablauf`)

### Sektionskopf

| Element | Text |
|---|---|
| Randmarke | `03 — Ablauf` |
| H2 | `So funktioniert Fixify` |
| Lead | `Sie sagen uns, worum es geht. Wir kümmern uns um alles Weitere. Vier Stationen – und an jeder steht, was Sie bekommen.` |

### Die vier Stationen

**Station `01`**
- Titel: `Melden Sie sich`
- Text: `Anrufen, schreiben oder Formular ausfüllen. Ein Satz zum Anliegen genügt.`
- Abschlusszeile: `Sie erhalten: eine Ansprechperson`

**Station `02`**
- Titel: `Wir melden uns zurück`
- Text: `Sie erhalten Terminvorschlag und Kostenrahmen, bevor irgendetwas beginnt.`
- Abschlusszeile: `Sie erhalten: Termin und Kostenrahmen`

**Station `03`**
- Titel: `Wir erledigen es`
- Text: `Fachgerechte Ausführung zum vereinbarten Termin.`
- Abschlusszeile: `Sie erhalten: die erledigte Arbeit`

**Station `04`**
- Titel: `Sie bewerten uns`
- Text: `Ihre Rückmeldung hält die Qualität dauerhaft hoch.`
- Abschlusszeile: `Sie erhalten: Gehör bei uns`

`[PRÜFEN]` Station 04 verspricht „Sie bewerten uns", auf der Website gibt es aber
keinerlei Bewertungsmöglichkeit — die Bewertungssektion wurde bewusst entfernt, weil
keine echten Bewertungen vorliegen. Entweder gibt es einen echten Weg, Rückmeldung zu
geben (dann benennen), oder die Station wird umformuliert. **Nicht eigenmächtig
entscheiden.**

Dieser Abschnitt hat **bewusst keinen eigenen Handlungsknopf**. Er mündet direkt in die
Qualitätssektion. Das ist Absicht.

## B.7 Qualität (Anker `#qualitaet`)

### Sektionskopf

| Element | Text |
|---|---|
| Randmarke | `04 — Qualität` |
| H2 | `Verlässlich. Nachvollziehbar. Ohne Überraschungen.` |
| Lead | `Bei Fixify zählt nicht nur fachliches Können, sondern auch, dass Sie jederzeit wissen, woran Sie sind.` |

### Belegliste

Randmarke über der Liste: `Acht Belege`

| Nr. | Text |
|---|---|
| `01` | `Qualifizierte Fachkräfte` |
| `02` | `Nachweisliche Gewerbeberechtigung` |
| `03` | `Versicherte Ausführung` |
| `04` | `Kostenübersicht vor Arbeitsbeginn` |
| `05` | `Termintreue Ausführung` |
| `06` | `Laufende Qualitätskontrolle` |
| `07` | `Eine feste Ansprechperson` |
| `08` | `Unterstützung auch nach Abschluss` |

### Prüfkasten

| Element | Text |
|---|---|
| Überschrift | `Was geprüft wird, bevor jemand für uns tätig wird` |
| `01` | `Gewerbeberechtigung` |
| `02` | `Qualifikationsnachweise` |
| `03` | `Haftpflichtversicherung` |
| Fußnote | `Rückmeldungen und Qualitätsstandards werden laufend berücksichtigt.` |

### Illustration

| Element | Text |
|---|---|
| Alternativtext | `Flache Vektorillustration: Technikerin prüft eine Therme mit Wasserwaage und hält ein Tablet mit Prüf-Häkchen in der Hand.` |
| Bildunterschrift | `Bild: Prüfen gehört zur Arbeit – nicht zum Marketing.` |

`[PRÜFEN]` **Nicht wortwörtlich übernehmbar** — gleiche Lage wie beim Hero-Bild: Der
Alternativtext beschreibt das alte Bild und wird mit dem neuen Bild neu geschrieben.
Die Bildunterschrift „Prüfen gehört zur Arbeit – nicht zum Marketing." ist eine
inhaltliche Aussage und funktioniert unabhängig vom Bild — sie kann bleiben.

### Kennzahl-Kachel

| Element | Text |
|---|---|
| Zahl (zählt hoch) | `8×` |
| Text | `geprüft – für ein gutes Gefühl bei jedem Auftrag.` |
| Text darunter | `Unser Anspruch: Verlässlich erreichbar, transparent kommuniziert und fachgerecht ausgeführt.` |
| Knopf | `Jetzt anfragen` → `#anfrage` |

Die `8` bezieht sich auf die acht Belege darüber. Die Zahl muss ohne JavaScript und bei
reduzierter Bewegung sofort im Endzustand stehen.

## B.8 Richtpreise (Anker `#preise`)

### Sektionskopf

| Element | Text |
|---|---|
| Randmarke | `05 — Richtpreise` |
| H2 | `Richtpreise auf einen Blick` |
| Lead | `Fixify-Richtwerte zur Orientierung. Sie erhalten vor Arbeitsbeginn eine nachvollziehbare Kostenübersicht.` |

### Drei Rahmensätze — **vor** der Tabelle

- `✓ Richtwerte zur Orientierung, keine Endpreise.`
- `✓ Kostenübersicht vor Arbeitsbeginn.` [DUPLIKAT – sinngleich im Hero und in der Vertrauensleiste]
- `✓ Anfahrt transparent ausgewiesen.`

### Tabelle

Spaltenüberschriften (ab 720px sichtbar, darunter nur für Screenreader):

1. `Berufsgruppe`
2. `Fixify-Richtwert / Stunde`
3. `Anfahrt Wien`

Kartenlabels unter 720px (ersetzen die Spaltenköpfe optisch):

- `Richtwert/Std.`
- `Anfahrt Wien`

Zeileninhalt: Name, Subline, Richtwert und Anfahrt je Berufsgruppe — alle 13 Zeilen aus
Teil E.1, in dortiger Reihenfolge.

### Abschluss unter der Tabelle

| Element | Text |
|---|---|
| Fließtext | `Was Ihr Auftrag konkret kostet, hängt von Aufwand, Arbeitszeit und Material ab. Sagen Sie uns kurz, worum es geht – die Kostenübersicht erhalten Sie vor Arbeitsbeginn.` |
| Knopf | `Anfrage starten →` → `#anfrage` [DUPLIKAT – gleicher Knopftext im Fußbereich und in der Kopfzeile] |

### Rechtstext „Was diese Werte bedeuten" — vollständig

Überschrift: `Was diese Werte bedeuten`

Die fünf Absätze stehen **in Lesegröße**, nicht als Kleingedrucktes, nicht eingeklappt.
Der fett gesetzte Anfang gehört jeweils zum selben Absatz.

**1.** **Richtpreise.** Fixify-Richtpreise dienen ausschließlich der Orientierung. Die
tatsächlichen Kosten können abhängig von Auftrag, Aufwand, Qualifikation, Material,
Zeitpunkt und Fachbetrieb abweichen.

**2.** **Maler-, Fliesenleger-, Bodenleger- und Montagearbeiten.** Die Abrechnung
erfolgt je nach Leistung grundsätzlich nach m² (Quadratmeter) oder lfm (laufendem
Meter). In vielen Fällen wird jedoch bereits vor Arbeitsbeginn ein individueller
Pauschalpreis auf Basis des Aufwands und der Gegebenheiten vor Ort vereinbart.

**3.** **Anfahrt.** Anfahrt innerhalb Wiens: 19,90 € beim Schlüsseldienst, 39,90 € bei
allen anderen Fixify-Leistungen. Für andere Bundesländer können abweichende
Anfahrtskosten gelten.

[DUPLIKAT – wortgleich mit der FAQ-Antwort „Was kostet die Anfahrt?"]

**4.** **Zuschläge.** Außerhalb üblicher Geschäftszeiten können zusätzliche Zuschläge
anfallen. Diese werden vor Arbeitsbeginn transparent kommuniziert.

[DUPLIKAT – wortgleich mit der FAQ-Antwort „Fallen abends, am Wochenende oder an Feiertagen Zuschläge an?"]

**5.** **Diagnose und Besichtigung.** Je nach Leistung und Aufwand. Falls eine
kostenpflichtige Diagnose oder Besichtigung erforderlich ist, wird der Preis vor Beginn
der Leistung transparent kommuniziert.

[DUPLIKAT – wortgleich mit der FAQ-Antwort „Wird eine Diagnose oder Besichtigung extra verrechnet?"]

## B.9 FAQ (Anker `#faq`)

### Sektionskopf

| Element | Text |
|---|---|
| Randmarke | `06 — Fragen` |
| H2 | `Ihre Fragen, klar beantwortet.` |
| Lead | `Zwölf Fragen, die uns gestellt werden – geordnet nach dem, was vor einer Anfrage am häufigsten zu klären ist.` |

### Suchfeld

| Element | Text |
|---|---|
| Label | `Fragen durchsuchen` |
| Platzhalter | `z. B. Anfahrt, Termin, Zuschlag` |
| Zurücksetzen, aria-label | `Suche zurücksetzen` (sichtbares Zeichen: `×`) |
| Trefferzähler mit Suchbegriff | `{n} von 12 Fragen passen zu Ihrer Suche.` |
| Trefferzähler ohne Suchbegriff | `12 Fragen` |
| Leerzustand | `Keine Frage passt zu Ihrer Suche. Rufen Sie uns an – wir beantworten sie direkt.` |

### Fragen und Antworten

Nummerierung `01` bis `12`, Aufklapp-Zeichen `+` geschlossen und `−` geöffnet.
Der vollständige Wortlaut steht in Teil E.2 — **Reihenfolge und Wortlaut sind fix.**

### Abschluss

| Element | Text |
|---|---|
| Fließtext | `Ihre Frage ist nicht dabei? Rufen Sie uns an – wir beantworten sie direkt.` |
| Knopf | `0660 8356548` → `tel:+436608356548` |

## B.10 Kontakt und Fußbereich

Siehe **Teil A.6**. Anker der Sektion: `#kontakt-bereich`.

---

# TEIL C — Impressum (`/impressum`)

Diese Seite trägt `noindex`. Sie ist derzeit ein **Gerüst ohne Rechtstext**.

### Meta-Daten

| Feld | Wert |
|---|---|
| Meta Title | `Impressum – Fixify` |
| Meta Description | `Offenlegung und Anbieterkennzeichnung von Fixify.` |
| og:title | `Impressum – Fixify` [DUPLIKAT – identisch mit Meta Title] |
| og:description | `Offenlegung und Anbieterkennzeichnung von Fixify.` [DUPLIKAT] |
| robots | `noindex` |

Diese Werte werden erst beim Build gesetzt, nicht im Entwicklungsmodus — dort zeigt die
Seite noch den Titel der Startseite.

### Seitenweiter Platzhalter-Hinweis

| Element | Text |
|---|---|
| Balken, fetter Teil | `Platzhalter — Inhalte folgen` |
| Balken, Zusatz | `Diese Seite ist ein Gerüst ohne Rechtstext und vorerst von Suchmaschinen ausgenommen.` |
| Rücklink oben | `Zurück zur Startseite` → `/` |
| Rücklink unten | `Zurück zur Startseite` → `/` [DUPLIKAT – identischer Text oben und unten auf derselben Seite] |

### Kopf

| Element | Text |
|---|---|
| Randmarke | `Rechtliches — Impressum` |
| H1 | `Impressum` |
| Lead | `Offenlegung und Anbieterkennzeichnung. Die Felder werden mit den Unternehmensdaten befüllt, sobald sie vorliegen.` |

### Abschnitt `01` — `Medieninhaber und Diensteanbieter`

| Label | Wert |
|---|---|
| `Firmenwortlaut` | `[FIRMENWORTLAUT]` |
| `Rechtsform` | `[RECHTSFORM]` |

### Abschnitt `02` — `Anschrift`

| Label | Wert |
|---|---|
| `Sitz` | `[ADRESSE]` |

### Abschnitt `03` — `Kontakt`

| Label | Wert |
|---|---|
| `Telefon` | `0660 8356548` → `tel:+436608356548` |
| `E-Mail` | `[EMAIL-PLATZHALTER]` |

Hinweis: `Die E-Mail-Adresse steht zentral in der Projektkonfiguration und erscheint nach dem Eintragen automatisch an allen Stellen der Website.`

### Abschnitt `04` — `Register und Gewerbeberechtigung`

| Label | Wert |
|---|---|
| `GISA-Zahl / FN` | `[GISA/FN]` |

### Abschnitt `05` — `Aufsicht und Kammerzugehörigkeit`

| Label | Wert |
|---|---|
| `Behörde / Kammer` | `[AUFSICHTSBEHÖRDE/KAMMER]` |

### Abschnitt `06` — `Noch zu ergänzen`

Hinweis: `Weitere Pflichtangaben — etwa Unternehmensgegenstand, anwendbare Rechtsvorschriften und Hinweise zur Streitbeilegung — gehören hierher, sobald sie rechtlich geprüft vorliegen. Dieser Abschnitt bleibt bis dahin bewusst leer: Es wird kein Rechtstext vorformuliert.`

`[NICHT AUSLESBAR]` Der eigentliche Impressumstext existiert nicht. Alle Werte in eckigen
Klammern sind unbefüllte Platzhalter. Diese Inhalte müssen vom Auftraggeber kommen und
sind für einen österreichischen Livegang gesetzlich verpflichtend (§ 5 ECG, § 25
MedienG). **Beim Neubau bleiben es Platzhalter — keine Rechtstexte erfinden.**

---

# TEIL D — Datenschutzerklärung (`/datenschutz`)

Diese Seite trägt `noindex`. Auch sie ist ein **Gerüst**. Der Platzhalter-Balken und die
beiden Rücklinks sind identisch mit Teil C. [DUPLIKAT]

### Meta-Daten

| Feld | Wert |
|---|---|
| Meta Title | `Datenschutzerklärung – Fixify` |
| Meta Description | `Wie Fixify personenbezogene Daten verarbeitet.` |
| og:title | `Datenschutzerklärung – Fixify` [DUPLIKAT – identisch mit Meta Title] |
| og:description | `Wie Fixify personenbezogene Daten verarbeitet.` [DUPLIKAT] |
| robots | `noindex` |

Auch diese Werte werden erst beim Build gesetzt.

### Kopf

| Element | Text |
|---|---|
| Randmarke | `Rechtliches — Datenschutz` |
| H1 | `Datenschutzerklärung` |
| Lead | `Gerüst der Abschnitte nach DSGVO. Die Inhalte werden ergänzt, sobald Hosting, Formular-Endpunkt und Verantwortlicher feststehen.` |

### Abschnitt `01` — `Verantwortlicher`

| Label | Wert |
|---|---|
| `Verantwortlicher` | `[FIRMENWORTLAUT]` `[RECHTSFORM]` |
| `Anschrift` | `[ADRESSE]` |
| `Telefon` | `0660 8356548` → `tel:+436608356548` |
| `E-Mail` | `[EMAIL-PLATZHALTER]` |

### Abschnitt `02` — `Hosting`

| Label | Wert |
|---|---|
| `Hoster` | `[HOSTING-ANBIETER]` |
| `Serverstandort` | `[SERVERSTANDORT]` |

Hinweis: `Hier wird beschrieben, welche Daten der Hoster beim Aufruf verarbeitet (etwa Server-Logs) und auf welcher Rechtsgrundlage. Technischer Hinweis für diesen Abschnitt: Die Website lädt keinerlei Ressourcen von Dritt-Servern — Schriften, Bilder und Animationsbibliothek werden ausschließlich selbst ausgeliefert, es findet also kein Abfluss der Besucher-IP an Dritte statt.`

**Diese Zusage ist beim Neubau einzuhalten:** keine CDN-Einbindungen für Schriften,
Skripte, Icons oder Bilder. Sonst wird die Datenschutzerklärung unwahr.

### Abschnitt `03` — `Kontaktformular und Kontaktaufnahme`

| Label | Wert |
|---|---|
| `Status` | `[ENDPUNKT-ABHÄNGIG]` |

Hinweis: `Das Anfrageformular erhebt derzeit: gewünschte Leistung, Name (optional), Postleitzahl, E-Mail oder Telefon, Zeitpunkt und eine freie Beschreibung. Wohin diese Daten übermittelt und wie lange sie dort gespeichert werden, hängt vom noch offenen Versand-Endpunkt ab und wird ergänzt, sobald dieser feststeht.`

### Abschnitt `04` — `Speicherdauer`

| Label | Wert |
|---|---|
| `Anfragedaten` | `[ENDPUNKT-ABHÄNGIG]` |
| `Server-Logs` | `[SPEICHERDAUER LOGS]` |

### Abschnitt `05` — `Ihre Rechte als betroffene Person`

Hinweis: `Hierher gehören die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Beschwerderecht bei der Datenschutzbehörde — jeweils mit der Stelle, an die sich Betroffene wenden können.`

| Label | Wert |
|---|---|
| `Kontakt für Anfragen` | `[EMAIL-PLATZHALTER]` |
| `Aufsichtsbehörde` | `[AUFSICHTSBEHÖRDE/KAMMER]` |

`[NICHT AUSLESBAR]` Die eigentliche Datenschutzerklärung existiert nicht. **Beim Neubau
bleiben es Platzhalter — keine Datenschutztexte erfinden, auch keine „üblichen".**

**Es gibt keinen Cookie-Hinweis**, weil die Website keine Cookies setzt und keine
Dritt-Dienste einbindet. Beim Neubau gilt: Wer ein Analysewerkzeug, eine Karte oder ein
Schrift-CDN ergänzt, macht einen Cookie-Hinweis erforderlich.

---

# TEIL E — Zentrale Daten

## E.1 Die 13 Leistungsbereiche

Diese Tabelle ist die einzige Preisquelle der Website. Jeder Geldbetrag auf der Seite
muss hieraus ableitbar sein.

| # Tabelle | # Raster | Name | Subline | Richtwert/Std. | Anfahrt Wien | Hinweistyp | Kurzfristig |
|---|---|---|---|---|---|---|---|
| 1 | 01 | Installateur | Sanitär, Heizung & Gas | 75–130 € | 39,90 € | Diagnose | ja |
| 2 | 04 | Elektrotechniker | Strom, Leitungen & Anlagen | 80–140 € | 39,90 € | Diagnose | ja |
| 3 | 02 | Rohrreinigung | Abfluss & Kanal | 85–150 € | 39,90 € | Diagnose | ja |
| 4 | 03 | Schlüsseldienst | Türöffnung & Schlösser | 70–120 € | **19,90 €** | Diagnose | ja |
| 5 | 05 | Maler | Innen & Außen | 55–90 € | 39,90 € | Fläche | nein |
| 6 | 06 | Fliesenleger | Bad, Küche & Boden | 65–110 € | 39,90 € | Fläche | nein |
| 7 | 07 | Bodenleger | Parkett, Vinyl & Teppich | 60–100 € | 39,90 € | Fläche | nein |
| 8 | 08 | Montage | Aufbau und Abbau | 55–100 € | 39,90 € | Fläche | nein |
| 9 | 09 | Haushaltsgeräte-Techniker | Waschen, Kochen & Kühlen | 75–130 € | 39,90 € | Diagnose | nein |
| 10 | 10 | Klima- / Kältetechniker | Klimaanlage & Kühlung | 85–150 € | 39,90 € | Diagnose | nein |
| 11 | 11 | IT- / Netzwerktechniker | Computer, WLAN & Netzwerk | 70–140 € | 39,90 € | Diagnose | nein |
| 12 | 12 | SAT- / Antennentechniker | Empfang & Installation | 70–120 € | 39,90 € | Diagnose | nein |
| 13 | 13 | Smart-Home-Techniker | Vernetzung & Steuerung | 80–140 € | 39,90 € | Diagnose | nein |

**Zwei Reihenfolgen:** Preistabelle und Formular-Auswahl folgen Spalte „# Tabelle",
das Leistungsraster folgt Spalte „# Raster" (dort stehen die vier kurzfristigen
Leistungen zusammen an den Plätzen 01–04).

**19,90 € gilt ausschließlich für den Schlüsseldienst.**

Abgeleitete Werte:
- Stundenspanne für die Hero-Zeile: `55–150 €` (Minimum 55, Maximum 150 — **berechnen**)
- Anzahl Leistungsbereiche: `13`

## E.2 Die 12 FAQ — Fragen und Antworten wortwörtlich

Die Reihenfolge ist nach Einwandstärke sortiert: erst die Einstiegshürde, dann Tempo,
dann Wer und Qualität, dann Nachbetreuung, dann Kostendetails, zuletzt Verfügbarkeit.
**Reihenfolge und Wortlaut bleiben unverändert.**

**01 — Was kostet eine Anfrage?**
> Das Absenden Ihrer Anfrage ist unverbindlich. Die konkreten Kosten der Arbeit richten sich nach Aufwand, Arbeitszeit und Material und werden vor Arbeitsbeginn transparent dargestellt.

**02 — Wie schnell ist jemand bei mir?**
> Das hängt von Ort, Leistung, Auslastung und Dringlichkeit ab. Bei der Anfrage geben Sie Ihren gewünschten Zeitraum an und erhalten anschließend die passende Terminmöglichkeit.

**03 — Wer führt die Arbeiten aus?**
> Die Ausführung übernehmen qualifizierte Fachkräfte, mit denen Fixify zusammenarbeitet. Ihre Ansprechperson bleibt in jedem Fall Fixify – von der ersten Anfrage bis nach Abschluss der Arbeiten. Sie müssen sich um nichts weiter kümmern.

**04 — Wie wird die Qualität sichergestellt?**
> Fixify prüft unter anderem Gewerbeberechtigung, Qualifikationsnachweise und Haftpflichtversicherung, bevor jemand für uns tätig wird. Rückmeldungen und Qualitätsstandards werden laufend berücksichtigt.

**05 — An wen wende ich mich bei Rückfragen oder Problemen?**
> Immer an Fixify. Egal ob Terminverschiebung, Rückfrage zur Rechnung oder Nachbesserung – Sie brauchen nur eine Nummer. Alles Weitere klären wir intern.

**06 — Was passiert, wenn ich mit der Leistung nicht zufrieden bin?**
> Kontaktieren Sie uns mit den Details zu Ihrem Auftrag. Wir nehmen Ihr Anliegen ernst, dokumentieren den Fall und unterstützen Sie bei der Klärung.

**07 — Was kostet die Anfahrt?**
> Anfahrt innerhalb Wiens: 19,90 € beim Schlüsseldienst, 39,90 € bei allen anderen Fixify-Leistungen. Für andere Bundesländer können abweichende Anfahrtskosten gelten.

[DUPLIKAT – wortgleich mit Rechtstext-Absatz 3 unter der Preistabelle]

**08 — Ist ein Kostenvoranschlag kostenpflichtig?**
> Für Konsument:innen ist ein Kostenvoranschlag grundsätzlich unentgeltlich, sofern nicht vorab ausdrücklich etwas anderes vereinbart wurde. Wird ein Kostenvoranschlag erstellt, ist er gegenüber Verbraucher:innen grundsätzlich auch verbindlich, sofern der ausführende Betrieb nicht ausdrücklich das Gegenteil erklärt. Diese Regelungen betreffen den ausführenden Fachbetrieb – Fixify stellt sie hier als Verbraucherinformation bereit.

**09 — Fallen abends, am Wochenende oder an Feiertagen Zuschläge an?**
> Außerhalb üblicher Geschäftszeiten können zusätzliche Zuschläge anfallen. Diese werden vor Arbeitsbeginn transparent kommuniziert.

[DUPLIKAT – wortgleich mit Rechtstext-Absatz 4 unter der Preistabelle]

**10 — Wird eine Diagnose oder Besichtigung extra verrechnet?**
> Je nach Leistung und Aufwand. Falls eine kostenpflichtige Diagnose oder Besichtigung erforderlich ist, wird der Preis vor Beginn der Leistung transparent kommuniziert.

[DUPLIKAT – wortgleich mit Rechtstext-Absatz 5 unter der Preistabelle]

**11 — Gibt es einen Notdienst?**
> Für dringende Fälle können Sie „so bald wie möglich“ auswählen. Die Verfügbarkeit hängt von Berufsgruppe, Region und Zeitpunkt ab.

**12 — Ist Fixify in ganz Österreich verfügbar?**
> Fixify ist österreichweit ausgerichtet. Die konkrete Verfügbarkeit kann je nach Region und gewünschter Leistung variieren.

**Wichtig:** Diese zwölf Antworten sind die **einzige** Stelle der Website, an der
ausführende Fachkräfte erwähnt werden dürfen. In keiner anderen Sektion.

## E.3 Kontaktdaten

| Feld | Wert |
|---|---|
| Telefon, Anzeige | `0660 8356548` |
| Telefon, Link | `tel:+436608356548` |
| E-Mail | `[EMAIL-PLATZHALTER]` — **noch nicht vorhanden** |
| Anschrift | nicht vorhanden |
| Öffnungszeiten | nicht vorhanden |
| Social-Media-Profile | nicht vorhanden |

`[PRÜFEN]` Der Text `[EMAIL-PLATZHALTER]` ist auf der Live-Seite an **fünf Stellen
sichtbar**: im mobilen Menü, in der Kontaktspalte des Fußbereichs, im Impressum
(Abschnitt 03) und zweimal in der Datenschutzerklärung (Abschnitt 01 und 05). An den
ersten beiden Stellen ist er sogar als anklickbarer `mailto:`-Link hinterlegt und
öffnet damit ein leeres E-Mail-Programm. Für Besucher sieht das wie ein Fehler aus.
Vor dem Livegang muss die echte Adresse eingetragen werden — sie steht zentral an einer
Stelle und erscheint dann überall automatisch.

---

# TEIL F — Wortverbote und Inhaltsregeln

Diese Regeln gelten für **jeden** Text der Website und sind beim Neubau einzuhalten.

## Verbotene Wörter und Wendungen

- vermitteln, Vermittlung, Vermittlungsplattform
- Fachbetrieb finden, Fachkraft finden, passenden Betrieb suchen
- Partnerbetrieb, Partnernetzwerk, unsere Partner
- „Sie erhalten Kontakt zu …"

Grund: Fixify ist **alleiniger Ansprechpartner**, keine Vermittlung, und spricht in der
ersten Person Plural.

## Nie erwähnte Berufsgruppen

Glaser · Metalltechniker · Sicherheitstechniker · Tischler · Dachdecker · Spengler

## Preisregeln

- Nie: „Fixpreis", „WKO-Preis", „keine weiteren Kosten", „immer nur X €",
  pauschale Aufschläge wie „+100 %".
- Alle Stundenwerte sind ausdrücklich **Fixify-Richtwerte zur Orientierung**.
- `19,90 €` ausschließlich beim Schlüsseldienst.

## Weitere Regeln

- Keine erfundenen Bewertungen, Kundenstimmen, Zitate, Zahlen, Logos oder
  Auszeichnungen. **Keine Bewertungssektion** — sie wurde bewusst entfernt, weil keine
  echten Bewertungen vorliegen.
- Keine Dark Patterns: kein Countdown, keine künstliche Verknappung, keine erfundene
  Dringlichkeit. Die einzige freigegebene Formulierung ist **„auch kurzfristig"**.
- Erlaubte Sonderzeichen der alten Seite: `✓ → + − ×`. Keine Emoji.
  *(Ob diese Regel beim Neubau weitergilt, ist mit dem Auftraggeber zu klären.)*

---

# TEIL G — Offene Punkte und Prüfliste

Beim Neubau zu klären oder zu ergänzen:

| # | Punkt | Status |
|---|---|---|
| 1 | Kontakt-E-Mail — ersetzt `[EMAIL-PLATZHALTER]` an vier sichtbaren Stellen | offen |
| 2 | Formular-Endpunkt — Versand ist derzeit simuliert, die Erfolgsmeldung damit unwahr | offen |
| 3 | Impressum — sämtliche Pflichtangaben fehlen, für den Livegang gesetzlich erforderlich | offen |
| 4 | Datenschutzerklärung — sämtliche Inhalte fehlen | offen |
| 5 | `X-Robots-Tag: noindex` liegt auf allen Seiten und widerspricht der `robots.txt` | vor Livegang auflösen |
| 6 | Station 04 „Sie bewerten uns" ohne vorhandene Bewertungsmöglichkeit | klären |
| 7 | Footer-Link „Über Fixify" ohne Über-uns-Sektion | klären |
| 8 | Footer-Link „Notdienst" verspricht mehr als die FAQ-Antwort | klären |
| 9 | Jahreszahl `© 2026` fest im Text | klären |
| 10 | Schriftlizenz für die produktive Nutzung | offen |

## Vollständigkeitsprüfung — zwei Durchgänge

**Durchgang 1 — gegen den Quellcode.** Alle drei Routen wurden Abschnitt für Abschnitt
gegen den Quellcode abgeglichen:
Kopfzeile, Notfall-Leiste, mobiles Menü, Hero, Anfrageformular mit allen Feldern,
Platzhaltern, Hilfe- und Fehlertexten, Vertrauensleiste, Leistungsraster mit Filter und
Zähler, Ablauf, Qualität, Richtpreise mit Rechtstext, FAQ mit Suchfeld und
Leerzustand, Kontaktbereich, Fußzeile, Dock, Impressum, Datenschutz, Meta-Daten,
`robots.txt` und der in das OG-Bild eingebrannte Text.

Erfasst wurden auch Inhalte, die nur in bestimmten Zuständen sichtbar sind:
Fehlermeldungen, Erfolgszustand, Leerzustand der FAQ-Suche, die responsiven Varianten
der Notfall-Leiste und des Telefon-Knopfs, Tooltips im Dock, Alternativtexte,
Bildunterschriften und aria-Beschriftungen.

**Durchgang 2 — gegen die laufende Website.** Alle drei Routen wurden anschließend im
Browser aufgerufen und ihr gerenderter Text Zeile für Zeile gegen diese Datei
verglichen. Startseite, Impressum und Datenschutz stimmten überein.

Gefunden und ergänzt wurde dabei **eine Lücke**: Impressum und Datenschutzerklärung
tragen eigene Meta-Titel und -Beschreibungen, die erst beim Build gesetzt werden und im
Entwicklungsmodus unsichtbar sind. Sie stehen jetzt in Teil C und Teil D.

Nicht durch den Browser abgedeckt und deshalb aus dem Quellcode übernommen: die zwölf
FAQ-Antworten (im geschlossenen Aufklapper), die Formular-Fehlermeldungen, der
Erfolgszustand und der in das OG-Bild eingebrannte Text.
