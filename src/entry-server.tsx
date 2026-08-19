import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from '@/App'

/* Prerender-Eintrag: erzeugt beim Build das fertige HTML je Route.
   Derselbe Baum wie in main.tsx — sonst Hydration-Mismatch. */
export function render(path: string) {
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  )
}
