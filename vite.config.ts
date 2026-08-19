import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

/* Vorschauserver löst „saubere" URLs auf: /impressum → /impressum/index.html.
   Ohne das greift Vites SPA-Fallback und liefert die Startseite aus — genau das
   Verhalten, das beim Hydratisieren zum Mismatch führt.
   Produktionshosts müssen dasselbe tun (nginx: `try_files $uri $uri/ =404`;
   Netlify/Vercel/Cloudflare Pages können das ab Werk). */
function cleanUrls(): Plugin {
  return {
    name: 'fixify-clean-urls',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const [pathname, query = ''] = (req.url ?? '/').split('?')
        if (pathname !== '/' && !path.extname(pathname) && !pathname.endsWith('/')) {
          req.url = `${pathname}/${query ? '?' + query : ''}`
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cleanUrls()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
})
