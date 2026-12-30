import CrossFunctions from '../components/CrossFunctions'
import EventPromo from '../components/EventPromo'
import { CtaBand, Illustration, PageHero } from '../components/Parts'
import { CORE_SERVICES } from '../content/services'
import { contactHref } from '../content/contact'

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="サービス"
        title="目的に合わせて選べる、4つの専門サービス"
        lead="誰に、何を届けたいのかによって、必要な支援は変わります。目的と成果物を見比べてお選びください。複数の領域にまたがるご相談も承ります。"
      />

      <section className="section section--paper">
        <div className="container">
          <h2 className="section-heading">どんな課題を解決したいですか？</h2>
          <p className="section-intro section-intro--rows">目的に近いものをお選びください。複数のサービスを組み合わせることもできます。</p>
          {CORE_SERVICES.map((s, i) => (
            <article key={s.slug} className="service-row">
              <Illustration image={s.image} className="service-row__image" eager={i === 0} />
              <div>
                <p className="service-row__name">{s.nameJp}</p>
                <h3 className="service-row__title">{s.goal}</h3>
                <p className="service-row__summary">{s.summary}</p>
                <dl className="service-row__facts">
                  <div>
                    <dt>支援すること</dt>
                    <dd>{s.support.map((item) => item.title).join('、')}</dd>
                  </div>
                  <div>
                    <dt>成果物の例</dt>
                    <dd>{s.deliverables.join('、')}</dd>
                  </div>
                </dl>
                <a className="btn btn--secondary" href={`/services/${s.slug}/`}>{s.nameJp}を詳しく見る</a>
              </div>
            </article>
          ))}
          <div className="undecided">
            <p><strong>まだ課題が整理できていない場合も、ご相談いただけます。</strong><br />現状を伺い、どこから始めるかを一緒に整理します。</p>
            <a className="more" href={contactHref()}>課題の整理から相談する</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-heading">施策の実行まで任せられる</h2>
          <p className="section-intro">
            イベントやコンテンツは、目的を実現するための手段です。各サービスと組み合わせるほか、単独でのご依頼もご相談いただけます。
          </p>
          <CrossFunctions />
        </div>
      </section>

      <section className="section section--paper">
        <div className="container"><EventPromo /></div>
      </section>

      <CtaBand
        heading="どのサービスが合うか、迷っている段階でも。"
        text="現状を伺い、必要な支援内容や進め方を一緒に検討します。"
        href={contactHref()}
        label="支援について相談する"
      />
    </>
  )
}
