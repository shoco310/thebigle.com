import { contactHref } from '../content/contact'
import { BUSINESS_COPY } from '../content/brand'
import { ILLUST } from '../content/illustrations'
import { Illustration, MessageEn } from './Parts'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__copy">
          {/* 文言は content/brand.ts の MESSAGE_JP と同じ。改行位置を整えるため分けて書く */}
          <h1 className="hero__title"><span className="nowrap">可能性を、</span><span className="nowrap">社会の力に。</span></h1>
          <MessageEn className="hero__en" />
          <p className="hero__business">{BUSINESS_COPY}</p>
          <p className="hero__lead">
            THE BIGLEは、テクノロジー企業の技術広報、採用広報、開発者向けマーケティング、コミュニティづくりを支援します。企業が持つ技術や人材の魅力を必要とする人へ届け、戦略の設計から実行・改善まで伴走します。
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="/services/">サービスを見る</a>
            <a className="btn btn--secondary" href={contactHref()}>支援について相談する</a>
          </div>
        </div>
      </div>
      <Illustration image={ILLUST.hero} className="hero__image" sizes="(max-width: 1440px) 100vw, 1400px" eager />
    </section>
  )
}
