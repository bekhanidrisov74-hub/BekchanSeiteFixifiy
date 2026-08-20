# Bewegungsvokabular — Fixify (Prompt 11, ersetzt das Konzept aus Prompt 2)

Die Bewegung ist aus der Zeichnung abgeleitet: Der natürliche Bewegungsgedanke
einer Linienzeichnung ist das ZEICHNEN. Striche ziehen sich beim Erscheinen
selbst — das ist die Signatur der Seite. Wenige Bewegungsarten, überall gleich
angewandt; jede Bewegung hat einen Grund.

## Die fünf Vokabeln

| # | Vokabel | Was passiert | Werte |
|---|---|---|---|
| V1 | **Selbstzeichnen** | Jede Strichillustration zeichnet sich beim ersten Erscheinen: `stroke-dashoffset` Pfadlänge → 0, Pfade in Zeichenreihenfolge (Hauptform → Details), danach blenden Akzentfüllungen ein | je Pfad 0,5 s, Stagger 70 ms, `power1.inOut`; Füllungen: opacity 0→1, 250 ms, nach den Linien; ScrollTrigger `top 78%`, once |
| V2 | **Sektionseintritt** | `[data-reveal]`-Kinder einer Sektion treten gestaffelt an (opacity 0→1, y 24→0) | 500 ms, `power2.out`, Stagger 80 ms, ScrollTrigger `top 75%`, once |
| V3 | **Figur bei der Arbeit** (scrollgebunden) | Genau zwei Stellen: Im ABLAUF wandert die gehende Figur mit dem Scroll auf der Bodenlinie von Station 01 zu 04 (scrub, nur x-transform). In der QUALITÄT haken sich die Checklisten-Striche synchron zum 8×-Zähler | scrub 0,5; Häkchen je 200 ms nacheinander |
| V4 | **Hover** | Wie bisher: Knöpfe/Links per CSS 150 ms (Farbe, 1px-Druck, Pfeilversatz). NEU: Rasterzellen schieben ihr →, sonst nichts — Illustrationen reagieren nicht auf Hover | 150 ms ease-out |
| V5 | **Zustandsmomente** | Erfolgszustand des Formulars: das große ✓ zeichnet sich (V1, einmalig, 400 ms), die Zeilen treten mit V2 an. Die 8×-Zahl zählt einmal 0→8 hoch (800 ms, `power1.inOut`) | einmalig, nie in Schleife |

## Die eine Endlosschleife

Genau EINE auf der ganzen Seite: der **Wassertropfen am Siphon der Hero-Szene**
löst sich alle ~4 s (transform/opacity, 900 ms). Sie pausiert, sobald die Szene
das Sichtfeld verlässt (ScrollTrigger toggleActions), und existiert bei
reduzierter Bewegung nicht. Keine zweite Schleife, kein Puls, nichts Zappelndes.

## Harte Grenzen (eingefroren, CLAUDE.md 1.6 + Prompt 11)

- Alles in `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`;
  bei reduzierter Bewegung stehen alle Endzustände sofort, nichts läuft.
- Startzustände NUR per `gsap.set()`, nie CSS `opacity:0` — ohne JavaScript ist
  jede Zeichnung und jeder Text sofort vollständig sichtbar.
- Animiert werden nur `transform`, `opacity`, `stroke-dashoffset`.
- Nichts Bewegtes im Anfrageformular während der Eingabe; die Karte bleibt Bühne-frei.
- Illustrationen sind dekorativ (`aria-hidden`), liegen im Negativraum, nie in
  Karten, und stecken in einer clippenden `illu-ebene` (kein Überlauf bei 320px).
- Lighthouse ≥ 95 in allen vier Kategorien, mobil und Desktop.

## Umsetzung

`src/lib/motion.ts`: `useSektionMotion()` — EIN Hook je Sektion, der V1 + V2
gemeinsam orchestriert (erst Reveal der Textkinder, parallel das Zeichnen der
Illustrationen der Sektion). Sonderfälle (Wander-Figur, Häkchen, Tropfen,
8×) leben in ihren Komponenten, nutzen aber dieselben Dauern/Kurven.
Alle Illustrationen: `stroke="currentColor"`, `vector-effect:
non-scaling-stroke` (2px auf jeder Größe — eine Strichstärke, eine Handschrift).
