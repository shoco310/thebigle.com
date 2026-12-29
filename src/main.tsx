import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LEGACY_HASHES, matchRoute } from './routes.tsx'

const { pathname, hash } = window.location
const legacyTarget = pathname === '/' ? LEGACY_HASHES[hash] : undefined

if (legacyTarget) {
  window.location.replace(legacyTarget)
} else {
  const route = matchRoute(pathname)
  const root = document.getElementById('root')!
  const app = (
    <StrictMode>
      <App path={route.path}>{route.element}</App>
    </StrictMode>
  )

  if (root.firstElementChild) {
    hydrateRoot(root, app)
  } else {
    // 開発サーバーは事前生成したHTMLを持たないため、ここで描画する
    document.title = route.title
    createRoot(root).render(app)
  }
}
