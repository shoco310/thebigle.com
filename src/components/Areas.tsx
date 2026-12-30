import type { CSSProperties, ReactNode } from 'react'
import { areaOf, relatedServices, type Area } from '../content/areas'

/** 子孫の点・線・番号を、その事業領域の色にする */
export const areaStyle = (area: Area) => ({ '--area': area.color }) as CSSProperties

/** 事業領域の名称(小さな点+日本語+英語) */
export function AreaTag({ area }: { area: Area }) {
  return (
    <p className="area-tag" style={areaStyle(area)}>
      {area.nameJp}<span className="area-tag__en" lang="en">{area.nameEn}</span>
    </p>
  )
}

/** 長いカタカナ語の途中で改行させない */
export function ServiceName({ name }: { name: string }): ReactNode {
  return name.split(/(マーケティング|ブランディング|モデレーション|ワークショップ|カンファレンス・|イベント企画運営)/).map((t, i) =>
    i % 2 ? <span key={t} className="nowrap">{t}</span> : t)
}

export function Breadcrumbs({ current, path }: { current: string; path: string }) {
  const area = areaOf(path)
  return (
    <nav className="breadcrumbs" aria-label="パンくずリスト">
      <ol>
        <li><a href="/">ホーム</a></li>
        {area && <li><a href="/services/">サービス</a></li>}
        {area && area.nameJp !== current && <li><a href={`/services/#${area.id}`}>{area.nameJp}</a></li>}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  )
}

export function RelatedServices({ path }: { path: string }) {
  return (
    <section className="section section--paper related">
      <div className="container">
        <h2 className="section-heading">関連サービス</h2>
        <ul className="related__list">
          {relatedServices(path).map(({ area, service }) => (
            <li key={service.href} style={areaStyle(area)}>
              <a href={service.href}>
                <span className="related__area">{area.nameJp}</span>
                <strong><ServiceName name={service.name} /></strong>
                <span>{service.summary}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn--secondary" href="/services/">サービス一覧に戻る</a>
      </div>
    </section>
  )
}
