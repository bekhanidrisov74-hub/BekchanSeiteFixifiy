import type { SVGProps } from 'react'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/cn'
import { ladeMotion } from '@/lib/motion'
import { IlluGSiphonSzene } from '@/components/illu-g'

/* Die Zeichensprache der Seite (Prompt 11, Handschrift freigegeben):
   handgezeichnete flache Linien in EINER Tinte, 2px auf jeder Größe
   (vector-effect: non-scaling-stroke via .illu), runde Enden, unschattiert.
   Tonflächen ([data-flaeche]) sind die einzige Flächenstufe, Akzentfüllungen
   ([data-akzent]) sparsam; Punktaugen als [data-fuell]. Alles dekorativ
   (aria-hidden), immer im Negativraum, nie in Karten.
   Vorlagen: docs/fortschritt/motive-vorlagen/ · Animation: docs/MOTION.md (V1). */

type IlluProps = SVGProps<SVGSVGElement> & { titel?: string }

function Illu({ className, children, viewBox, preserveAspectRatio, ...rest }: IlluProps) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      data-illu
      className={cn('illu', className)}
      {...rest}
    >
      {children}
    </svg>
  )
}

/* ---- Übergangs-Horizont: Wiener Dächerlinie -------------------------------
   Flache Tonfläche als Silhouette, Linien-Details obenauf (Rauchfänge,
   Antennen, Gauben, Kirchturm). Volle Breite, Höhe fix, Ränder werden
   beschnitten (slice) — die Skyline skaliert nicht, sie läuft weiter. */
export function IlluDaecher({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice" className={className} {...rest}>
      {/* Silhouette als Tonfläche */}
      <path
        data-flaeche
        fill="var(--illu-flaeche)"
        stroke="none"
        d="M0,150 L0,96 L70,96 L110,58 L150,96 L210,96 L210,112 L260,112 L260,72 L305,42 L350,72 L350,96 L448,96 L448,34 Q464,16 480,34 L480,96 L560,96 L560,112 L600,74 L640,112 L720,112 L720,88 L800,88 L840,52 L880,88 L880,112 L980,112 L1020,72 L1060,112 L1140,112 L1140,92 L1200,92 L1250,62 L1300,92 L1300,112 L1440,112 L1440,150 Z"
      />
      {/* Rauchfänge */}
      <path d="M122,72 v-20 h14 v10" />
      <path d="M615,88 v-18 h13 v9" />
      <path d="M1262,72 v-16 h13 v8" />
      {/* Antennen */}
      <path d="M305,42 V12 M305,20 l-13,-8 M305,20 l13,-8" />
      <path d="M840,52 V24 M827,31 h26 M831,39 h18" />
      {/* Kirchturm-Uhr */}
      <circle cx="464" cy="62" r="8" />
      <path d="M464,58 v4 h3" />
      {/* Gauben-Fenster */}
      <rect x="520" y="112" width="18" height="15" rx="2" />
      <path d="M529,112 v15" />
      <rect x="742" y="96" width="16" height="13" rx="2" />
      <rect x="1080" y="120" width="18" height="15" rx="2" />
      <path d="M1089,120 v15" />
    </Illu>
  )
}

/* ---- Hero-Szene (generierter Vektor) mit der EINEN Endlosschleife ---------
   Die drei getaggten Tropfen ([data-tropfen-loop]) der generierten Szene
   fallen alle ~4 s; Logik unverändert im nachgeladenen Motion-Chunk. */
export function IlluGSiphonMitTropfen(props: IlluProps) {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    let aktiv = true
    let aufraeumen: (() => void) | undefined
    ladeMotion().then((m) => {
      if (aktiv && ref.current) aufraeumen = m.starteTropfenLoop(ref.current)
    })
    return () => {
      aktiv = false
      aufraeumen?.()
    }
  }, [])
  return <IlluGSiphonSzene ref={ref} {...props} />
}

/* ---- Hero-Szene: Techniker repariert den Siphon --------------------------- */
export function IlluSiphonSzene({ className, ...rest }: IlluProps) {
  const ref = useRef<SVGSVGElement>(null)

  /* Die EINE Endlosschleife der Seite: ein Tropfen löst sich alle ~4 s vom
     Siphon. Pausiert außerhalb des Sichtfelds, existiert nur ohne
     reduced-motion (docs/MOTION.md) — Logik im nachgeladenen Motion-Chunk. */
  useEffect(() => {
    let aktiv = true
    let aufraeumen: (() => void) | undefined
    ladeMotion().then((m) => {
      if (aktiv && ref.current) aufraeumen = m.starteTropfenLoop(ref.current)
    })
    return () => {
      aktiv = false
      aufraeumen?.()
    }
  }, [])

  return (
    <Illu ref={ref} viewBox="0 0 440 250" className={className} {...rest}>
      {/* Waschbecken, wandhängend */}
      <path d="M64,58 H252" />
      <path d="M64,58 Q68,104 140,108 H196 Q248,104 252,58" />
      <path d="M236,58 v-16 q0,-11 -13,-11 h-7" />
      <path d="M216,31 v-6" />
      {/* Abfluss + Siphon (P-Bogen) */}
      <path d="M158,108 V158" />
      <path d="M158,158 v10 a23,23 0 0 0 46,0 v-6" />
      <path d="M204,162 v-10 h34" />
      <path d="M150,118 h16 M150,126 h16" />
      <path d="M196,152 h16" />
      {/* Techniker: steht leicht vorgebeugt, beide Arme an der Rohrzange
          (Bauart Blatt 4: runder Kopf, Punktaugen, Latzhose, Gurttasche) */}
      <circle cx="310" cy="104" r="16" />
      <circle data-fuell fill="currentColor" stroke="none" cx="302" cy="106" r="2.2" />
      <circle data-fuell fill="currentColor" stroke="none" cx="310" cy="103" r="2.2" />
      {/* Rumpf */}
      <path d="M302,119 C295,129 292,143 293,160" />
      <path d="M318,120 C327,132 329,146 327,162" />
      <path d="M293,160 C303,167 317,167 327,162" />
      {/* Latz + Träger */}
      <rect x="300" y="132" width="20" height="13" rx="2" />
      <path d="M303,132 l-4,-9 M317,132 l3,-9" />
      {/* Gurttasche (Akzent) */}
      <rect data-akzent fill="var(--color-orange)" x="322" y="149" width="14" height="12" rx="3" />
      {/* Hosenbeine mit Sohlen */}
      <path d="M295,163 L289,204" />
      <path d="M305,165 L299,204" />
      <path d="M286,208 c0,-3 2,-4 4,-4 h9" />
      <path d="M314,166 L313,204" />
      <path d="M324,164 L326,204" />
      <path d="M310,208 c0,-3 2,-4 4,-4 h12" />
      {/* Beide Arme zur Rohrzange */}
      <path d="M301,126 C282,134 264,144 250,152" />
      <path d="M312,130 C296,140 280,150 266,158" />
      <circle cx="247" cy="153" r="4.5" />
      {/* Rohrzange packt den Bogen */}
      <path d="M243,151 L209,141" />
      <path d="M209,141 l-7,-15 M209,141 l-17,-6" />
      {/* Bodenlinie */}
      <path d="M232,212 H352" />
      {/* Tropfen am Siphon: einer statisch, einer als Schleife */}
      <path d="M181,130 c-3,5 -5,8 -5,11 a5,5 0 0 0 10,0 c0,-3 -2,-6 -5,-11 Z" />
      <g data-tropfen-loop>
        <path d="M181,186 c-3,5 -5,8 -5,11 a5,5 0 0 0 10,0 c0,-3 -2,-6 -5,-11 Z" />
      </g>
      {/* Werkzeugkoffer */}
      <rect x="360" y="172" width="66" height="38" rx="6" />
      <rect data-akzent fill="var(--color-orange)" x="360" y="160" width="66" height="13" rx="6" stroke="currentColor" />
      <path d="M380,160 a13,11 0 0 1 26,0" />
      <path d="M393,173 v8" />
    </Illu>
  )
}

/* ---- Himmel-Vokabular ------------------------------------------------------ */
export function IlluWolke({ className, gefuellt, ...rest }: IlluProps & { gefuellt?: boolean }) {
  return (
    <Illu viewBox="0 0 68 34" className={className} {...rest}>
      <path
        fill={gefuellt ? 'var(--illu-flaeche)' : 'none'}
        d="M12,28 a9,9 0 0 1 -2,-17 a13,13 0 0 1 25,-4 a10,10 0 0 1 12,10 a7,7 0 0 1 6,11 Z"
      />
    </Illu>
  )
}

export function IlluTropfen({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 24 32" className={className} {...rest}>
      <path d="M12,3 C7,11 4,16 4,21 a8,8 0 0 0 16,0 C20,16 17,11 12,3 Z" />
    </Illu>
  )
}

export function IlluFunke({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 26 32" className={className} {...rest}>
      <path d="M15,2 L6,18 h6 L10,30 L21,13 h-6 L19,2 Z" />
    </Illu>
  )
}

/** Schraubenkopf-Stern: kleiner Kreis mit Kreuzschlitz */
export function IlluSchraubenkopf({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 24 24" className={className} {...rest}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12,7 v10 M7,12 h10" />
    </Illu>
  )
}

/** Telefonhörer mit Klingelbögen — Mikromotiv der Notfall-Leiste */
export function IlluHoererKlingel({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 40 30" className={className} {...rest}>
      <path d="M8,12 c1,-6 16,-6 17,0 l-2,5 c-4,-2 -9,-2 -13,0 z" transform="rotate(-18 16 14)" />
      <path d="M30,8 a10,10 0 0 1 4,7 M33,2 a16,16 0 0 1 6,11" />
    </Illu>
  )
}

/* ---- Die Figur: EINE Bauart (Blatt 4) — gemeinsamer Körper, Posen variieren
   nur Arme und Requisiten. Frontal, Boden bei y=210, Mitte x=60. */
function FigurKoerper() {
  return (
    <>
      <circle cx="60" cy="26" r="16" />
      <circle data-fuell fill="currentColor" stroke="none" cx="54" cy="28" r="2.2" />
      <circle data-fuell fill="currentColor" stroke="none" cx="65" cy="28" r="2.2" />
      <path d="M46,44 C42,58 41,74 43,90" />
      <path d="M74,44 C78,58 79,74 77,90" />
      <path d="M43,90 C50,96 70,96 77,90" />
      <rect x="50" y="56" width="20" height="13" rx="2" />
      <path d="M53,56 l-4,-9 M67,56 l4,-9" />
      <rect data-akzent fill="var(--color-orange)" x="71" y="76" width="13" height="12" rx="3" />
      <path d="M50,93 L48,150" />
      <path d="M58,94 L58,150" />
      <path d="M44,154 c0,-3 2,-4 4,-4 h10" />
      <path d="M64,94 L64,150" />
      <path d="M72,93 L74,150" />
      <path d="M60,154 c0,-3 2,-4 4,-4 h12" />
    </>
  )
}

/** Figur mit Telefonhörer am Ohr — „Rufen Sie uns an" */
export function IlluFigurTelefon({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 130 162" className={className} {...rest}>
      <FigurKoerper />
      {/* linker Arm hängt, rechter hält den Hörer ans Ohr */}
      <path d="M46,50 C42,62 42,74 45,84" />
      <path d="M74,50 C88,50 92,42 88,33" />
      {/* Hörer: klassische Hantelform, ans Ohr gelegt */}
      <path d="M82,14 c5,-4 11,-2 12,4 l-5,3 c-1,-3 -3,-4 -5,-4 z" transform="rotate(52 86 20)" />
      <path d="M84,32 c-3,-1 -4,-3 -3,-6" />
      <path d="M98,12 a10,10 0 0 1 4,7 M103,5 a15,15 0 0 1 6,11" />
    </Illu>
  )
}

/** Figur winkt — Begrüßung im Kontaktband */
export function IlluFigurWinkt({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 150 162" className={className} {...rest}>
      <FigurKoerper />
      <path d="M46,50 C42,62 42,74 45,84" />
      <path d="M74,48 C84,40 89,31 92,21" />
      <circle cx="93" cy="18" r="4.5" />
      {/* Abgestellter Werkzeugkoffer */}
      <rect x="102" y="126" width="42" height="26" rx="5" />
      <rect data-akzent fill="var(--color-orange)" x="102" y="118" width="42" height="9" rx="4" stroke="currentColor" />
      <path d="M115,118 a9,7 0 0 1 16,0" />
    </Illu>
  )
}

/** Figur trägt den Werkzeugkoffer — „Das erledigen wir" */
export function IlluFigurKoffer({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 136 162" className={className} {...rest}>
      <FigurKoerper />
      <path d="M46,50 C42,62 42,74 45,84" />
      <path d="M74,50 C80,64 82,78 82,92" />
      {/* Koffer in der Hand */}
      <rect x="66" y="100" width="46" height="30" rx="5" />
      <rect data-akzent fill="var(--color-orange)" x="66" y="94" width="46" height="8" rx="4" stroke="currentColor" />
      <path d="M82,94 v-4 h12 v4" />
      <path d="M89,102 v7" />
    </Illu>
  )
}

/** Figur hakt eine Checkliste ab — Qualität/Prüfung */
export function IlluFigurCheckliste({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 160 162" className={className} {...rest}>
      <FigurKoerper />
      {/* beide Arme halten das Klemmbrett vor dem Körper */}
      <path d="M46,52 C48,62 52,70 57,74" />
      <path d="M74,52 C72,62 68,70 63,74" />
      {/* Klemmbrett */}
      <rect x="40" y="74" width="40" height="52" rx="4" fill="var(--color-canvas)" />
      <path d="M52,74 v-5 h16 v5" />
      {/* Zeilen mit Häkchen — die Haken stehen im Markup zuletzt und zeichnen
          sich dadurch als Schlussgeste (V3 der Bewegungssprache) */}
      <path d="M56,88 h18 M56,100 h18 M56,112 h18" />
      <path d="M45,88 l3,3 5,-6" />
      <path d="M45,100 l3,3 5,-6" />
      <path d="M45,112 l3,3 5,-6" />
      {/* Schild mit Haken daneben */}
      <path d="M124,58 l-18,7 v13 c0,11 7,19 18,23 c11,-4 18,-12 18,-23 v-13 z" />
      <path d="M116,80 l6,6 10,-11" />
    </Illu>
  )
}

/** Figur geht mit Koffer — wandert im Ablauf von Station zu Station */
export function IlluFigurGehend({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 120 162" className={className} {...rest}>
      {/* Profil nach rechts */}
      <circle cx="56" cy="26" r="15" />
      <circle data-fuell fill="currentColor" stroke="none" cx="63" cy="27" r="2.2" />
      <path d="M48,42 C44,56 44,72 47,88" />
      <path d="M64,42 C68,56 68,72 66,88" />
      <path d="M47,88 C53,93 61,93 66,88" />
      <rect x="50" y="54" width="14" height="12" rx="2" />
      <path d="M52,54 l-3,-8 M62,54 l2,-8" />
      {/* Beine im Schritt */}
      <path d="M62,90 L76,118 L74,150" />
      <path d="M70,154 c0,-3 2,-4 4,-4 h11" />
      <path d="M52,90 C46,110 40,128 32,144" />
      <path d="M26,148 c1,-3 3,-4 5,-3 l9,4" />
      {/* hinterer Arm schwingt, vorderer trägt den Koffer */}
      <path d="M50,48 C42,58 36,68 33,78" />
      <path d="M64,48 C70,62 74,76 75,90" />
      <rect x="60" y="96" width="40" height="26" rx="5" />
      <rect data-akzent fill="var(--color-orange)" x="60" y="90" width="40" height="8" rx="4" stroke="currentColor" />
      <path d="M74,90 v-3 h11 v3" />
    </Illu>
  )
}

/** Figur prüft mit der Wasserwaage — „nachvollziehbare Übersicht" */
export function IlluFigurWasserwaage({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 130 162" className={className} {...rest}>
      <FigurKoerper />
      {/* beide Arme halten die Waage waagrecht vor dem Körper */}
      <path d="M46,52 C48,62 52,68 56,71" />
      <path d="M74,52 C72,62 68,68 64,71" />
      <rect x="18" y="70" width="86" height="15" rx="4" fill="var(--color-canvas)" />
      <rect x="50" y="73" width="20" height="9" rx="2" />
      <circle data-fuell fill="currentColor" stroke="none" cx="60" cy="77.5" r="1.6" />
    </Illu>
  )
}

/** Werkzeug-Stillleben: offener Koffer mit Werkzeug, daneben die Wasserwaage */
export function IlluWerkzeugRuhe({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 260 130" className={className} {...rest}>
      {/* Wasserwaage mit Libelle */}
      <rect x="10" y="86" width="130" height="22" rx="6" />
      <path d="M34,86 v22 M116,86 v22" />
      <rect x="58" y="91" width="34" height="12" rx="4" />
      <circle data-fuell fill="currentColor" stroke="none" cx="75" cy="97" r="2" />
      {/* Offener Werkzeugkoffer */}
      <rect x="158" y="62" width="88" height="46" rx="7" />
      {/* aufgeklappter Deckel */}
      <path data-akzent fill="var(--color-orange)" stroke="currentColor" d="M162,58 L178,22 h48 L242,58 Z" />
      <path d="M190,40 a12,10 0 0 1 24,0" />
      {/* Werkzeug schaut heraus: Schraubenzieher-Griff und Hammerkopf */}
      <path d="M172,62 v-8 m-4,0 h8" />
      <path d="M226,62 v-10" />
      <rect x="218" y="44" width="17" height="9" rx="3" />
      {/* Bodenlinie */}
      <path d="M4,110 H254" />
    </Illu>
  )
}

/** Uhr, groß und kreislos — „vor Arbeitsbeginn" */
export function IlluUhr({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 96 96" className={className} {...rest}>
      <circle cx="48" cy="48" r="38" />
      <path d="M48,16 v6 M48,74 v6 M16,48 h6 M74,48 h6" />
      <path d="M48,48 V30 M48,48 l13,9" />
      <path d="M40,4 a44,44 0 0 1 16,0" />
    </Illu>
  )
}

/** Türschloss mit Schlüssel — Rechtsseiten */
export function IlluSchlossSchluessel({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 150 120" className={className} {...rest}>
      <rect x="20" y="46" width="64" height="56" rx="10" />
      <path d="M34,46 V32 a18,18 0 0 1 36,0 v14" />
      <circle cx="52" cy="70" r="7" />
      <path d="M52,77 v12" />
      {/* Schlüssel daneben */}
      <circle cx="118" cy="58" r="11" />
      <path d="M118,69 v34 M118,92 h10 M118,101 h13" />
    </Illu>
  )
}

/** Klemmbrett mit Häkchen — Impressum/Offenlegung */
export function IlluKlemmbrett({ className, ...rest }: IlluProps) {
  return (
    <Illu viewBox="0 0 110 140" className={className} {...rest}>
      <rect x="14" y="16" width="82" height="112" rx="7" />
      <path d="M40,16 v-8 h30 v8" />
      <path d="M42,48 h38 M42,72 h38 M42,96 h24" />
      <path d="M24,48 l4,4 7,-8" />
      <path d="M24,72 l4,4 7,-8" />
      <path d="M24,96 l4,4 7,-8" />
    </Illu>
  )
}
