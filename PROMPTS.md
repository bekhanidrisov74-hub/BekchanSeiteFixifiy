# Prompts für den Neubau der Fixify-Website

**Ziel:** Die Website bekommt ein neues Design. Inhalte, Anfrageformular und Regeln
bleiben, wie sie sind — die sind erprobt und gut.

---

## ▶ WO STEHE ICH GERADE?

> **Erledigt:** Prompt 1 (Designrichtung), Prompt 0 (Gerüst, Daten, Prüfskripte,
> Tokens, Schriften, Bausteine, Styleguide), die Schleife 3–10 (alle Sektionen) und
> Prompt 11 (Bildsprache und Bewegung).
>
> **Vor der Abnahme sind noch drei Dinge zu klären** — siehe „Vor Prompt 12" unten.
>
> **Dann: Prompt 12** — die Abnahme. Danach ist die Website fertig.

**Ein Prompt = eine frische Session.** Immer im Ordner `We Made it` öffnen. Nach
jedem Schritt hier nachsehen, welcher als Nächstes dran ist — nichts auswendig merken.

Die Reihenfolge ist **nicht** die Nummernfolge, weil Prompt 1 vorgezogen wurde und
Prompt 2 in Prompt 0 aufgegangen ist. Verbindlich ist diese Kette:

`1 ✅ → 0 ✅ → [Schleife: 3 → 10] ✅ → 11 ✅ → [Restpunkte] → 12`

### Vor Prompt 12 — drei Restpunkte

1. **Zwei Prüfskripte tragen noch die Sollwerte der ALTEN Gestaltung**
   (Fokusring Gold `#e3ad12`, `mark` Lime `#d8f36a`). Diese Farben wurden mit dem
   Designwechsel aufgehoben. **Freigabe erteilt:** Sollwerte auf Tinte `#0A3338`
   bzw. Orange `#F97316` umstellen. Die Prüfungen selbst bleiben unverändert
   bestehen — geändert wird nur der erwartete Wert, nie die Frage, ob geprüft wird.
2. **Lighthouse mobil liegt mit Median 95 genau auf der Schwelle.** Vor der Abnahme
   auf verlässlich über 95 bringen, sonst wird das Abnahme-Tor zum Münzwurf.
3. **`og-fixify.png` fehlt weiterhin.** Jetzt, wo die Zeichensprache existiert, kann
   es daraus entstehen. Sonst zeigt `og:image` in `index.html` auf eine 404.

---

## Was in diesem Ordner liegt

**Dieser Ordner IST das neue Projekt:** `C:\Users\gesch\Downloads\We Made it`
Das Projektgerüst (Vite, React, Tailwind) entsteht in Prompt 0 um diese Dateien herum.

| Datei | Rolle |
|---|---|
| `PROMPTS.md` (diese Datei) | Die Prompts. Der Reihe nach abarbeiten, jeweils in einer frischen Session. |
| `CLAUDE.md` | Alle eingefrorenen Regeln. Claude Code liest sie automatisch bei jeder Session — deshalb liegt sie im Wurzelverzeichnis und wird nicht verschoben. |
| `CONTENT_SOURCE.md` | Jeder Text der bestehenden Website, wortwörtlich, nach Seiten und Abschnitten sortiert. Die verbindliche Inhaltsquelle. |
| `docs/` | Ergebnis von Prompt 1: `DESIGNRICHTUNG.md` mit allen Gestaltungsentscheidungen und `designrichtung-styletile.html`. Prompt 2 liest daraus. |

Das alte Projekt liegt unter `C:\Users\gesch\Downloads\Bekhan Fixify 16.08`. Aus ihm
werden nur drei Dinge übernommen: die drei Datendateien (`src/data/`), die
inhaltsbezogenen Prüfskripte (`tools/`) und das Formularverhalten als Referenz. Alles
Übrige — Gestaltung, Komponenten, Bilder, Schriften — wird neu gemacht.

## Bildsprache: alles neu

**Sämtliche Assets werden von Grund auf neu erstellt.** Die Linolschnitt-Icons, die
Job-Medaillons und die beiden Szenen-Illustrationen der alten Seite werden **nicht**
übernommen. Es kommt ein vollständig anderes Designsystem zum Einsatz.

Zwei Folgen, die in den Prompts berücksichtigt sind:

1. `services.ts` importiert 26 Bilder und trägt die Felder `icon` und `medallion`.
   Beides wird beim Übernehmen **entfernt** (Prompt 0). Die Textwerte der Datei —
   Namen, Sublines, Preise — bleiben unangetastet.
2. Die Alternativtexte und Bildunterschriften in `CONTENT_SOURCE.md` (Hero und
   Qualität) beschreiben die **alten** Bilder konkret. Sie sind der einzige Text der
   Website, der **nicht** wortwörtlich übernommen werden kann — er muss zu den neuen
   Bildern neu geschrieben werden. Alles andere bleibt wortgleich.

---

## Der Grundgedanke — zwei Schichten

Das ist die wichtigste Idee dieser ganzen Sammlung. Wenn du nur eine Sache aus diesem
Dokument mitnimmst, dann diese:

> **Inhaltsschicht = eingefroren. Designschicht = frei.**

Der übliche Fehler beim Redesign ist, dass ein Modell „beim Aufräumen" Texte glättet,
Formularfelder zusammenlegt, FAQ-Antworten kürzt oder Preise rundet. Jede dieser
Änderungen sieht einzeln harmlos aus und kostet dich am Ende genau das, was an der
alten Seite gut war.

Deshalb steht in **jedem** Prompt unten ein Block „Eingefroren" — und deshalb liegen die
Regeln zusätzlich in `CLAUDE.md`, damit sie in jeder Session gelten, auch wenn du
den Prompt mal verkürzt.

**Eingefroren:** alle Texte · die 13 Leistungen mit ihren Werten · die 12 FAQ · die
Rechtstexte · Telefonnummer · Wortverbote · Preisregeln · das komplette
Formularverhalten · Barrierefreiheit · Meta-Daten.

**Frei:** Farben · Schrift · Rundungen · Schatten · Raster · Ikonografie · Bildsprache ·
Abstände · Animation · Sektionsreihenfolge · alle Bauformen (Header, Dock, Menü).

---

## Die Designentscheidung ist gefallen

Das neue Designsystem steht fest: **„Textla"** von Refero —
https://styles.refero.design/style/fb812ddb-d7c0-4540-82d7-1562dff16f09

**Übernommen wird alles außer der Farbpalette:** Typografie, Formensprache, die harten
Versatzschatten, Pill-Knöpfe, 40px-Karten, Sektionsrhythmus, die handgezeichneten
Linien-Illustrationen. **Die Farben sind die eigenen Markenfarben.**

## Die Farbpalette

| Textla-Rolle | Textla-Original | Fixify |
|---|---|---|
| Tinte — Text, Rahmen, Icons, Schatten | Forest Ink `#10380b` | **`#0A3338`** primary / brandText |
| Text auf dunklen Flächen | Snowcap `#ffffff` | **`#FFFFFF`** primaryForeground |
| Akzent, Haupt-CTA | Marigold `#fce519` | **`#F97316`** secondary · **`#FF6B00`** orange |
| Umriss-Akzent | Vivid Fern `#30be60` | **`#33C4D1`** cyan (Techniker) · **`#0B7D88`** cyanDark |
| Knopfzustände | — (hat Textla nicht) | **`#08292D`** primaryDark · **`#062124`** primaryPressed |
| Verlaufsmitte | — (Textla ist flach) | **`#124C54`** primaryGradientMid |
| **Seitenfläche** | Sunlit Cream `#f2ee98` | **fehlt — muss entschieden werden** |
| **Kartenfläche** | Parchment `#fefde6` | **fehlt — eine Stufe heller als die Seitenfläche** |

### Die eine Lücke: es gibt keine Hintergrundfarbe

Die Palette nennt Tinte, Akzente und Zustände, aber keine Fläche. Textla lebt aber
genau davon: eine warme, **nie weiße** Seitenfläche, die alles trägt. Ohne diese
Entscheidung fällt das System auf reines Weiß zurück — und damit auf die generische
SaaS-Seite, die es gerade nicht sein soll.

Zwei stimmige Wege, beide mit dem Teal als Tinte:

| Weg | Seitenfläche | Tinte darauf | Charakter |
|---|---|---|---|
| **warmes Papier** (Empfehlung) | z. B. `#F6F2EA` | 12,18:1 | näher an Textla, lässt das Orange leuchten |
| kühles Papier | z. B. `#EDF3F3` | 12,12:1 | harmoniert mit Teal und Cyan, dämpft das Orange |

Reines Weiß ergäbe 13,61:1 — technisch top, aber es nimmt dem System seinen Charakter,
und Textla verbietet es ausdrücklich als Seitenfläche.

Prompt 1 verlangt deshalb, dass dir zwei bis drei konkrete Flächenwerte
**vorgeschlagen und gezeigt** werden, bevor gebaut wird.

## Kontraste — vorab geprüft

Alle Werte nachgerechnet. Die tragenden Paarungen sind exzellent, aber **zwei Fallen**
stecken darin, die man ohne Nachrechnen übersieht.

| Paarung | Verhältnis | Urteil |
|---|---|---|
| Teal `#0A3338` als Text auf hellem Papier | 12,2:1 | AAA |
| Weiß auf Teal (dunkle Bänder) | 13,61:1 | AAA |
| Weiß auf primaryDark / primaryPressed | 15,4 / 16,8:1 | AAA |
| Weiß auf Verlaufsmitte `#124C54` | 9,60:1 | AAA |
| Cyan `#33C4D1` auf Teal | 6,45:1 | AA |
| Orange `#F97316` auf Teal | 4,85:1 | AA |
| **Weiß auf Orange `#F97316`** | **2,80:1** | **fällt durch — Falle 1** |
| **Orange als Text auf hellem Grund** | **2,80:1** | **fällt durch** |
| **Cyan als Text auf hellem Grund** | **2,11:1** | **fällt durch — Falle 2** |
| cyanDark `#0B7D88` als Text auf Weiß | 4,88:1 | AA |
| cyanDark auf Teal | 2,79:1 | fällt durch |

### Falle 1 — der Orange-Knopf verträgt keine weiße Schrift

`primaryForeground: #FFFFFF` stimmt für alle **Teal**-Flächen (13,61:1). Auf dem
**Orange** ergibt Weiß nur 2,80:1 und fällt durch. Der Haupt-CTA braucht dort
**Teal-Schrift auf Orange** (4,85:1).

Das ist kein Bruch mit dem System, sondern genau dessen eigene Regel: Auch Textlas
Signatur-Knopf ist Marigold mit dunkler Tinte darauf, nie mit weißer.

### Falle 2 — Orange und Cyan können auf hellem Grund kein Text sein

Beide liegen unter 3:1. Sie funktionieren als **Fläche, als Rahmen auf Dunkel und als
Zierform** — aber nicht als Schrift auf dem Papier und **nicht als Fokusring auf
hellem Grund**. Genau dorthin greift man beim Gestalten aber zuerst, weil es die
Akzentfarben sind.

Für Fokusringe und Feldrahmen auf heller Fläche gilt deshalb: **Teal `#0A3338`**
(13,61:1). Muss ein Akzentton als Text erscheinen, ist **cyanDark `#0B7D88`**
(4,88:1) die einzige Farbe, die das trägt — und die wiederum nicht auf dunklem Teal
(2,79:1).

### Der Verlauf

`#124C54` ist als Verlaufsmitte gedacht. Textla ist ein **flaches** System — weiche
Verläufe gehören nicht zu seiner Sprache. Weiße Schrift ist auf der gesamten Strecke
von `#0A3338` bis `#124C54` sicher (13,61:1 bis 9,60:1), ein dunkles Band mit
Teal-Verlauf ist also unbedenklich. Auf Knöpfen, Karten und kleinen Flächen bleibt es
besser flach.

## Bildsprache und offene Fragen

**Bildsprache:** Handgezeichnete, flache Linien-Illustrationen in einer Tinte.
**Keine Fotos** — das System sieht Fotografie praktisch nicht vor, und das
Stockfoto-Verbot aus den Inhaltsregeln bleibt ohnehin bestehen.

**Offen 1:** Gilt das alte Emoji-Verbot weiter (erlaubt waren nur `✓ → + − ×`)? Das
Referenzsystem arbeitet mit Linien-Icons in gefüllten Kreisen — Icons sind also
gesetzt. Es geht nur darum, ob im **Fließtext** Emoji auftauchen dürfen. Empfehlung:
beim Verbot bleiben, es passt zur Seriosität.

**Offen 2:** Cyan ist als „Techniker" gekennzeichnet. Sollen die 13 Gewerke farblich
in Gruppen zerfallen — Handwerk in Orange, Technik in Cyan? Das wäre eine inhaltliche
Aussage, keine Dekoration. Prompt 1 fragt danach.

---

## Reihenfolge auf einen Blick

| # | Prompt | Ergebnis | Neue Session? |
|---|---|---|---|
| 1 | Designrichtung | **erledigt** — Entscheidungen liegen in `docs/DESIGNRICHTUNG.md` | — |
| 0 | **Projekt + Designsystem** | Gerüst, Daten, Prüfskripte, Tokens, Schriften, Bausteine, Styleguide-Seite | **ja ← hier weiter** |
| 2 | — | in Prompt 0 aufgegangen | — |
| 3 | Kopf, Navigation, Anruf-Wege | Header + mobile Navigation + Dauer-Anrufweg | ja |
| 4 | **Hero + Anfrageformular** | Der wichtigste Schritt. Formular verhaltensgleich. | ja |
| 5 | Vertrauensleiste + Leistungsraster | 13 Leistungen, Klick belegt Formular vor | ja |
| 6 | Ablauf + Qualität | Prozess-Schritte, Qualitätsversprechen | ja |
| 7 | Richtpreise | Tabelle + Kartenmodus + Rechtstext | ja |
| 8 | FAQ | 12 Fragen, Reihenfolge und Wortlaut fix | ja |
| 9 | Kontakt & Footer | Abschluss-CTA, Footer, Rechtslinks | ja |
| 10 | Rechtsseiten | `/impressum`, `/datenschutz` | ja |
| 11 | **Bildsprache & Bewegung** | Eigene Zeichensprache, Bewegungsvokabular, jede Sektion veredelt | ja |
| 12 | Abnahme | Alle Prüfskripte, Lighthouse, Restliste | ja |

**Warum je eine frische Session?** Weil ein langer Verlauf das Modell dazu bringt,
frühere Entscheidungen aus dem Gedächtnis zu zitieren statt sie in den Dateien
nachzulesen — und dabei driftet es. Jede Session liest `CLAUDE.md` und
`CONTENT_SOURCE.md` frisch. Das ist der eigentliche Trick an dieser Aufteilung.

---

# Prompt 0 — Projekt anlegen und Designsystem bauen

> **Ergebnis:** Ein lauffähiges Projekt mit allen Daten, Regeln und Prüfskripten —
> **und** dem fertigen Designsystem, sichtbar auf einer Styleguide-Seite. Danach kann
> man zum ersten Mal etwas anschauen.

Dieser Prompt enthält den früheren Prompt 2. Beide getrennt zu fahren hieße, einen
Schritt zu machen, der nichts Sichtbares liefert — das Gerüst allein ist eine leere
Seite. Zusammen ergeben sie einen Schritt mit einem Ergebnis, das man beurteilen kann.

**Die Referenz steht ganz oben im Prompt**, mit allen Entscheidungen aus Prompt 1.

```text
DIE REFERENZ, nach der gebaut wird:
https://styles.refero.design/style/fb812ddb-d7c0-4540-82d7-1562dff16f09

Das ist das Designsystem "Textla". Wir übernehmen es vollständig — Typografie,
Formensprache, Pill-Knöpfe, 40px-Karten, harte 8px-Versatzschatten statt weicher,
8px-Abstandsraster, 1200px-Rasterbreite, Sektionsrhythmus 80-120px, Wechsel aus
heller Fläche und dunklen Bändern, handgezeichnete Linien-Illustrationen. Lies dort
auch den Abschnitt DESIGN.md mit den Tokens und den Do's and Don'ts.

NUR DIE FARBEN SIND UNSERE EIGENEN. Die Farbrollen des Systems bleiben, nur die
Werte ändern sich. Alle Entscheidungen dazu wurden bereits getroffen und stehen in
docs/DESIGNRICHTUNG.md — lies die Datei, sie ist verbindlich.

Ich baue meine bestehende Fixify-Landingpage neu. Die INHALTE bleiben komplett und
unverändert, nur das DESIGN wird neu gemacht.

Altes Projekt: C:\Users\gesch\Downloads\Bekhan Fixify 16.08
Neues Projekt: C:\Users\gesch\Downloads\We Made it

Der neue Projektordner existiert bereits und ist dein Arbeitsverzeichnis. Darin
liegen schon: CLAUDE.md, CONTENT_SOURCE.md, PROMPTS.md und der Ordner docs/ mit
DESIGNRICHTUNG.md und designrichtung-styletile.html. Diese Dateien NICHT verschieben,
NICHT umbenennen, NICHT überschreiben — das Projektgerüst wird um sie herum gebaut.
Falls dein Gerüst-Werkzeug ein leeres Verzeichnis verlangt: Gerüst woanders erzeugen
und hineinkopieren, niemals den Ordner leeren.

Lies vor dem Anfangen: CLAUDE.md, docs/DESIGNRICHTUNG.md, CONTENT_SOURCE.md.

=========================================================================
TEIL A — PROJEKT UND DATEN
=========================================================================

A1. Prüfe als Allererstes, ob das alte Projekt noch auf dem Stand steht, aus dem
    CONTENT_SOURCE.md erfasst wurde:
      git -C "C:\Users\gesch\Downloads\Bekhan Fixify 16.08" log -1 --oneline
    Erwartet: 1b53a8f (AEA-3). Steht dort etwas anderes, MELDE das und warte auf
    meine Antwort — sonst kopierst du eine ältere FAQ-Reihenfolge oder andere
    Preise als die, die in CONTENT_SOURCE.md stehen.

A2. Lege das Projekt an: Vite + React + TypeScript + Tailwind CSS.
    Diesen Stack bitte beibehalten — nicht weil er heilig ist, sondern weil die
    Datendateien und Prüfskripte dadurch unverändert weiterlaufen.
    Richte den @-Pfad-Alias und eine cn()-Utility (clsx + tailwind-merge) ein.

A3. Kopiere aus dem alten Projekt nach src/data/:
      src/data/services.ts   13 Leistungen, Preise, Hinweistexte, Richtwert-Spanne
      src/data/faq.ts        12 Fragen und Antworten
      src/data/contact.ts    Telefonnummer, E-Mail-Platzhalter
    Verändere KEINE Textwerte, KEINE Preise, KEINE Reihenfolge.

    EINZIGE erlaubte Änderung an services.ts: Die 26 Bild-Importe am Dateikopf sowie
    die Felder "icon" und "medallion" aus dem Interface und aus allen 13 Einträgen
    ENTFERNEN. Die Bildsprache wird vollständig neu erstellt, die alten
    Linolschnitt-Icons und Job-Medaillons werden nicht übernommen. Kopiere KEINE
    Bilddateien aus dem alten Projekt. Danach muss services.ts ohne jeden Bildbezug
    übersetzen; alle Textwerte, Preise und RICHTWERT_SPANNE bleiben unverändert.

A4. Lege die Gewerke-Farbgruppen als EIGENES Datenfeld neben services.ts an
    (z. B. src/data/gruppen.ts) — services.ts selbst bleibt unberührt:
      Handwerk (Orange):  installateur, elektrotechniker, rohrreinigung, schluessel,
                          maler, fliesenleger, bodenleger, montage
      Technik  (Cyan):    haushaltsgeraete, klima, it, sat, smarthome
    Die Gruppe darf NIE über Farbe allein laufen — immer gepaart mit Label oder
    Icon-Motiv, in Graustufen erkennbar. Details in docs/DESIGNRICHTUNG.md.

A5. Kopiere diese 13 Prüfskripte aus tools/ des alten Projekts nach tools/ und
    richte sie so ein, dass sie im neuen Projekt laufen:
      _seriositaet.mjs  _a11ytest.mjs  _overflowtest.mjs  _formtest.mjs
      _reibungstest.mjs  _phonetest.mjs  _faqtest.mjs  _erstblick.mjs
      _ctatest.mjs  _routestest.mjs  _hydrationtest.mjs  _seccmp.mjs
      _lighthouse.mjs
    Manche greifen auf IDs der alten Komponenten zu (#leistung, #anfrage, #plz,
    #zeit). Passe die Skripte NICHT inhaltlich an — behalte stattdessen diese IDs
    beim Neubau bei. Trage in tools/OFFEN.md ein, welche Skripte erst laufen können,
    wenn die zugehörige Sektion gebaut ist.

A6. Richte die drei Routen ein: / , /impressum , /datenschutz — mit dem
    Prerender-Verfahren des alten Projekts als Vorlage (dort tools/prerender.mjs,
    src/entry-server.tsx und das build-Skript in package.json). In prerender.mjs
    stehen bereits die eigenen Meta-Titel und -Beschreibungen der beiden
    Rechtsseiten sowie deren noindex — diese Werte unverändert übernehmen.
    Inhaltlich vorerst nur Platzhalter-Überschriften.

A7. index.html: lang="de-AT", Title, Description und die Open-Graph-Angaben
    wortwörtlich aus CONTENT_SOURCE.md, Abschnitt "Meta-Daten".
    EINZIGE Ausnahme: theme-color wird #F6F2EA (die neue Seitenfläche) statt des
    alten #073b3a.

=========================================================================
TEIL B — DAS DESIGNSYSTEM
=========================================================================

B1. Tailwind-Theme mit allen Tokens. Maße und Struktur aus der Referenz, Farben aus
    unserer Palette:

      Fläche      #F6F2EA   warmes Papier, Seitenfläche
      Karte       #FCFAF4   eine Stufe heller
      Tinte       #0A3338   Text, Rahmen, Icons, Schatten
                            (#08292D Hover, #062124 gedrückt)
      auf Dunkel  #FFFFFF
      Akzent      #F97316   Haupt-CTA        (Variante #FF6B00)
      Zweitakzent #33C4D1   Technik-Gruppe   (dunkel #0B7D88)
      Verlauf     #124C54   nur für dunkle Bänder

    Dazu: Typo-Skala, Abstandsskala (Basis 8px), Rundungen (Knöpfe und Eingaben als
    volle Pille, Karten und Bilder 40px, Navigation 16px), harter Versatzschatten
    8px 8px 0 0 in der Tinte, Rasterbreite 1200px, Sektionsabstand 80-120px.
    In Komponenten steht NIE ein roher Hex-Wert — alles über Tokens.

    Don'ts der Referenz gelten: keine weichen Schatten, kein Weiß als Seitenfläche,
    kein 0px-Radius, die Displayschrift nie unter 20px.

B2. VIER NACHGERECHNETE FARBREGELN — sie gehören in die Tokens, nicht in Einzelfälle:

    a) Orange als Fläche erreicht auf #F6F2EA nur 2,51:1, nötig sind 3:1 für
       Bedienelemente. Jeder Orange-Knopf trägt einen 1px-Rahmen in der Tinte.
       Der Rahmen ist Teil des Knopf-Tokens.
    b) Dasselbe für Cyan, dort noch schärfer: #33C4D1 als Fläche erreicht nur
       1,89:1. Jede cyanfarbene Fläche, die bedienbar ist oder deren Kante etwas
       bedeutet, bekommt denselben Tintenrahmen.
    c) cyanDark #0B7D88 als Text: auf Karte 4,68:1 (AA, knapp), auf Papier nur
       4,37:1 (durchgefallen). Nur auf Kartenfläche oder Weiß einsetzen. Im Zweifel
       Text in der Tinte setzen und Cyan nur als Form verwenden.
    d) Karte gegen Fläche sind nur 1,07:1 — die Karte ist über ihre Füllung
       praktisch unsichtbar. Sie liest sich AUSSCHLIESSLICH über den 1px-Tintenrahmen
       und den harten Versatzschatten. Beides gehört fest ins Karten-Token; eine
       Karte ohne Rahmen und Schatten gibt es nicht. (Die Referenz löst es genauso,
       dort sind es 1,17:1.)

    Weiterhin gilt: Weiß nie auf Orange (2,80:1) — der Haupt-CTA trägt Tinte auf
    Orange (4,85:1). Orange und Cyan nie als Fließtext und nie als Fokusring auf
    heller Fläche; Fokusringe und Feldrahmen in der Tinte (13,61:1).

B3. Schriften: Antonio (Display) und Manrope (Body), beide OFL, SELBST GEHOSTET.
    Kein Google-Fonts-CDN, kein anderes CDN — ein CDN-Abruf überträgt die
    Besucher-IP an Dritte und stünde im Widerspruch zu unserer
    Datenschutzerklärung. woff2, subsetted auf latin + latin-ext,
    font-display: swap, font-synthesis-weight: none. Fehlt ein Schnitt: melden,
    NICHT synthetisieren.

    HÄRTETEST DER TYPO-SKALA. Die Skala aus Prompt 1 entstand ohne die echte
    Schrift und gilt als vorläufig. Wiederhol den Test jetzt mit Antonio: Setz
    "Haushaltsgeräte-Techniker" und "Verlässlich. Nachvollziehbar. Ohne
    Überraschungen." in der größten Stufe bei 375px, 390px und 1440px. Antonio
    trägt -0.03em Laufweite in allen Größen und 0.8 Zeilenhöhe in den Displaygrößen;
    deutsche Wörter sind länger als englische. Bricht etwas, läuft über oder klebt
    zusammen: Skala anpassen und mir sagen, was du geändert hast. Erst danach ist
    die Skala verbindlich.

B4. Baue die Grundbausteine, jeweils mit ALLEN Zuständen
    (Ruhe, Hover, Fokus, Aktiv, Deaktiviert, Ladend):
      - Knopf: primär (Orange mit Tintenrahmen), sekundär, als Textlink mit Chevron
        — die Referenz paart jeden gefüllten Knopf mit einem Textlink daneben
      - Formularfeld: Text, Auswahl, Textbereich — je mit Label, Hilfetext und
        Fehlerzustand. Der Fehlerzustand darf nicht allein über Farbe laufen;
        die Palette enthält kein Rot.
      - Karte (Rahmen + Versatzschatten, siehe B2d)
      - Sektionsrahmen mit Überschrift und Vorspann
      - Aufklapper für die FAQ
      - Gruppenmarker für Handwerk/Technik, in Graustufen unterscheidbar

    Fokusring zuerst bauen, nicht zuletzt: sichtbar auf ALLEN interaktiven
    Elementen, deutlich abgesetzt vom Hover-Zustand, nie outline:none.

B5. Bewegungskonzept festlegen und aufschreiben: was bewegt sich, wie lange, mit
    welcher Kurve. Alles in gsap.matchMedia('(prefers-reduced-motion: no-preference)').
    Startzustände NUR per gsap.set(), nie per CSS opacity:0 — die Seite muss ohne
    JavaScript vollständig lesbar sein. In diesem Schritt nur das Konzept plus eine
    Beispielanwendung, noch nicht die ganze Seite.

B6. Lege die Route /styleguide an, die alle Bausteine in allen Zuständen zeigt, mit
    echten Fixify-Texten statt Blindtext. Diese Seite bekommt noindex und wird vor
    dem Livegang wieder entfernt. Sie ist das, was ich mir nach diesem Schritt
    ansehe.

=========================================================================
ABSCHLUSS
=========================================================================

Prüfe, dass diese vier Dateien noch unversehrt im Wurzelverzeichnis liegen, und
melde dich, falls etwas fehlt: CLAUDE.md, CONTENT_SOURCE.md,
docs/DESIGNRICHTUNG.md, docs/designrichtung-styletile.html.

Rechne jede Farbkombination gegen WCAG nach und gib sie als Tabelle aus.

Dann:
  npm run build          muss durchlaufen
  npm run dev            muss starten
  node tools/_a11ytest.mjs
  node tools/_seriositaet.mjs

Zeig mir am Ende Screenshots des Styleguides bei 1440px und 375px sowie den
Härtetest der beiden deutschen Überschriften.

Baue in diesem Schritt KEINE Sektionen der Website. Kein Hero, kein Formular, kein
Leistungsraster — nur Gerüst, Daten, Tokens, Bausteine, Styleguide.
```

---

# Prompt 1 — Designsystem übernehmen

> **Ergebnis:** Das Referenz-Designsystem als Fixify-Fassung, mit begründeter Antwort
> auf die Stellen, an denen es auf unsere Inhalte trifft. **Noch kein Website-Code.**

Die Designrichtung ist **entschieden**: das Refero-System **„Textla"** —
https://styles.refero.design/style/fb812ddb-d7c0-4540-82d7-1562dff16f09

Kurzfassung: kondensierte Riesenüberschriften, Pill-Knöpfe, 40px-Karten, harte
8px-Versatzschatten statt weicher Schatten, handgezeichnete Linien-Illustrationen,
eine warme nie-weiße Seitenfläche. Neobrutalistisch und plakathaft.

**Die Farben sind die eigenen** — Textlas Creme/Waldgrün/Marigold wird durch die
Fixify-Palette ersetzt, alles Übrige bleibt.

**Das ist der Prompt, den du kopierst:**

```text
Schau dir bitte dieses Designsystem an:
https://styles.refero.design/style/fb812ddb-d7c0-4540-82d7-1562dff16f09

Genau so soll meine Website aussehen. Übernimm dieses System vollständig. Lies dort
auch den Abschnitt DESIGN.md mit den Tokens und den Do's and Don'ts, und halte dich
an beide Listen.

Vollständig heißt: Typografie und Typo-Skala, die kondensierte Displayschrift mit
ihrer Laufweite und ihren Zeilenhöhen, die Pill-Knöpfe mit vollem Radius, die
40px-Karten, die harten 8px-Versatzschatten statt weicher Schatten, die
Abstandsskala mit 8px-Basis, die 1200px-Rasterbreite, der Sektionsrhythmus von
80-120px, die zweispaltigen Aufteilungen, das Wechseln zwischen heller Fläche und
dunklen Bändern, die handgezeichneten flachen Linien-Illustrationen im Negativraum,
die Linien-Icons in gefüllten Kreisen, das Paar aus gefülltem Knopf und
danebenstehendem Textlink. Die ganze Haltung: plakathaft, neobrutalistisch, warm.

DIE EINZIGE AUSNAHME SIND DIE FARBEN. Ich habe eigene Markenfarben. Die FarbROLLEN
des Systems bleiben aber exakt so, wie sie dort beschrieben sind — nur die Werte
ändern sich:

  Textla-Rolle                     ->  meine Farbe
  Forest Ink (die einzige Tinte)   ->  #0A3338   Text, Rahmen, Icons, Schatten
  Snowcap (Text auf Dunkel)        ->  #FFFFFF
  Marigold (Akzent, Haupt-CTA)     ->  #F97316   (Variante: #FF6B00)
  Vivid Fern (Umriss-Akzent)       ->  #33C4D1   (dunkel: #0B7D88)
  Sunlit Cream (Seitenfläche)      ->  FEHLT, siehe unten
  Parchment (Kartenfläche)         ->  FEHLT, eine Stufe heller als die Fläche

  Dazu drei Werte, die Textla nicht kennt:
  #08292D  Knopf im Hover     #062124  Knopf gedrückt
  #124C54  Verlaufsmitte, nur für dunkle Bänder — Knöpfe und Karten bleiben flach

Auch die Farb-Don'ts des Systems gelten weiter, nur mit meinen Werten: eine einzige
Tinte macht die Strukturarbeit, der Akzent wird sparsam eingesetzt und nie für
Fließtext oder große Flächen, kein Weiß als Seitenfläche.

MIR FEHLT DIE HINTERGRUNDFARBE, und die ist bei diesem System die halbe Miete —
Textla lebt von einer warmen, nie weißen Fläche. Schlag mir zwei bis drei konkrete
Werte vor und ZEIG sie mir nebeneinander, jeweils mit einer Überschrift, einem
Absatz Fließtext, einem Orange-Knopf und einer Karte darauf. Reines Weiß ist keine
Option, das verbietet das System und es nimmt der Seite den Charakter.
Erst wenn ich einen Wert gewählt habe, wird gebaut.

ZWEI KONTRASTREGELN, die ich nachgerechnet habe und die du einhalten musst:

  1. Weiß auf Orange ergibt nur 2,80:1 und fällt durch. Der Haupt-CTA bekommt
     TEAL-Schrift auf Orange (4,85:1) — genau wie Textlas Marigold-Knopf dunkle
     Tinte trägt, nicht weiße. Auf Teal-Flächen ist Weiß dagegen richtig (13,61:1).
  2. Orange (2,80:1) und Cyan (2,11:1) sind auf hellem Grund KEIN Text und KEIN
     Fokusring. Sie sind Fläche, Rahmen auf Dunkel und Zierform. Fokusringe und
     Feldrahmen auf heller Fläche: Teal #0A3338. Muss ein Akzent als Text
     erscheinen, nimm cyanDark #0B7D88 (4,88:1) — aber nicht auf dunklem Teal.

Ich baue damit aber kein SMS-Marketing-Produkt, sondern das hier:

FIXIFY — eine einseitige Landingpage für einen Handwerks-Dienst in Österreich.
Ein Ansprechpartner für Reparatur, Montage und Notfälle, 13 Gewerke, österreichweit.
Einziges Ziel der Seite: Kontaktaufnahme per Anruf oder Anfrageformular.

Die Seite besteht aus:
  - Kopfzeile mit Ankernavigation und Telefon-Knopf
  - Notfall-Leiste, schmal, dauerhaft sichtbar
  - Hero mit dem Anfrageformular (vier Pflichtfelder)
  - Vertrauensleiste, vier Kurzpunkte
  - Leistungsraster, 13 Gewerke mit Richtwert und Anfahrt
  - Ablauf in vier Stationen
  - Qualitätssektion mit acht Belegen und einer hochzählenden Zahl
  - Richtpreis-Tabelle, 13 Zeilen, darunter fünf Absätze Rechtstext in Lesegröße
  - FAQ mit 12 Fragen
  - Kontaktabschluss und Fußbereich
  - dazu die Seiten /impressum und /datenschutz

Alle Texte, Preise, Reihenfolgen und das Formularverhalten stehen fest und sind in
CONTENT_SOURCE.md und CLAUDE.md dokumentiert. Die ändern sich NICHT — nur das Design
ändert sich. Lies beide Dateien, bevor du irgendetwas vorschlägst.

DREI TEILE DES REFERENZSYSTEMS GELTEN FÜR MICH NICHT, weil ich sie nicht ehrlich
füllen kann. Bau sie nicht, auch nicht als Platzhalter:

  1. Sterne-Bewertungen, Testimonial-Karten und Award-Ribbons (im System: "Star
     Rating Display", "Parchment Testimonial Card", "G2 Leader Ribbon", "Video
     Testimonial Frame"). Ich habe keine echten Bewertungen und erfinde keine.
  2. Die Stat-Counter-Leiste mit vier großen Zahlen. Ich habe keine belegbaren
     Kennzahlen. Die einzige Zahl auf der Seite ist "8x" für die acht Prüfpunkte,
     und die steht in der Qualitätssektion.
  3. Kakteen, Wolken und Wüstenflora als Motive. Die TECHNIK übernehme ich
     vollständig — handgezeichnete, flache, unschattierte Linien in einer Tinte,
     1,5-2px Strichstärke, als Füllung im Negativraum, nie innerhalb von Karten.
     Die MOTIVE werden aber Werkzeug, Rohr, Türschloss, Therme, Wiener Altbau.

ZUR SCHRIFT:

  Selbst hosten, kein Google-Fonts-CDN und kein anderes CDN. Ein CDN-Abruf überträgt
  die Besucher-IP an Dritte und stünde im Widerspruch zu unserer
  Datenschutzerklärung. National 2 Condensed ist lizenzpflichtig (Klim) — wenn keine
  Lizenz vorliegt, nimm die im System genannte Ersatzwahl (Bebas Neue, Oswald oder
  Antonio) und sag mir, was du genommen hast. Für RethinkSans gilt dasselbe mit
  Inter, Manrope oder Plus Jakarta Sans.

  Achtung: Die Displayschrift trägt -0.03em Laufweite in allen Größen und 0.8
  Zeilenhöhe in den Displaygrößen. Deutsche Wörter sind länger als englische — prüf
  "Haushaltsgeräte-Techniker" und "Verlässlich. Nachvollziehbar. Ohne
  Überraschungen." in der größten Stufe, bevor du die Skala festschreibst.

BEVOR DU BAUST, beantworte mir diese Fragen — mit Skizze oder Style Tile,
nicht nur in Prosa:

  0. Welche Seitenfläche? Zwei bis drei Vorschläge nebeneinander, wie oben
     beschrieben. Diese Entscheidung kommt vor allen anderen.

  1. Wie löst du die Preistabelle mit 13 Zeilen und drei Spalten in einem System,
     dessen Karten 40px Radius und 8px-Versatzschatten haben? Und wie sieht sie
     unter 720px als Kartenliste aus? Das ist die Stelle, an der ein
     Plakat-Designsystem normalerweise bricht.
  2. Wie sehen die fünf Absätze Rechtstext aus? Sie müssen in Lesegröße stehen,
     nicht als Kleingedrucktes und nicht eingeklappt — in einem System, das auf
     Riesenüberschriften ausgelegt ist.
  3. Wie sieht das Anfrageformular aus? Pill-Eingabefelder mit 1440px Radius sind
     die Signatur des Systems, aber ich habe sechs Felder untereinander, Labels,
     Hilfetexte und Fehlermeldungen. Zeig mir ein Feld in allen Zuständen: Ruhe,
     Fokus, Fehler, ausgefüllt. Der Fehlerzustand darf nicht allein über Farbe
     laufen — Rot ist in dieser Palette ohnehin nicht vorgesehen.

  4. Das Cyan ist bei mir als "Techniker" benannt. Frag mich, ob die 13 Gewerke
     farblich in Gruppen zerfallen sollen (Handwerk in Orange, Technik in Cyan)
     oder ob Cyan nur ein allgemeiner Zweitakzent ist. Entscheide das nicht selbst
     — es wäre eine inhaltliche Aussage über die Leistungen, keine Dekoration.

Diese Antworten will ich sehen, bevor eine Zeile Sektionscode entsteht.
Schreib das Ergebnis nach docs/DESIGNRICHTUNG.md.
```

---

# Prompt 2 — aufgegangen in Prompt 0

> Fundament und Designsystem entstehen zusammen mit dem Projektgerüst, damit der
> erste Schritt ein sichtbares Ergebnis hat. Siehe **Prompt 0**, Teil B.

---

# Prompt 3–10 als Schleife — die Sektionen autonom bauen

> **Ergebnis:** Alle acht Sektionen gebaut und geprüft, ohne dass du zwischendurch
> acht Mal etwas einfügen musst. Die Schleife hält nur an, wenn sie wirklich dich
> braucht.

**Warum das hier funktioniert und nicht bloß bequem ist:** Die Inhaltsregeln dieses
Projekts werden von Skripten bewacht, nicht von deiner Aufmerksamkeit.
`_seriositaet.mjs` prüft jeden Geldbetrag gegen `services.ts` und schlägt bei jedem
Wortverbot an, `_a11ytest.mjs` bei Barrierefreiheit, `_overflowtest.mjs` bei
Überlauf. Genau das, was ein unbeaufsichtigtes Modell sonst langsam aufweicht — Texte
glätten, Preise runden, Pflichtfelder zusammenlegen — fällt automatisch auf. Ohne
diese Wächter wäre eine Schleife hier fahrlässig.

**Was die Schleife NICHT umfasst:** Prompt 11 (Bildsprache und Bewegung). Der braucht
dich — dort wird die Handschrift gewählt und über Figuren entschieden.

**Vorher:** Falls noch kein Git-Repository existiert, lohnt sich `git init`. Die
Schleife legt dann je Sektion einen Commit an, und du kannst jeden Schritt einzeln
ansehen oder zurückrollen. Ohne Git ist ein Fehler in Sektion 4 später schwer
herauszulösen.

```text
Ab jetzt arbeitest du im Schleifenbetrieb. Ich füge nichts mehr ein, bis du fertig
bist oder eine der unten genannten Stopp-Bedingungen eintritt.

AUFTRAG

Arbeite in PROMPTS.md die Prompts 3 bis 10 der Reihe nach vollständig ab:
  Prompt 3   Kopf, Navigation und Anruf-Wege
  Prompt 4   Hero und Anfrageformular
  Prompt 5   Vertrauensleiste und Leistungsraster
  Prompt 6   Ablauf und Qualität
  Prompt 7   Richtpreise
  Prompt 8   FAQ
  Prompt 9   Kontakt und Footer
  Prompt 10  Rechtsseiten

Bei Prompt 10 ist Schluss. Prompt 11 startest du NICHT — dort muss ich entscheiden.

VOR JEDER SEKTION

Lies frisch, nicht aus dem Gedächtnis:
  - CLAUDE.md                  die eingefrorenen Regeln
  - den Text von Prompt N      in PROMPTS.md, vollständig
  - CONTENT_SOURCE.md          den Abschnitt dieser Sektion
  - docs/DESIGNRICHTUNG.md     wenn es um Gestaltung geht
Der Prompt-Text in PROMPTS.md ist der Auftrag. Führ ihn aus, als hätte ich ihn dir
gerade eingefügt.

DIE SCHLEIFE JE SEKTION

  1. Bauen.
  2. Prüfen: alle Skripte laufen lassen, die diese Sektion betreffen, mindestens
     immer diese vier:
       npm run build
       node tools/_seriositaet.mjs
       node tools/_a11ytest.mjs
       node tools/_overflowtest.mjs
     dazu die sektionsspezifischen aus dem jeweiligen Prompt (z. B. _formtest und
     _reibungstest bei Prompt 4, _faqtest bei Prompt 8).
  3. Fehler beheben. IM CODE, nie im Prüfskript.
  4. Zurück zu Schritt 2, bis alles grün ist.
  5. Screenshot bei 1440px und 375px machen und in docs/fortschritt/ ablegen.
  6. Fortschritt eintragen (siehe unten), committen, nächste Sektion.

Maximal 5 Runden je Sektion. Ist danach etwas nicht grün: eintragen, weitermachen,
am Ende berichten. Nicht endlos an einer Sektion festbeißen.

FORTSCHRITT FESTHALTEN — das ist wichtig

Führ docs/FORTSCHRITT.md und trag nach JEDER Sektion ein:
  - welche Sektion, fertig oder mit Rest
  - welche Prüfungen grün sind
  - was offen blieb und warum
  - welche Entscheidungen du getroffen hast, die ich kennen sollte

Grund: Wenn dein Kontext während der Schleife knapp wird, kann eine neue Sitzung
anhand dieser Datei genau dort weitermachen. Ohne sie wäre alles verloren, was du
dir nur gemerkt hast. Schreib sie deshalb sofort nach jeder Sektion, nicht am Ende.

Falls du merkst, dass der Kontext knapp wird: FORTSCHRITT.md sauber abschließen,
mir sagen "Kontext knapp, Stand steht in docs/FORTSCHRITT.md, bitte neue Sitzung",
und aufhören. Nicht anfangen zu raffen.

Wenn ein Git-Repository existiert: je Sektion ein Commit, Nachricht in der Form
"Sektion N: <Name> — Prüfungen grün" bzw. "... — Rest: <kurz>".

WANN DU ANHÄLTST UND MICH FRAGST

Halte an — und bau nicht auf Verdacht weiter — wenn eines davon eintritt:

  1. Eine eingefrorene Regel aus CLAUDE.md kollidiert mit dem, was gebaut werden
     soll. Rate nicht, welche Seite gewinnt.
  2. Ein Text, ein Preis oder ein Wert fehlt in CONTENT_SOURCE.md oder widerspricht
     services.ts / faq.ts.
  3. Eine Prüfung ist nach 5 Runden rot UND du hältst sie für berechtigt — also der
     Code ist falsch, nicht das Skript.
  4. Du müsstest etwas erfinden: einen Text, eine Zahl, eine E-Mail-Adresse, einen
     Rechtssatz, eine Bewertung. Nichts davon wird erfunden, auch nicht als
     Platzhalter "bis wir es haben".
  5. Eine gestalterische Entscheidung, die über die Sektion hinauswirkt und nicht in
     docs/DESIGNRICHTUNG.md steht.
  6. Ein Prompt verlangt ausdrücklich, mich zu fragen (z. B. Maskottchen).
  7. Der Kontext wird knapp.

Bei allem anderen entscheidest du selbst und schreibst die Entscheidung in
FORTSCHRITT.md. Kleine Ermessensfragen sollen dich nicht anhalten.

WAS DIE SCHLEIFE NIEMALS TUT

  - Eine Sektion als fertig eintragen, deren Prüfungen nicht grün sind.
  - Ein Prüfskript anpassen, damit es grün wird.
  - Einen Text, einen Preis, eine Reihenfolge oder ein Formularfeld ändern.
  - Eine Sektion überspringen, weil sie mühsam ist. Die Rechtsseiten und der
    Fußbereich werden genauso ernst genommen wie der Hero.
  - Prompt 11 anfangen.

AM ENDE

Wenn Prompt 10 fertig ist, gib mir einen Bericht:
  - Tabelle: Sektion | Prüfungen grün | Rest
  - alle Entscheidungen, die du selbst getroffen hast
  - alles, was offen blieb, mit Begründung
  - ein Screenshot der kompletten Seite bei 1440px und 375px
Und dann hör auf. Prompt 11 kommt von mir.

Fang jetzt mit Prompt 3 an.
```

---

# Prompt 3 — Kopf, Navigation und Anruf-Wege

```text
Baue Kopfzeile, Navigation und die dauerhaften Anruf-Wege im neuen Design.

Lies: CLAUDE.md, CONTENT_SOURCE.md (Abschnitte "Header", "Notfall-Leiste", "Dock"),
docs/DESIGNRICHTUNG.md, src/data/contact.ts

Was die alte Seite hier hatte — als FUNKTIONSBESCHREIBUNG, nicht als Bauvorlage:
- eine Kopfzeile mit Logo, Ankernavigation und einem Telefon-Knopf
- eine schmale Vollbreiten-Leiste direkt darunter, dauerhaft sichtbar, mobil und
  Desktop, mit dem Hinweis auf kurzfristige Termine
- ein am unteren Rand mitlaufendes Element mit Anruf und Weg zum Formular
- mobil ein aufklappbares Menü

Diese vier Funktionen müssen erhalten bleiben. WIE sie aussehen und ob es vier
getrennte Bauteile bleiben, entscheidest du im neuen Design neu. Wenn eine Lösung
zwei davon zusammenlegt und dadurch besser wird: mach das und begründe es.

Eingefroren:
- Alle Texte wortwörtlich aus CONTENT_SOURCE.md.
- Telefonnummer aus src/data/contact.ts: Anzeige 0660 8356548,
  Link tel:+436608356548. Nie abtippen, immer aus der Datei.
- Jeder Anruf-Weg ist mindestens 44x44px groß.
- Ein Anruf-Ziel ist auf jeder Bildschirmgröße ohne Scrollen erreichbar.
- Die einzige erlaubte Dringlichkeitsformulierung ist "auch kurzfristig".
  Keine Countdown-Elemente, keine Verknappung, keine Reaktionszeit-Versprechen.
- Ankersprünge dürfen nicht unter der Kopfzeile landen: scroll-padding-top MESSEN
  (Kopfzeile + alles dauerhaft Sichtbare darunter), nicht schätzen. Über alle
  Breiten prüfen — bei schmalen Viewports wird die Leiste durch Textumbruch höher.
- Mobiles Menü: mit Tastatur bedienbar, Fokus wird gefangen, Escape schließt,
  aria-expanded stimmt, Hintergrund nicht scrollbar solange offen.

Prüfen:
- node tools/_overflowtest.mjs   (nichts ragt seitlich heraus, 320/375/390/1440)
- node tools/_a11ytest.mjs
- Screenshot 1440px und 375px, oben und nach dem Scrollen.
```

---

# Prompt 4 — Hero und Anfrageformular

> **Der wichtigste Prompt der Sammlung.** Das Formular ist das Ziel der ganzen Seite.
> Es funktioniert heute gut — es darf anders aussehen, aber es muss sich exakt
> genauso verhalten.

```text
Baue den Hero-Bereich mit dem Anfrageformular im neuen Design.

Lies: CLAUDE.md, CONTENT_SOURCE.md (Abschnitte "Hero" und "Anfrageformular"),
docs/DESIGNRICHTUNG.md, src/data/services.ts, src/data/contact.ts
Und lies im alten Projekt zur Verhaltensreferenz:
  src/hooks/useRequestForm.ts und src/components/RequestForm.tsx
Die Logik übernimmst du, die Gestaltung nicht.

=== EINGEFROREN: Formularverhalten, Zeichen für Zeichen ===

Felder, in dieser Reihenfolge:
  1. Leistung   PFLICHT   Auswahl aus allen 13 Einträgen in src/data/services.ts
  2. PLZ        PFLICHT   vierstellig
  3. Name       optional  (steht bewusst NACH der PLZ)
  4. Kontakt    PFLICHT   E-Mail ODER Telefon — eines von beiden genügt
  5. Zeit       PFLICHT   Optionen aus ZEIT_OPTIONEN in services.ts
  6. Anliegen   optional  Freitext
  7. fx-firma   Honeypot, versteckt, gegen Spam-Bots — bleibt

- GENAU VIER Pflichtfelder. Keine neuen Pflichtfelder hinzufügen. Auch nicht,
  wenn es "die Lead-Qualität verbessern" würde.
- Einstufig. Kein Mehrschritt-Wizard.
- "Zeit" wird NICHT vorbelegt. Der Kontakt-Standard wird nicht geändert.
- Validierung erst NACH dem ersten Absendeversuch, danach live beim Tippen.
- Fehlertexte wortwörtlich aus CONTENT_SOURCE.md. Je Fehler: role="alert",
  aria-describedby und aria-invalid am Feld. Fokus springt ins erste Fehlerfeld.
- Hinweistexte und Fehler stehen NIE im <label>.
- Sobald eine Leistung gewählt ist, erscheint der Richtwert-Hinweis aus
  serviceHint() in einer aria-live="polite"-Region. Text kommt aus services.ts,
  nicht abtippen.
- Absenden: aria-busy, Schutz gegen Mehrfachauslösung.
- Erfolg ERSETZT das Formular und trägt role="status".
- Versand bleibt simuliert, gekapselt hinter einem TODO-ENDPOINT.
- Reihenfolge am Absende-Moment: Vertrauenssignale VOR dem Knopf, in Lesegröße
  (nicht als Kleingedrucktes). Telefon-Banderole UNTER dem Knopf.
- Das Formular reagiert auf ein Fensterereignis, mit dem das Leistungsraster
  (Prompt 5) eine Leistung vorbelegt.

=== EINGEFROREN: Erstblick ===
Ohne Scrollen muss bei 375x812, 390x844 und 1440x900 sichtbar sein:
  1. WAS angeboten wird — die Leistungen sind benannt
  2. WAS ES KOSTET — die Stundenrichtwert-Spanne. Diese Zahl wird aus
     services.ts GERECHNET (RICHTWERT_SPANNE), nicht abgeschrieben.
  3. WAS DER NÄCHSTE SCHRITT IST — ein tel:-Ziel mit mindestens 44px UND ein
     Ziel auf das Anfrageformular.
Mobil steht das Formular VOR den Vertrauenszeilen.

=== FREI ===
Layout, Spaltenaufteilung, ob das Formular neben oder unter dem Text steht,
Feldgestaltung, Beschriftungsposition, Farben, Bildsprache, Eingangsanimation,
Gestaltung des Erfolgszustands.

=== Prüfen, alles muss grün sein ===
npm run build
node tools/_formtest.mjs      (Fehlertexte, Fokusführung, Hinweis, Erfolg)
node tools/_reibungstest.mjs  (4 Pflichtfelder, Reihenfolge, Funktion ohne JS)
node tools/_erstblick.mjs     (die drei Punkte oben, ohne Scrollen)
node tools/_a11ytest.mjs
node tools/_seriositaet.mjs

Zeig mir am Ende Screenshots von: leerem Formular, Fehlerzustand nach leerem
Absenden, gewählter Leistung mit Hinweis, und Erfolgszustand — je 1440px und 375px.
```

---

# Prompt 5 — Vertrauensleiste und Leistungsraster

```text
Baue die Vertrauensleiste unter dem Hero und das Leistungsraster im neuen Design.

Lies: CLAUDE.md, CONTENT_SOURCE.md (Abschnitte "Vertrauensleiste" und
"Leistungsraster"), docs/DESIGNRICHTUNG.md, src/data/services.ts

=== EINGEFROREN ===
- Alle 13 Leistungen, vollständig, aus src/data/services.ts. Nie Werte abtippen —
  immer aus der Datei lesen, damit eine Preisänderung überall gleichzeitig wirkt.
- Je Leistung angezeigt: Name, Subline, Stundenrichtwert, Anfahrt.
- Die vier Leistungen mit chip: true tragen den Hinweis "Auch kurzfristig".
  Das sind Installateur, Elektrotechniker, Rohrreinigung und Schlüsseldienst.
- Der Schlüsseldienst hat 19,90 € Anfahrt, alle anderen 39,90 €. Diese Zahl darf
  nirgendwo sonst und in keiner zusammengefassten Angabe auftauchen.
- Stundenwerte immer erkennbar als "Fixify-Richtwerte zur Orientierung" —
  nie als Fixpreis, nie als Endpreis.
- Klick auf eine Leistung führt zum Anfrageformular UND belegt dort das Feld
  "Leistung" vor. Umsetzung als echter Link mit Anker, der die Leistung überträgt —
  er muss AUCH OHNE JAVASCRIPT funktionieren. Die Vorbelegung passiert per
  Fensterereignis obendrauf.
- Wortverbote gelten hier besonders: keine Vermittlung, keine Partner, kein
  "Fachbetrieb finden". Fixify macht das selbst.

=== FREI ===
Rasterform, Spaltenzahl, ob Karten oder Listenzeilen, Ikonografie und Bildsprache,
Hervorhebung der vier kurzfristigen Leistungen, Reihenfolge der Darstellung,
Verhalten auf schmalen Bildschirmen.

Zur Bildsprache: Die alte Seite hatte je Leistung ein Linolschnitt-Medaillon. Diese
Bilder werden NICHT übernommen — die Bildsprache wird vollständig neu erstellt.
Entwickle sie aus der Designrichtung heraus. Ob je Leistung überhaupt ein Bild
gebraucht wird, entscheidest du: 13 Bilder sind 13 Ladevorgänge und 13 Stellen, an
denen etwas nicht zusammenpasst. Eine rein typografische Lösung ist eine
vollwertige Antwort.

Falls du Bilder verwendest, erzeuge sie und lege sie unter src/assets/ ab. Ergänze
services.ts erst dann wieder um ein Bildfeld — vorher trägt die Datei bewusst
keinen Bildbezug.

=== Prüfen ===
node tools/_overflowtest.mjs
node tools/_reibungstest.mjs   (prüft auch die Rasterzelle ohne JavaScript)
node tools/_seriositaet.mjs    (prüft jeden Geldbetrag gegen services.ts)
node tools/_a11ytest.mjs
Screenshots 1440px und 375px.
```

---

# Prompt 6 — Ablauf und Qualität

```text
Baue die Sektionen "Ablauf" und "Qualität" im neuen Design.

Lies: CLAUDE.md, CONTENT_SOURCE.md (Abschnitte "Ablauf" und "Qualität"),
docs/DESIGNRICHTUNG.md

=== EINGEFROREN ===
- Alle Texte, Schrittzahl und Schrittreihenfolge wortwörtlich aus CONTENT_SOURCE.md.
- Die Qualitätssektion enthält eine hochzählende Zahl. Der Wert steht in
  CONTENT_SOURCE.md und wird nicht verändert. Die Zahl muss ohne JavaScript und bei
  reduzierter Bewegung SOFORT im Endzustand stehen — nie bei 0 hängen bleiben.
- Wortverbote: Der Ablauf beschreibt, was FIXIFY tut. Nicht, wie Fixify jemanden
  findet oder vermittelt.
- Der Ablauf-Abschnitt bekommt bewusst KEINEN eigenen Handlungsknopf. Er mündet
  direkt in die Qualitätssektion. Das ist Absicht, kein Versehen — nicht "reparieren".
  Die Qualitätssektion darf einen bekommen.

=== FREI ===
Darstellungsform der Schritte (nebeneinander, untereinander, Zeitstrahl,
scrollgebunden), Nummerierung, Ikonografie, Animation, Aufteilung der
Qualitätspunkte.

=== Prüfen ===
node tools/_ctatest.mjs     (genau ein primäres Ziel je Handlungsgruppe)
node tools/_overflowtest.mjs
node tools/_a11ytest.mjs
Zusätzlich: Seite mit abgeschaltetem JavaScript öffnen — alle Schritte und die
Zahl müssen vollständig lesbar sein.
Und: mit prefers-reduced-motion: reduce prüfen — Endzustände sofort, keine
Dauerschleifen.
```

---

# Prompt 7 — Richtpreise

> Die härteste Sektion. 13 Zeilen mit je vier Werten, plus fünf Absätze Rechtstext.
> Wenn eine Designrichtung hier bricht, bricht sie.

```text
Baue die Sektion "Richtpreise" im neuen Design.

Lies: CLAUDE.md, CONTENT_SOURCE.md (Abschnitt "Richtpreise"),
docs/DESIGNRICHTUNG.md, src/data/services.ts

=== EINGEFROREN ===
- Alle 13 Zeilen aus services.ts: Berufsgruppe, Subline, Stundenrichtwert, Anfahrt.
  Werte NIE abtippen, immer aus der Datei.
- Die drei Rahmensätze stehen VOR der Tabelle, nicht danach.
- Direkt unter den Zahlen steht ein primäres Handlungsziel.
- Die fünf Rechtstext-Absätze "Was diese Werte bedeuten" stehen wortwörtlich
  unter der Tabelle, in LESEGRÖSSE. Nicht als Kleingedrucktes, nicht eingeklappt,
  nicht gekürzt, nicht zusammengefasst. Das ist eine rechtliche Anforderung, keine
  gestalterische Frage.
- 19,90 € steht ausschließlich in der Schlüsseldienst-Zeile und im Rechtstext-Absatz
  über die Anfahrt. Nirgends sonst.
- Keine Fixpreise, keine WKO-Preise, kein "keine weiteren Kosten", keine
  Prozentaufschläge.
- Unter 720px Breite wird die Tabelle zu Karten. Dabei bleiben die Tabellenrollen
  ERHALTEN: role="table", "rowgroup", "row", "cell", "columnheader". Das thead wird
  visuell versteckt, NICHT display:none — sonst verliert der Screenreader die
  Spaltenzuordnung und die Zahlen werden bedeutungslos.

=== FREI ===
Tabellengestaltung, Zeilentrennung, Zebrastreifen, Hervorhebung der Spalten,
Ausrichtung der Zahlen, Form der Kartenansicht, Anordnung der Rahmensätze.

=== Prüfen ===
node tools/_seriositaet.mjs   (prüft JEDEN Geldbetrag gegen services.ts —
                               erfundene Preise fallen hier auf)
node tools/_a11ytest.mjs
node tools/_overflowtest.mjs
node tools/_ctatest.mjs
Zusätzlich: Kartenmodus unter 720px mit einem Screenreader durchgehen — zu jeder
Zahl muss die Spaltenbedeutung angesagt werden.
Screenshots 1440px, 719px und 375px.
```

---

# Prompt 8 — FAQ

```text
Baue die FAQ-Sektion im neuen Design.

Lies: CLAUDE.md, CONTENT_SOURCE.md (Abschnitt "FAQ"), docs/DESIGNRICHTUNG.md,
src/data/faq.ts

=== EINGEFROREN ===
- Alle 12 Fragen und Antworten wortwörtlich aus src/data/faq.ts. Kein Zeichen ändern,
  nichts kürzen, nichts "verständlicher machen", keine Antwort zusammenfassen.
  Mehrere davon sind rechtlich formuliert (Kostenvoranschlag, Zuschläge, Anfahrt).
- Die REIHENFOLGE bleibt. Sie ist nach Einwandstärke sortiert: erst die
  Einstiegshürde ("Was kostet eine Anfrage?"), dann Tempo, dann Wer und Qualität,
  dann Nachbetreuung, dann Kostendetails, zuletzt Verfügbarkeit. Nicht nach Thema
  umsortieren, nicht gruppieren.
- Diese Antworten sind die EINZIGE Stelle der Website, an der ausführende Fachkräfte
  erwähnt werden dürfen. Übernimm nichts davon in andere Sektionen.
- Aufklapper mit Tastatur bedienbar, aria-expanded stimmt, Fokus bleibt sichtbar.
  Ohne JavaScript müssen alle Antworten lesbar sein — entweder offen oder über
  natives details/summary.

=== FREI ===
Aufklapp-Gestaltung, ob ein- oder mehrspaltig, Animation, ob eine Suche darüber
liegt, ob mehrere gleichzeitig offen sein dürfen, Typografie der Antworten.

=== Prüfen ===
node tools/_faqtest.mjs
node tools/_typotest.mjs
node tools/_a11ytest.mjs
node tools/_seriositaet.mjs
Zusätzlich: Wortlaut gegen src/data/faq.ts zeichengenau vergleichen und mir
bestätigen, dass alle 12 unverändert sind.
```

---

# Prompt 9 — Kontakt und Footer

```text
Baue den Kontaktabschluss und den Footer im neuen Design.

Lies: CLAUDE.md, CONTENT_SOURCE.md (Abschnitte "Kontakt" und "Footer"),
docs/DESIGNRICHTUNG.md, src/data/contact.ts

=== EINGEFROREN ===
- Alle Texte wortwörtlich aus CONTENT_SOURCE.md.
- Telefonnummer nur aus src/data/contact.ts: Anzeige 0660 8356548,
  Link tel:+436608356548.
- Die E-Mail ist derzeit [EMAIL-PLATZHALTER] und BLEIBT ein Platzhalter, bis der
  Auftraggeber eine echte Adresse nennt. Keine E-Mail-Adresse erfinden, auch keine
  plausibel klingende wie office@fixify.at.
- Links auf /impressum und /datenschutz.
- Keine erfundenen Angaben: keine Firmenanschrift, keine Öffnungszeiten, keine
  Social-Media-Profile, keine Firmenbuchnummer, keine UID, solange sie nicht in
  CONTENT_SOURCE.md stehen. Wenn dort nichts steht, existiert es nicht.

=== FREI ===
Aufbau, Spaltenzahl, Gewichtung des Abschluss-CTA, Gestaltung des Footers.

=== Prüfen ===
node tools/_seriositaet.mjs
node tools/_routestest.mjs   (beide Rechtsseiten erreichbar und verlinkt)
node tools/_a11ytest.mjs
```

---

# Prompt 10 — Rechtsseiten

```text
Baue /impressum und /datenschutz im neuen Design.

Lies: CLAUDE.md, CONTENT_SOURCE.md (Abschnitte "Impressum" und "Datenschutz"),
docs/DESIGNRICHTUNG.md

=== EINGEFROREN ===
- Die Texte wortwörtlich aus CONTENT_SOURCE.md. Rechtstexte werden nicht gekürzt,
  nicht umformuliert und nicht "leserlicher gemacht".
- Wo CONTENT_SOURCE.md Platzhalter enthält, bleiben Platzhalter. Keine
  Firmendaten, Adressen, Registernummern oder Datenschutz-Passagen erfinden —
  auch keine "üblichen". Ein erfundener Rechtstext ist schlimmer als ein
  offensichtlicher Platzhalter.
- Beide Seiten tragen noindex.
- Volle Lesegröße, gute Zeilenlänge (etwa 60-75 Zeichen), klare Gliederung.
- Wenn die Datenschutzerklärung Dienste nennt, muss das mit dem tatsächlichen
  Stand übereinstimmen. Die Seite bindet KEINE externen CDNs ein — falls im Text
  etwas anderes steht, melde den Widerspruch, statt ihn zu übernehmen.

=== FREI ===
Typografie und Layout der Textseiten, Navigation innerhalb langer Texte.

=== Prüfen ===
node tools/_routestest.mjs
node tools/_a11ytest.mjs
node tools/_overflowtest.mjs
```

---

# Prompt 11 — Bildsprache und Bewegung

> **Ergebnis:** Aus einer korrekten Website wird eine, die man sich merkt. Eine eigene
> Zeichensprache, ein eigenes Bewegungsvokabular, jede Sektion durchgearbeitet.

Läuft **nachdem** alle Sektionen stehen. Vorher hat es keinen Sinn — man kann nicht
veredeln, was noch nicht da ist.

**Drei bewusste Abweichungen** vom üblichen „mach es wie Duolingo"-Ansatz, jeweils
begründet im Prompt selbst:

- **Bilder großzügig, Videos gar nicht.** Das ist die Kostenregel, und sie zielt auf
  die richtige Stelle: Ein einziger Clip von zehn bis fünfzehn Sekunden verbraucht ein
  Vielfaches von dem, was sämtliche Bilder dieser Website zusammen kosten. Bei den
  Bildern zu sparen bringt fast nichts und macht das Ergebnis schlechter.
- **Bewegung darf reichlich sein, aber in einer Sprache.** SVG-Strichanimation kostet
  fast nichts, also darf sich jede Illustration beim Erscheinen zeichnen. Begrenzt wird
  nicht die Menge, sondern die Vielfalt der Ideen — plus Endlosschleifen, die als
  einzige Bewegungsart sparsam bleiben.
- **Keine erzeugten Menschen bei der Arbeit.** Das wäre erfundene Dokumentation echter
  Einsätze — dasselbe Problem wie erfundene Bewertungen. Gezeichnete Figuren sind
  ausdrücklich erwünscht, auch scrollanimiert.

```text
Die Website steht und ist inhaltlich korrekt. Jetzt soll sie schön werden.

Nimm dir das Referenz-Designsystem noch einmal vor, diesmal nur wegen der Bildsprache:
https://styles.refero.design/style/fb812ddb-d7c0-4540-82d7-1562dff16f09

Der Abschnitt "Imagery" dort ist mein Goldstandard. Handgezeichnete, flache,
unschattierte Linien in einer einzigen Tinte, 1,5-2px Strichstärke, als Szenenfüller
im Negativraum, nie innerhalb von Karten. Dazu kleine Linien-Icons in gefüllten
Kreisen. Das Ergebnis soll wirken wie ein Feldhandbuch, nicht wie ein Dashboard.

Schau dir an, WIE REICH die Referenz bebildert ist. Da ist kaum eine Sektion ohne
Zeichnung, der Negativraum ist überall bespielt, und genau das gibt der Seite ihre
Persönlichkeit. Auf dieses Niveau will ich. Sei hier nicht sparsam.

WORAN WIR ARBEITEN

FIXIFY — eine einseitige Landingpage für einen Handwerks-Dienst in Österreich.
Ein Ansprechpartner für Reparatur, Montage und Notfälle, 13 Gewerke, österreichweit.
Einziges Ziel der Seite: Kontaktaufnahme per Anruf oder Anfrageformular.

Die Seite besteht aus:
  - Kopfzeile mit Ankernavigation und Telefon-Knopf
  - Notfall-Leiste, schmal, dauerhaft sichtbar
  - Hero mit dem Anfrageformular (vier Pflichtfelder)
  - Vertrauensleiste, vier Kurzpunkte
  - Leistungsraster, 13 Gewerke mit Richtwert und Anfahrt
  - Ablauf in vier Stationen
  - Qualitätssektion mit acht Belegen und einer hochzählenden Zahl
  - Richtpreis-Tabelle, 13 Zeilen, darunter fünf Absätze Rechtstext in Lesegröße
  - FAQ mit 12 Fragen
  - Kontaktabschluss und Fußbereich
  - dazu die Seiten /impressum und /datenschutz

Gestaltet ist sie bereits nach dem verlinkten System: kondensierte
Riesenüberschriften, Pill-Knöpfe, 40px-Karten, harte 8px-Versatzschatten, warme
nie-weiße Seitenfläche, Wechsel aus heller Fläche und dunklen Bändern.

Unsere Farben (nicht die von Textla):
  #0A3338  die einzige Tinte — Text, Rahmen, Icons, Schatten, Strichzeichnungen
  #FFFFFF  Text auf dunklen Flächen
  #F97316  Akzent und Haupt-CTA   (Variante #FF6B00)
  #33C4D1  Zweitakzent            (dunkel #0B7D88)
Die Illustrationen werden in der Tinte gezeichnet, nicht bunt. Akzentfarben nur
sparsam als Füllung einzelner Formen.

Lies vor dem Anfangen CLAUDE.md und CONTENT_SOURCE.md. Dort steht, was am Inhalt
eingefroren ist.

AUFGABE 1 — GEH DIE SEITE GNADENLOS DURCH

Vergleich jede einzelne Sektion mit diesem Anspruch und sag mir ehrlich, wo wir
darunter liegen. Nicht "könnte besser sein", sondern konkret: welche Sektion wirkt
leer, welche wirkt wie ein Formular ohne Haltung, wo ist Negativraum ungenutzt, wo
fehlt der Sektion ein Bild, das sie trägt, wo ist der Übergang zur nächsten Sektion
lieblos. Geh dabei wirklich durch alle: Hero, Anfrageformular, Vertrauensleiste,
Leistungsraster, Ablauf, Qualität, Richtpreise, FAQ, Kontakt, Fußbereich,
Notfall-Leiste, und die beiden Rechtsseiten.

Mach Screenshots bei 1440px und 375px und zeig sie mir mit deinem Befund. Am Ende
soll jede einzelne Sektion großartig aussehen — auch die Rechtsseiten, auch der
Fußbereich, auch die Sektionen, die niemand gern gestaltet.

AUFGABE 2 — ENTWICKLE UNSERE EIGENE ZEICHENSPRACHE

Die Technik übernehme ich vollständig, die Motive sind unsere eigenen. Kakteen und
Wüstenflora sind bei einem Wiener Handwerks-Dienst sinnlos. Entwickle ein
zusammenhängendes Motivrepertoire aus unserer Welt:

  Werkzeug      Rohrzange, Pinsel, Bohrer, Wasserwaage, Werkzeugkoffer
  Bauteile      Siphon, Therme, Türschloss, Steckdose, Fliese, Rohrbogen, Kabel
  Orte          Wiener Altbaufenster, Stiegenhaus, Badezimmer, Küche, Hauseingang
  Zeichen       Wassertropfen, Funke, Häkchen, Uhr, Schlüssel, Telefonhörer

Das ist ein Startpunkt, keine Grenze. Wenn dir bessere Motive einfallen, nimm sie —
das Repertoire darf gern größer werden, denn die Seite soll reich bebildert sein.

Entscheidend ist, dass alles als EINE Handschrift erkennbar ist: gleiche
Strichstärke, gleiche Endenbehandlung, gleiche Vereinfachungsstufe, gleiche
Perspektive, gleicher Grad an Unregelmäßigkeit. Zeig mir zuerst ein Blatt mit allen
Motiven nebeneinander, damit ich sehe, ob es eine Familie ist. Erst danach verteilst
du sie auf die Sektionen.

FIGUREN sind ausdrücklich erwünscht — das Referenzsystem hat kleine gezeichnete
Menschen, und die geben einer Seite Persönlichkeit. Zwei Bedingungen:

  - Zurückhaltend gezeichnet, im selben Strich wie alles andere. Keine
    Gesichtsausdruck-Comedy, keine Sprechblasen, kein Slapstick. Bei uns ist
    Seriosität das Verkaufsargument — die Figur darf sympathisch sein, aber die
    Seite handelt von Rohrbrüchen, Preisen und Rechtstexten.
  - Konsequent dieselbe Bauart. Wenn eine Figur eine bestimmte Kopfform, Strichstärke
    und Proportion hat, haben es alle. Sonst wirkt es zusammengesucht.

Ein wiederkehrendes Maskottchen mit Namen und eigener Persönlichkeit ist etwas
anderes als eine gezeichnete Figur. Falls du dahin willst, FRAG MICH vorher.

AUFGABE 3 — ENTWICKLE DAS BEWEGUNGSVOKABULAR

Das Referenzsystem ist statisch, es gibt uns also keine Bewegung vor. Leite sie aus
der Zeichnung selbst ab: Der natürliche Bewegungsgedanke bei Linienzeichnungen ist
das ZEICHNEN — Striche, die sich beim Erscheinen selbst ziehen (stroke-dashoffset,
GSAP DrawSVG). Das ist die Signatur, an der man uns erkennt.

Definier ein Vokabular und schreib es auf:
  - wie Sektionen beim Scrollen eintreten
  - wie sich die Illustrationen aufbauen
  - wie sich Figuren beim Scrollen bewegen
  - was bei Hover passiert
  - was der Erfolgszustand des Formulars macht
  - was die hochzählende Zahl macht

BEWEGUNG DARF REICHLICH SEIN. Die Seite soll lebendig wirken, nicht museal. Jede
Illustration darf sich beim Erscheinen zeichnen, Figuren dürfen scrollgebunden
etwas tun, Sektionen dürfen gestaffelt eintreten. SVG-Strichanimation kostet fast
nichts — das ist genau der Grund, warum sie hier das richtige Mittel ist.

Die Grenze ist nicht die MENGE, sondern zweierlei:

  1. EINE Sprache. Wenige Bewegungsarten, überall gleich angewandt. Nicht jede
     Sektion erfindet ihre eigene Idee — das wirkt sonst wie ein Bausatz aus
     verschiedenen Websites. Dieselbe Kurve, dieselben Dauern, dieselbe Staffelung.
  2. Jede Bewegung hat einen Grund. Im Ablauf etwa eine Figur, die mit dem Scrollen
     von Station zu Station weiterwandert; in der Qualitätssektion eine, die abhakt;
     im Leistungsraster Werkzeuge, die sich beim Erscheinen zeichnen. Bewegung, die
     nur Bewegung ist, lass weg.

Und: Wenn eine Animation nicht richtig gut wird, lass sie weg. Eine ruhige Sektion
ist besser als eine unbeholfene. Qualität geht vor Vollständigkeit.

HARTE GRENZEN FÜR BEWEGUNG — nicht verhandelbar:

  - Alles in gsap.matchMedia('(prefers-reduced-motion: no-preference)').
    Bei reduzierter Bewegung: Endzustände sofort, keine Dauerschleifen, kein Puls.
  - Startzustände NUR per gsap.set(), nie per CSS opacity:0. Ohne JavaScript muss
    die Seite vollständig lesbar sein — Text oder Bild, das erst durch Animation
    sichtbar wird, ist ein Fehler.
  - Nur transform, opacity und stroke-dashoffset animieren. Nichts, was Layout
    neu berechnet.
  - ENDLOSSCHLEIFEN sind die eine Ausnahme von "reichlich": höchstens ein bis zwei
    kleine auf der ganzen Seite, und die pausieren, sobald sie aus dem Sichtfeld
    scrollen. Eintrittsanimationen laufen einmal und sind vorbei — die dürfen
    überall sein. Dauerhaft Zappelndes ermüdet, lenkt vom Formular ab und kostet
    Akku.
  - Nichts Bewegtes im Anfrageformular während der Eingabe. Das Formular ist das
    Ziel der Seite, nicht die Bühne.
  - Lighthouse muss in allen vier Kategorien bei mindestens 95 bleiben, mobil und
    Desktop. Das ist die eigentliche Mengenbegrenzung. Wenn eine Animation das
    kostet, fliegt sie raus.

AUFGABE 4 — WIE DIE GRAFIKEN ENTSTEHEN

Du darfst Higgsfield zur BILDgenerierung verwenden, und dabei ruhig großzügig sein.
Bilder sind günstig, und je mehr Motive du durchprobierst, desto besser wird die
Handschrift. Zwei Regeln dazu:

  - Erzeuge in Stapeln, nicht einzeln nacheinander.
  - Nicht endlos nachgenerieren, um ein Bild "noch schöner" zu machen. Das Erzeugte
    ist nur die Vorlage — es muss die Idee zeigen, nicht perfekt sein, weil es
    ohnehin als SVG nachgezeichnet wird. Ist ein Lauf brauchbar, nimm ihn.

KEINE VIDEOGENERIERUNG. Das ist die wichtigste Kostenregel, und ich sage sie so
deutlich, weil sie mich schon einmal mein gesamtes Guthaben gekostet hat: Ein
einziger Clip von zehn bis fünfzehn Sekunden verbraucht ein Vielfaches von dem, was
alle Bilder dieser Website zusammen kosten. Für Strichzeichnungen ist Video
außerdem das falsche Format — unscharf skaliert, farblich nicht an unsere Tokens
anzubinden, schwer, und bei reduzierter Bewegung nicht sauber abschaltbar.

Unsere Bewegung entsteht in GSAP, nicht im Videomodell. Das ist an den Scroll
gebunden, abschaltbar, gestochen scharf und ein Bruchteil so groß. Falls du je
meinst, ein Video wäre nötig: FRAG MICH VORHER und generier nichts.

WAS IN DIE WEBSITE GEHT, IST IMMER SVG. Gründe: Eine Strichzeichnung als SVG ist ein
paar Kilobyte statt hunderte, bleibt auf jedem Bildschirm scharf, bezieht ihre Farbe
per currentColor aus unseren Tokens, und nur als SVG lässt sich der Strich beim
Erscheinen zeichnen und bei reduzierter Bewegung sauber abschalten. Erzeugte
Rasterbilder direkt einzubauen ist keine Option: uneinheitliche Striche, Artefakte,
keine Farbanbindung, keine Strichanimation, und sie kosten uns das Lighthouse-Ziel.

Der Weg ist also: Motive überlegen -> in Stapeln als Bilder erzeugen -> mit mir die
Handschrift festlegen -> alles sauber als SVG nachzeichnen mit einheitlicher
Strichstärke und aufgeräumten Pfaden -> in GSAP animieren.

KEINE erzeugten Fotos oder Videos von Menschen bei der Arbeit. Das wären erfundene
Aufnahmen echter Einsätze — dasselbe Problem wie erfundene Bewertungen, und es ist
irreführend. Gezeichnete Figuren ja, vorgetäuschte Wirklichkeit nein.

Sag mir am Ende, wie viele Generierungen du gebraucht hast.

WAS SICH NICHT ÄNDERT

Kein Text, kein Preis, keine Reihenfolge, kein Formularfeld, keine FAQ-Antwort.
Wenn eine Illustration nur funktioniert, wenn ein Text kürzer wäre, ist die
Illustration falsch, nicht der Text.

Keine erfundenen Bewertungen, Sterne, Auszeichnungen oder Kennzahlen — auch nicht
als hübsche Grafik. Keine Countdown- oder Verknappungselemente. Die einzige Zahl auf
der Seite ist "8x" für die acht Prüfpunkte in der Qualitätssektion.

Die Barrierefreiheit bleibt auf dem erreichten Stand: sichtbarer Fokusring überall,
Trefferflächen mindestens 44x44px, Formularfelder mindestens 16px, kein horizontales
Scrollen. Illustrationen sind dekorativ und bekommen ein leeres alt-Attribut —
außer sie tragen Information, dann beschreib sie.

VORGEHEN

Arbeite in Runden, nicht in einem Durchlauf:
  Runde 1  Befund aus Aufgabe 1, mit Screenshots
  Runde 2  Motivblatt, alle Zeichnungen nebeneinander
  Runde 3  Bewegungsvokabular, schriftlich plus eine Beispielsektion
  Runde 4  Sektion für Sektion umsetzen
Zeig mir nach jeder Sektion einen Screenshot bei 1440px und 375px.

Am Ende müssen laufen und grün sein:
  npm run build
  node tools/_a11ytest.mjs
  node tools/_overflowtest.mjs
  node tools/_seriositaet.mjs
  node tools/_lighthouse.mjs

Dazu von Hand prüfen:
  - Seite mit abgeschaltetem JavaScript: ist alles lesbar, sind alle Bilder da?
  - prefers-reduced-motion: reduce: steht alles sofort im Endzustand, läuft nichts?
  - Auf einem echten Telefon scrollen: ruckelt nichts, wird nichts heiß?
```

---

# Prompt 12 — Abnahme

```text
Die Website ist gebaut. Führe jetzt die vollständige Abnahme durch.

Lies zuerst CLAUDE.md und CONTENT_SOURCE.md komplett.

1. Vollständigkeitsabgleich Inhalt
   Geh CONTENT_SOURCE.md Abschnitt für Abschnitt durch und prüfe für JEDEN Eintrag,
   ob er auf der neuen Website vorkommt — und zwar wortwörtlich. Gib eine Tabelle
   aus: Abschnitt | vorhanden ja/nein | wortgleich ja/nein | Fundstelle.
   Fehlendes ergänzen, Abweichungen zurück auf den Originalwortlaut setzen.
   Prüfe besonders: alle 13 Leistungen, alle 12 FAQ, die fünf Rechtstext-Absätze,
   alle Fehlermeldungen des Formulars, alle Knopfbeschriftungen.

2. Alle Prüfskripte, alle müssen grün sein:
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

3. Handprüfungen, die kein Skript abdeckt:
   - Seite mit ABGESCHALTETEM JavaScript öffnen: alle drei Routen müssen vollständig
     lesbar sein. Kein Text unsichtbar, keine Sektion leer, das Leistungsraster
     verlinkt weiterhin aufs Formular.
   - prefers-reduced-motion: reduce: keine Bewegung, Endzustände sofort.
   - Nur mit Tastatur durch die ganze Seite: Fokus immer sichtbar, Reihenfolge
     logisch, Menü und Aufklapper bedienbar, keine Fokusfalle.
   - Bei 320px, 375px, 390px, 768px, 1440px: kein horizontales Scrollen.
   - Alle Ankersprünge landen unter der Kopfzeile korrekt, nicht verdeckt.
   - Lighthouse mobil UND Desktop, alle vier Kategorien mindestens 95.

4. Baustellen-Reste, die JETZT verschwinden müssen:
   - tools/OFFEN.md muss leer sein, Skip-Zähler überall 0. (Erledigt gemeldet —
     bestätige es.)
   - og-fixify.png liegt in public/ und der og:image-Verweis zeigt darauf.
     (Erledigt gemeldet — bestätige, dass die Datei im BUILD landet, nicht nur
     im Quellordner.)
   - Die Route /styleguide war ausdrücklich temporär. Entferne sie jetzt: Route,
     Komponente, Verlinkungen. Sie war nie für Besucher gedacht, und noindex ist
     kein Ersatz für Nichtvorhandensein. Prüfe danach, dass der Build sie nicht
     mehr ausliefert.
   - Prüf die Konsistenz von robots.txt und den Auslieferungs-Headern. In der alten
     Konfiguration stand X-Robots-Tag: noindex auf ALLEN Seiten, während robots.txt
     "Allow: /" sagt. Für eine Vorschau ist das richtig, für den Livegang falsch.
     Sag mir, was aktuell gilt, und ändere nichts eigenmächtig — der Zeitpunkt der
     Freischaltung ist meine Entscheidung.

5. Prüf die drei Bewegungsmodi noch einmal am fertigen Build, weil GSAP jetzt
   nachgeladen wird und nicht mehr im Erstbündel steckt:
   - mit Bewegung: alle Selbstzeichnungen und Reveals laufen
   - ohne JavaScript: alle 56 Illustrationen sofort sichtbar, kein ungezeichneter
     Strich, kein unsichtbarer Text
   - prefers-reduced-motion: alles sofort im Endzustand, die eine Schleife steht
   Besonders der Erfolgszustand des Formulars: Er darf auch dann sauber erscheinen,
   wenn abgesendet wird, BEVOR der Bewegungs-Chunk geladen ist.

6. Restliste
   Schreib nach docs/ABNAHME.md, was NICHT grün ist, mit Begründung und
   Aufwandsschätzung. Ehrlich. Ein gemeldeter Restpunkt ist besser als ein
   stillschweigend übergangener.

Wichtig: Wenn eine Prüfung fehlschlägt, korrigiere den CODE. Passe niemals das
Prüfskript an, damit es grün wird. Einzige erlaubte Skript-Änderung, und die auch
nur während des Baus: eine Prüfung, deren Ziel noch nicht existiert, darf als
"übersprungen" gezählt statt mit einem Absturz beendet werden — der Zähler muss
bei der Abnahme auf 0 stehen.
```

---

# Werkzeug-Prompts (nach Bedarf, nicht der Reihe nach)

## Wenn dir eine fertige Sektion nicht gefällt

Der häufigste Fehler ist „mach es schöner". Das ist keine Anweisung, das ist eine
Hoffnung. Beschreibe stattdessen, was du **siehst** und was du **erwartest**:

```text
Die Sektion <NAME> gefällt mir nicht. Was ich sehe: <BESCHREIBUNG, z.B. "die
Überschrift und der Text darunter wirken gleich wichtig, mein Auge findet keinen
Anfang">. Was ich erwarte: <z.B. "die Überschrift soll deutlich führen, der Text
soll ruhiger zurücktreten">.

Zeig mir DREI Lösungsansätze dafür, jeweils als Screenshot bei 1440px und 375px.
Nicht drei Farbvarianten — drei unterschiedliche gestalterische Antworten.
Sag zu jedem, was er kostet.

Die eingefrorenen Regeln aus CLAUDE.md gelten unverändert: kein Text ändern,
keine Werte ändern, Kontrast AA, Trefferflächen 44px.
```

## Mobiler Feinschliff

```text
Prüfe die ganze Website bei 375x812 und 390x844, jede Sektion einzeln.

Achte auf: horizontales Clipping (ist ein Fehler, keine Geschmacksfrage) ·
Überschriften, die auf schmalen Bildschirmen brechen oder überlaufen · Trefferflächen
unter 44px · Formularfelder unter 16px Schriftgröße (iOS zoomt sonst beim Fokus) ·
Elemente, die vom mitlaufenden unteren Bereich verdeckt werden · Ankersprünge, die
unter der Kopfzeile landen.

Miss die Werte, schätze sie nicht. Zeig mir je Sektion einen Screenshot und
darunter die gefundenen Abweichungen. Dann korrigiere und prüfe erneut.
node tools/_overflowtest.mjs muss danach grün sein.
```

## Wenn Lighthouse unter 95 liegt

```text
Lighthouse liegt bei <WERT> in <KATEGORIE>. Zeig mir zuerst die konkreten
Einzelbefunde mit ihrem jeweiligen Punkteanteil, bevor du etwas änderst.

Danach: Behebe sie in der Reihenfolge größter Wirkung. Nach jeder Änderung neu
messen und den Wert nennen.

Nicht erlaubt zur Punkteverbesserung: Inhalte entfernen, Rechtstexte einklappen,
Schriftgrößen unter die Vorgaben senken, Animationen behalten aber
prefers-reduced-motion ignorieren, oder Bilder so stark komprimieren, dass sie
sichtbar leiden.
```

---

## Was du bewusst NICHT prompten solltest

- **„Optimiere die Texte fürs Marketing."** Die Wortwahl ist juristisch und
  positionierungstechnisch abgestimmt. Jede Glättung riskiert ein Wortverbot.
- **„Mach das Formular kürzer / einstufiger / smarter."** Vier Pflichtfelder sind
  bereits das Minimum für eine bearbeitbare Anfrage. Weniger heißt Rückruf, um zu
  fragen, was ohnehin im Formular hätte stehen können.
- **„Füg Bewertungen / Kundenstimmen / Trust-Logos hinzu."** Es gibt keine echten.
  Erfundene sind verboten und wurden aus der alten Seite bereits einmal entfernt.
- **„Mach es dringlicher."** Countdown, Verknappung und erfundene Reaktionszeiten
  sind gesperrt. Bei Fixify ist Seriosität das Conversion-Argument.
- **„Bau alles auf einmal."** Ein Prompt über die ganze Seite liefert überall
  Mittelmaß und lässt sich nicht sauber korrigieren.
