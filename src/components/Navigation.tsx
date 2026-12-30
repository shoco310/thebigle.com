import { useEffect, useRef, useState } from 'react'
import { AREAS, areaOf } from '../content/areas'
import { contactHref } from '../content/contact'
import { areaStyle } from './Areas'

const NAV_LINKS = [
  { href: '/approach/', label: '支援の進め方' },
  { href: '/about/', label: '会社について' },
]

const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export default function Navigation({ path }: { path: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  // スマホのアコーディオン。今いる事業領域は最初から開いておく
  const [openAreas, setOpenAreas] = useState<string[]>(() => [areaOf(path)?.id ?? ''])
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const servicesButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    // メニューの背後にある本文へフォーカスが移らないようにする
    const behind = document.querySelectorAll('main, .footer')
    behind.forEach((el) => el.setAttribute('inert', ''))
    const desktop = window.matchMedia('(min-width: 900px)')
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
  const inServices = path.startsWith('/services/') || areaOf(path) !== undefined
  const toggleArea = (id: string) =>
    setOpenAreas((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]))

  return (
    <header>
      <nav className="nav" aria-label="メインナビゲーション">
        <a href="/" className="nav__logo">
          THE BIGLE
        </a>

        <ul className="nav__links">
          <li>
            <a href="/" className={`nav__link${path === '/' ? ' is-current' : ''}`} aria-current={current('/')}>ホーム</a>
          </li>
          <li
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setServicesOpen(true) }}
            onPointerLeave={(e) => { if (e.pointerType === 'mouse') setServicesOpen(false) }}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false) }}
          >
            <div className="nav__item">
              <a
                href="/services/"
                className={`nav__link${inServices ? ' is-current' : ''}`}
                aria-current={current('/services/')}
              >
                サービス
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
                <Chevron />
              </button>
            </div>
            {/* 同じページ内へのリンクでも閉じるよう、選んだら閉じる */}
            <div id="nav-services" className={`mega${servicesOpen ? ' is-open' : ''}`} onClick={(e) => { if ((e.target as Element).closest('a')) setServicesOpen(false) }}>
              <a href="/services/" className="mega__all" aria-current={current('/services/')}>サービス一覧</a>
              <div className="mega__grid">
                {AREAS.map((area) => (
                  <div key={area.id} style={areaStyle(area)}>
                    <p id={`mega-${area.id}`} className="mega__area">
                      {area.nameJp}<span className="mega__en" lang="en">{area.nameEn}</span>
                    </p>
                    <ul aria-labelledby={`mega-${area.id}`}>
                      {area.services.map((s) => (
                        <li key={s.href}><a href={s.href} className="mega__link" aria-current={current(s.href)}>{s.name}</a></li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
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

      <nav
        id="nav-mobile"
        className={`nav__mobile${menuOpen ? ' is-open' : ''}`}
        aria-label="モバイルメニュー"
        onClick={(e) => { if ((e.target as Element).closest('a')) setMenuOpen(false) }}
      >
        <a href="/" className="nav__mobile-link" aria-current={current('/')}>ホーム</a>
        <a href="/services/" className="nav__mobile-link" aria-current={current('/services/')}>サービス一覧</a>
        {AREAS.map((area) => {
          const open = openAreas.includes(area.id)
          return (
            <div key={area.id} className="nav__area" style={areaStyle(area)}>
              <button type="button" className="nav__area-button" aria-expanded={open} aria-controls={`mobile-${area.id}`} onClick={() => toggleArea(area.id)}>
                <span>{area.nameJp}<span className="mega__en" lang="en">{area.nameEn}</span></span>
                <Chevron />
              </button>
              <ul id={`mobile-${area.id}`} hidden={!open}>
                {area.services.map((s) => (
                  <li key={s.href}><a href={s.href} aria-current={current(s.href)}>{s.name}</a></li>
                ))}
              </ul>
            </div>
          )
        })}
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="nav__mobile-link" aria-current={current(link.href)}>
            {link.label}
          </a>
        ))}
        <a href={contactHref()} className="btn btn--primary nav__mobile-cta">お問い合わせ</a>
      </nav>
    </header>
  )
}
