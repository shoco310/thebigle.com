import { contactHref } from '../content/contact'
import { Illustration } from './Parts'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__copy">
          <p className="hero__eyebrow">テクノロジー企業のマーケティング・広報支援</p>
          <h1 className="hero__title">
            技術と人をつなぎ、<br />
            <span className="nowrap">事業と組織の</span><span className="nowrap">成長を支える。</span>
          </h1>
          <p className="hero__lead">
            技術広報、開発者マーケティング、採用広報、コミュニティ運営。テクノロジー企業の課題に合わせて、戦略づくりから実行・改善まで支援します。
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={contactHref()}>支援について相談する</a>
            <a className="btn btn--secondary" href="/services/">サービスを見る</a>
          </div>
        </div>
      </div>
      <Illustration
        src="/images/illust/hero.svg"
        alt="メガホンで発信する人、製品を試す人、登壇する人、教え合う人など、さまざまな役割の8人"
        className="hero__image"
        width={1400}
        height={640}
        eager
      />
    </section>
  )
}
