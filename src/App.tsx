import type { ReactNode } from 'react'
import Navigation from './components/Navigation'
import Footer from './components/Footer'

export default function App({ path, children }: { path: string; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">本文へ移動</a>
      <Navigation path={path} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  )
}
