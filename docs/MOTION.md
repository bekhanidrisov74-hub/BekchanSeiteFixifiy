# Bewegungsvokabular — Fixify (Stand: generierte Vektoren)

Die Illustrationen sind die generierten, füllungsbasierten Vektoren
(docs/fortschritt/motive-vorlagen{,-2}, aufbereitet via
tools/_illu-aufbereitung.mjs). Gefüllte Formen können sich nicht selbst
zeichnen — die Entstehungs-Vokabel ist deshalb das **Aufdecken**: ein
gerichteter Clip-Wipe, der der Zeichenbewegung ähnlich sieht, aber nur
`transform` animiert. Die Priorität ist entschieden: Qualität der Zeichnung
vor Animationstechnik. Wenige Bewegungsarten, überall gleich angewandt.

## Die fünf Vokabeln

| # | Vokabel | Was passiert | Werte |
|---|---|---|---|
| V1 | **Aufdecken** | Jede Illustration (`svg[data-illu-g]`) entsteht beim ersten Erscheinen: ein `<clipPath>`-Rechteck (`[data-aufdeck]`) wird von links aufgezogen (scaleX 0 → 1, transform-origin links). Die Zeichnungen einer Sektion decken beim Sektionseintritt gestaffelt auf (EIN Trigger je Sektion — ~90 Einzeltrigger kosteten 192 ms Blockierzeit) | 700 ms, `power2.inOut`, Stagger 50 ms; ScrollTrigger `top 75%`, once |
| V2 | **Sektionseintritt** | `[data-reveal]`-Kinder einer Sektion treten gestaffelt an (opacity 0→1, y 24→0) | 500 ms, `power2.out`, Stagger 50 ms, ScrollTrigger `top 75%`, once |
| V3 | **Figur bei der Arbeit** (scrollgebunden) | EINE Stelle: Im ABLAUF wandert die gehende Figur mit dem Scroll auf der Bodenlinie von Station 01 zu 04 (scrub, nur x-transform). Die frühere zweite Stelle (Qualitäts-Häkchen zeichnen sich zum Zähler) entfällt: die Checklisten-Figur ist jetzt EIN gefüllter Vektor und entsteht wie alle anderen per V1 | scrub 0,5 |
| V4 | **Hover** | Wie bisher: Knöpfe/Links per CSS 150 ms (Farbe, 1px-Druck, Pfeilversatz). Rasterzellen schieben ihr →, sonst nichts — Illustrationen reagieren nicht auf Hover | 150 ms ease-out |
| V5 | **Zustandsmomente** | Erfolgszustand des Formulars: das große ✓ zeichnet sich (einmalig, 400 ms) — es ist ein handgesetztes Stroke-UI-Glyph, KEIN generiertes Asset; für Stroke-Glyphen bleibt das Selbstzeichnen erlaubt. Die Zeilen treten mit V2 an. Die 8×-Zahl zählt einmal 0→8 hoch (800 ms, `power1.inOut`) | einmalig, nie in Schleife |

## Die eine Endlosschleife

Genau EINE auf der ganzen Seite: die **drei Wassertropfen der generierten
Siphon-Szene** (`[data-tropfen-loop]`) fallen alle ~4 s leicht gestaffelt
(transform/opacity, 900 ms). Sie pausiert, sobald die Szene das Sichtfeld
verlässt (ScrollTrigger toggleActions), und existiert bei reduzierter Bewegung
nicht. Keine zweite Schleife, kein Puls, nichts Zappelndes.

## Der Fallstrick beim Aufdecken (Pflichtprüfung)

Ohne JavaScript muss jede Illustration VOLLSTÄNDIG sichtbar sein. Das
Clip-Rechteck deckt im Markup deshalb immer die GANZE viewBox — verdeckt wird
ausschließlich per `gsap.set()` im Motion-Chunk (analog zur opacity-Regel:
nie im CSS oder Markup verstecken). Nach jeder Änderung mit deaktiviertem
JavaScript am Build prüfen.

## Harte Grenzen (eingefroren, CLAUDE.md 1.6 + Prompt 11)

- Alles in `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`;
  bei reduzierter Bewegung stehen alle Endzustände sofort, nichts läuft.
- Startzustände NUR per `gsap.set()`, nie CSS `opacity:0` — ohne JavaScript ist
  jede Zeichnung und jeder Text sofort vollständig sichtbar.
- Animiert werden nur `transform`, `opacity`, `stroke-dashoffset`
  (Letzteres nur noch für Stroke-UI-Glyphen wie das Erfolgs-✓).
- Nichts Bewegtes im Anfrageformular während der Eingabe; die Karte bleibt Bühne-frei.
- Illustrationen sind dekorativ (`aria-hidden`); absolut positionierte stecken
  in einer clippenden `illu-ebene` (kein Überlauf bei 320px). Die frühere
  Regel „nie in Karten" hat der Auftraggeber mit der Vollverteilung
  AUFGEHOBEN (Leistungskarten, Belegliste, Prüfkasten tragen Motive) —
  Karteninnere Motive sind icon-klein und statisch. Die Formularkarte bleibt
  als einzige bühnenfrei: `[data-buehne-frei]` nimmt ihre Zeichnungen vom
  Aufdecken aus (eingefrorene Regel 1.5: nichts Bewegtes im Formular).
- Lighthouse ≥ 95 in allen vier Kategorien, mobil und Desktop.

## Umsetzung

`src/lib/motion.ts`: `useSektionMotion()` — EIN Hook je Sektion, der V1 + V2
gemeinsam orchestriert (Reveal der Textkinder, parallel das Aufdecken der
Illustrationen der Sektion). Sonderfälle (Wander-Figur, Tropfen, 8×) leben in
ihren Komponenten, nutzen aber dieselben Dauern/Kurven.
Alle Illustrationen: generierte füllungsbasierte Vektoren als Inline-SVG,
Tinte = `currentColor`, Aussparungen = `var(--illu-papier)`, Akzente =
`var(--color-orange)`, Silhouetten = `var(--illu-flaeche)` — die Farbe erbt
vom Elternelement und stimmt auch auf dunklen Bändern.
