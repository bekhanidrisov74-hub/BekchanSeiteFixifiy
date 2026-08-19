/** Skip-Link (CONTENT_SOURCE A.1) — erstes fokussierbares Element jeder Seite. */
export function SkipLink() {
  return (
    <a
      href="#hauptinhalt"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:block focus:rounded-nav focus:bg-ink focus:px-6 focus:py-3 focus:font-bold focus:text-snow"
    >
      Zum Hauptinhalt springen
    </a>
  )
}
