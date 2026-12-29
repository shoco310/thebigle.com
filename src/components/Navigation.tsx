import { useEffect, useRef, useState } from 'react'
import { ALL_SERVICES } from '../content/services'
import { contactHref } from '../content/contact'

const NAV_LINKS = [
  { href: '/approach/', label: 'Approach' },
  { href: '/speaking/', label: 'Speaking' },
  { href: '/about/', label: 'About' },
]

export default function Navigation({ path }: { path: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const servicesButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    // メニューの背後にある本文へフォーカスが移らないようにする
    const behind = document.querySelectorAll('main, .footer')
    behind.forEach((el) => el.setAttribute('inert', ''))
    const desktop = window.matchMedia('(min-width: 769px)')
    const onChange = () => { if (desktop.matches) setMenuOpen(false) }
    desktop.addEventListener('change', onChange)
    return () => {
      document.body.style.overflow = ''
      behind.forEach((el) => el.removeAttribute('inert'))
      desktop.removeEventListener('change', onChange)
    }
  }, [menuOpen])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (menuOpen) {
        setMenuOpen(false)
        hamburgerRef.current?.focus()
      }
      if (servicesOpen) {
        setServicesOpen(false)
        servicesButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, servicesOpen])

  const current = (href: string) => (path === href ? 'page' as const : undefined)
  const inServices = path.startsWith('/services/')

  return (
    <header>
      <nav className={`nav${scrolled || menuOpen ? ' scrolled' : ''}`} aria-label="メインナビゲーション">
        <a href="/" className="nav__logo">
          <span className="nav__logo-mark" aria-hidden="true">TB</span>
          THE BIGLE
        </a>

        <ul className="nav__links">
          <li
            className="nav__item"
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setServicesOpen(true) }}
            onPointerLeave={(e) => { if (e.pointerType === 'mouse') setServicesOpen(false) }}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false) }}
          >
            <a
              href="/services/"
              className={`nav__link${inServices ? ' is-current' : ''}`}
              aria-current={current('/services/')}
            >
              Services
            </a>
            <button
              ref={servicesButtonRef}
              type="button"
              className="nav__toggle"
              aria-label="サービスのメニュー"
              aria-expanded={servicesOpen}
              aria-controls="nav-services"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <ul id="nav-services" className={`nav__dropdown${servicesOpen ? ' is-open' : ''}`}>
              {ALL_SERVICES.map((s) => {
                const href = `/services/${s.slug}/`
                return (
                  <li key={s.slug}>
                    <a href={href} className="nav__dropdown-link" aria-current={current(href)}>
                      {s.nameJp}
                      <span lang="en">{s.nameEn}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </li>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav__link${path === link.href ? ' is-current' : ''}`}
                aria-current={current(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={contactHref()} className="nav__cta" aria-current={current('/contact/')}>お問い合わせ</a>
          </li>
        </ul>

        <button
          ref={hamburgerRef}
          type="button"
          className={`nav__hamburger${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={menuOpen}
          aria-controls="nav-mobile"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <nav id="nav-mobile" className={`nav__mobile${menuOpen ? ' is-open' : ''}`} aria-label="モバイルメニュー">
        <a href="/services/" className="nav__mobile-link" aria-current={current('/services/')}>Services</a>
        <ul className="nav__mobile-sub">
          {ALL_SERVICES.map((s) => (
            <li key={s.slug}>
              <a href={`/services/${s.slug}/`} aria-current={current(`/services/${s.slug}/`)}>{s.nameJp}</a>
            </li>
          ))}
        </ul>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="nav__mobile-link" aria-current={current(link.href)}>
            {link.label}
          </a>
        ))}
        <a href={contactHref()} className="nav__mobile-cta">お問い合わせ</a>
      </nav>
    </header>
  )
}
