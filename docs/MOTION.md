# Bewegungskonzept — Fixify (Prompt 2, B5)

Bewegung hat bei Fixify genau drei Aufgaben. Alles, was keine davon erfüllt,
bewegt sich nicht.

1. **Reihenfolge erklären** — Inhalte treten beim Erscheinen kurz an
   (Einstands-Reveal), damit das Auge die Leserichtung angeboten bekommt.
2. **Interaktion bestätigen** — Knöpfe und Links quittieren Hover/Druck
   (reine CSS-Transitions, kein JS).
3. **Eine Zahl beweisen** — die `8×`-Kennzahl zählt einmal hoch (kommt mit der
   Qualitätssektion; ohne JS und bei reduzierter Bewegung steht sie sofort im
   Endzustand).

**Nicht vorgesehen:** Dauerschleifen, Puls-Effekte, Parallax, bewegte
Illustrationen, Scroll-Hijacking. Das System ist plakathaft — Plakate hängen still.

## Werte

| Baustein | Eigenschaften | Dauer | Kurve | Versatz |
|---|---|---|---|---|
| Einstands-Reveal | `opacity 0→1`, `y 24→0` | 500 ms | `power2.out` | 80 ms Stagger je Gruppe |
| Knopf/Link Hover & Aktiv | Farbe, `translateY(1px)`, Pfeilversatz | 150 ms | `ease-out` | — |
| 8×-Zähler (später) | Zahlwert 0→8 | 800 ms | `power1.inOut` | — |

Ein Element erlebt seinen Reveal genau einmal. Nichts bewegt sich länger als
800 ms. Es bewegt sich nie mehr als eine Gruppe gleichzeitig.

## Regeln (eingefroren aus CLAUDE.md 1.6)

- Alles Bewegte läuft in `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`.
  Bei reduzierter Bewegung: Endzustände sofort, keine Loop-Animationen
  (der Lade-Kreisel der Knöpfe steht dann still, der Zustand bleibt über
  `aria-busy` angesagt).
- Startzustände setzt NUR JavaScript (`gsap.set()`), nie CSS `opacity: 0` —
  ohne JavaScript ist die Seite vollständig lesbar, nichts ist unsichtbar.
- Kein `transition: all`. Animiert werden nur `opacity` und `transform`
  (compositor-freundlich); Farben nur in den 150-ms-Hover-Transitions.

## Umsetzung

`src/lib/motion.ts` stellt `useReveal()` bereit: Der Hook nimmt alle
`[data-reveal]`-Kinder seines Scopes, setzt den Startzustand per `gsap.set()`
und spielt den Reveal einmal ab. Beispielanwendung: Kopf der Styleguide-Seite
(`src/pages/Styleguide.tsx`). Die Sektionen der echten Seite übernehmen beim
Bau denselben Hook, dann ScrollTrigger-gesteuert je Sektion.
