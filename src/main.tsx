import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@/index.css'
import App from '@/App'

const root = document.getElementById('root')!
const tree = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
)

/* Prerendertes HTML vorhanden → hydratisieren, sonst normal mounten (dev). */
if (root.firstElementChild) hydrateRoot(root, tree)
else createRoot(root).render(tree)
