import { chromium } from 'playwright'
import lighthouse from 'lighthouse'
import { preview } from 'vite'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..').replace(/\\/g, '/')
fs.mkdirSync(`${root}/shots`, { recursive: true }) /* fehlt im frischen Klon */
const server = await preview({ root, preview: { port: 4173, strictPort: true } })
const browser = await chromium.launch({ args: ['--remote-debugging-port=9333'] })

for (const preset of ['mobile', 'desktop']) {
  const result = await lighthouse('http://localhost:4173', {
    port: 9333,
    output: 'json',
    logLevel: 'error',
    ...(preset === 'desktop'
      ? { formFactor: 'desktop', screenEmulation: { disabled: true }, throttlingMethod: 'simulate', throttling: { cpuSlowdownMultiplier: 1, rttMs: 40, throughputKbps: 10240 } }
      : {}),
  })
  const scores = Object.fromEntries(
    Object.entries(result.lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)]),
  )
  console.log(preset, JSON.stringify(scores), 'LCP', Math.round(result.lhr.audits['largest-contentful-paint'].numericValue), 'ms')
  fs.writeFileSync(`${root}/shots/lighthouse-${preset}.json`, result.report)
  for (const [cat, v] of Object.entries(result.lhr.categories)) {
    const bad = v.auditRefs
      .filter((r) => r.weight > 0)
      .map((r) => result.lhr.audits[r.id])
      .filter((a) => a && a.score !== null && a.score < 0.9)
      .slice(0, 6)
      .map((a) => `${a.id}=${a.score}`)
    if (bad.length) console.log(' ', preset, cat, '→', bad.join(', '))
  }
}

await browser.close()
await server.close()
