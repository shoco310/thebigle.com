import ServiceCards from '../components/ServiceCards'
import { CtaBand, PageHero, Reveal } from '../components/Parts'
import { CROSS_FUNCTIONS } from '../content/services'
import { contactHref } from '../content/contact'

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title={<>事業や組織の課題に合わせた<br />4つの専門サービス</>}
        lead="Developer Relationsを軸に、誰に、何を届けたいのかに合わせて支援領域を選べます。複数の領域にまたがるご相談も承ります。"
      />

      <section className="section section--paper section--tight">
        <div className="container">
          <h2 className="section-heading section-heading--sm">目的から選ぶ</h2>
          <ServiceCards detailed />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <h2 className="section-heading section-heading--sm">4つのサービスを横断する支援</h2>
          </Reveal>
          <Reveal>
            <p className="body-text">
              イベントやコンテンツは、目的を実現するための手段です。各サービスと組み合わせるほか、単独でのご依頼もご相談いただけます。
            </p>
            <ul className="chips">
              {CROSS_FUNCTIONS.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <div className="link-row">
              <a className="btn btn--secondary" href="/services/events/">イベント企画・運営を見る</a>
              <a className="btn btn--secondary" href="/speaking/">講演・研修を見る</a>
            </div>
          </Reveal>
        </div>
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
