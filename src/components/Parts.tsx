import type { ReactNode } from 'react'
import { MESSAGE_EN } from '../content/brand'
import type { IllustrationData } from '../content/illustrations'
import { ENGAGEMENTS, type EngagementId } from '../content/approach'

export function Illustration({ image, className, sizes = '(max-width: 767px) 90vw, 580px', eager = false, decorative = false }: {
  image: IllustrationData
  className?: string
  sizes?: string
  /** 最初の画面に入る画像は遅延読み込みしない */
  eager?: boolean
  /** 隣の文章と同じ内容のときは、読み上げの重複を避ける */
  decorative?: boolean
}) {
  const { alt, ...attrs } = image
  return <img {...attrs} sizes={sizes} alt={decorative ? '' : alt} className={className} {...(eager ? { fetchpriority: 'high' } : { loading: 'lazy' as const })} />
}

/** 英語のブランドメッセージ。ピリオドだけイラストと同じ色にする */
export function MessageEn({ className }: { className: string }) {
  return <p className={className} lang="en">{MESSAGE_EN.slice(0, -1)}<span className="accent-dot">.</span></p>
}

/** 下層ページ共通のヒーロー */
export function PageHero({ breadcrumbs, label, title, lead, image, children }: {
  breadcrumbs?: ReactNode
  label?: ReactNode
  title: ReactNode
  lead?: ReactNode
  image?: IllustrationData
  children?: ReactNode
}) {
  return (
    <section className="page-hero">
      {breadcrumbs && <div className="container">{breadcrumbs}</div>}
      <div className={`container${image ? ' page-hero__inner--image' : ''}`}>
        <div>
          {typeof label === 'string' ? <p className="hero__eyebrow">{label}</p> : label}
          <h1 className="page-hero__title">{title}</h1>
          {lead && <p className="page-hero__lead">{lead}</p>}
          {children}
        </div>
        {image && <Illustration image={image} className={`page-hero__image${image.width === image.height ? ' page-hero__image--square' : ''}`} eager />}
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

/** 5つの支援形態を、同じ名称と順序で並べる */
export function EngagementTable({ texts }: { texts: Record<EngagementId, string> }) {
  return (
    <section className="section">
      <div className="container split">
        <div>
          <h2 className="section-heading">5つの支援形態</h2>
          <p className="body-text">課題の段階や社内の体制に合わせて、関わり方を選べます。</p>
          <a className="btn btn--secondary" href="/approach/">支援の進め方を見る</a>
        </div>
        <dl className="engagement-table">
          {ENGAGEMENTS.map((e) => (
            <div key={e.id}>
              <dt><a href={`/approach/#${e.id}`}>{e.nameJp}</a></dt>
              <dd>{texts[e.id]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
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
