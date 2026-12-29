import type { ReactNode } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { ENGAGEMENTS } from '../content/approach'

export function Reveal({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = useScrollReveal<HTMLDivElement>()
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

/** 下層ページ共通のヒーロー */
export function PageHero({ label, title, lead, children }: {
  label: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="page-hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__orb hero__orb--purple" />
      </div>
      <div className="container page-hero__inner">
        <p className="hero__eyebrow" lang="en">{label}</p>
        <h1 className="page-hero__title">{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}

/** 全ページ共通の相談導線 */
export function CtaBand({ heading, text, href, label }: {
  heading: ReactNode
  text: string
  href: string
  label: string
}) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2 className="cta-band__heading">{heading}</h2>
          <p className="cta-band__text">{text}</p>
        </div>
        <a className="btn btn--cream" href={href}>{label}</a>
      </div>
    </section>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="faq">
      {items.map((item) => (
        <div key={item.q} className="faq__item">
          <dt>{item.q}</dt>
          <dd>{item.a}</dd>
        </div>
      ))}
    </dl>
  )
}

export function EngagementLinks() {
  return (
    <ul className="engagement-links">
      {ENGAGEMENTS.map((e) => (
        <li key={e.id}>
          <a href={`/approach/#${e.id}`}>
            <span className="engagement-links__jp">{e.nameJp}</span>
            <span className="engagement-links__en" lang="en">{e.nameEn}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
