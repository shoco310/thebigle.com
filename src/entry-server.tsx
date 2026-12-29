import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { NOT_FOUND, ROUTES, type Route } from './routes'

export { NOT_FOUND, ROUTES, SITE_URL } from './routes'

export function render(route: Route) {
  return renderToString(
    <StrictMode>
      <App path={route.path}>{route.element}</App>
    </StrictMode>,
  )
}

export const PAGES = [...ROUTES, NOT_FOUND]
