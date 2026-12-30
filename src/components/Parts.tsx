import type { ReactNode } from 'react'
import { ENGAGEMENTS, PROCESS } from '../content/approach'

export function Illustration({ src, alt, className, width = 800, height = 600, eager = false }: {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  /** 最初の画面に入る画像は遅延読み込みしない */
  eager?: boolean
}) {
  return <img src={src} alt={alt} className={className} width={width} height={height} loading={eager ? undefined : 'lazy'} />
}

/** 下層ページ共通のヒーロー */
export function PageHero({ label, title, lead, image, children }: {
  label: string
  title: ReactNode
  lead?: ReactNode
  image?: { src: string; alt: string }
  children?: ReactNode
}) {
  return (
    <section className="page-hero">
      <div className={`container${image ? ' page-hero__inner--image' : ''}`}>
        <div>
          <p className="hero__eyebrow">{label}</p>
          <h1 className="page-hero__title">{title}</h1>
          {lead && <p className="page-hero__lead">{lead}</p>}
          {children}
        </div>
        {image && <Illustration {...image} className="page-hero__image" eager />}
      </div>
    </section>
  )
}

/** 支援の進め方(5段階) */
export function ProcessSteps() {
  return (
    <ol className="process">
      {PROCESS.map((step, i) => (
        <li key={step.nameJp} className="process__step">
          <img className="process__icon" src={`/images/illust/step-${i + 1}.svg`} alt="" width={160} height={160} loading="lazy" />
          <h3 className="process__jp"><span className="process__num">{i + 1}</span>{step.nameJp}</h3>
          <p className="process__detail">{step.detail}</p>
        </li>
      ))}
    </ol>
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
      <div className="container">
        <div className="cta-band__inner">
          <div>
            <h2 className="cta-band__heading">{heading}</h2>
            <p className="cta-band__text">{text}</p>
          </div>
          <a className="btn btn--accent" href={href}>{label}</a>
        </div>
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
            {e.nameJp}
          </a>
        </li>
      ))}
    </ul>
  )
}
