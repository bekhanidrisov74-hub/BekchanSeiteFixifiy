/* Wegwerf-Helfer: gruppiert Pfade einer Vorlage zu Motiv-Clustern (Bbox-Nähe)
   und druckt die Cluster-Rechtecke — Grundlage für die Crop-Rects im Manifest.
   Aufruf: node tools/_tmp-cluster.mjs <svg-datei> [abstand=40] */
import { readFileSync } from 'node:fs'

const datei = process.argv[2]
const abstand = Number(process.argv[3] ?? 40)
const roh = readFileSync(datei, 'utf8')
const vb = roh.match(/viewBox="([\d. ]+)"/)[1]
const kaesten = []
for (const m of roh.matchAll(/<path [^>]*fill="([^"]+)"[^>]*d="([^"]+)"/g)) {
  const z = m[2].match(/-?\d+(?:\.\d+)?/g).map(Number)
  let minX = 1 / 0, minY = 1 / 0, maxX = -1 / 0, maxY = -1 / 0
  for (let i = 0; i + 1 < z.length; i += 2) {
    minX = Math.min(minX, z[i]); maxX = Math.max(maxX, z[i])
    minY = Math.min(minY, z[i + 1]); maxY = Math.max(maxY, z[i + 1])
  }
  // Hintergrund (nahezu vollflächig) ignorieren
  const [, , bw, bh] = vb.split(/\s+/).map(Number)
  if ((maxX - minX) * (maxY - minY) > 0.85 * bw * bh) continue
  kaesten.push({ minX, minY, maxX, maxY, n: 1 })
}
const schneidet = (a, b) =>
  a.minX - abstand < b.maxX && b.minX - abstand < a.maxX && a.minY - abstand < b.maxY && b.minY - abstand < a.maxY
let cluster = kaesten
for (;;) {
  let fusioniert = false
  const neu = []
  for (const k of cluster) {
    const ziel = neu.find((z) => schneidet(z, k))
    if (ziel) {
      ziel.minX = Math.min(ziel.minX, k.minX); ziel.minY = Math.min(ziel.minY, k.minY)
      ziel.maxX = Math.max(ziel.maxX, k.maxX); ziel.maxY = Math.max(ziel.maxY, k.maxY)
      ziel.n += k.n
      fusioniert = true
    } else neu.push({ ...k })
  }
  cluster = neu
  if (!fusioniert) break
}
console.log(`viewBox ${vb} — ${cluster.length} Cluster (Abstand ${abstand}):`)
cluster
  .sort((a, b) => a.minX - b.minX)
  .forEach((c) =>
    console.log(
      `  [${Math.round(c.minX)}, ${Math.round(c.minY)}, ${Math.round(c.maxX)}, ${Math.round(c.maxY)}]  (${c.n} Pfade, Mitte ${Math.round((c.minX + c.maxX) / 2)},${Math.round((c.minY + c.maxY) / 2)})`,
    ),
  )
