import { contactHref } from '../content/contact'
import { Illustration } from './Parts'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div>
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
            <a className="btn btn--secondary" href="#goals">目的からサービスを探す</a>
          </div>
        </div>
        <Illustration
          src="/images/illust/hero.svg"
          alt="技術者、事業担当、広報担当がテーブルを囲み、製品と記事のつながりを話し合っている"
          className="hero__image"
          width={960}
          height={760}
          eager
        />
      </div>
    </section>
  )
}
