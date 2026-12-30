import About from '../components/About'
import Values from '../components/Values'
import { CtaBand, MessageEn, PageHero } from '../components/Parts'
import { contactHref } from '../content/contact'
import { BUSINESS_COPY, MESSAGE_JP, VISION_LEAD } from '../content/brand'
import { ILLUST } from '../content/illustrations'

export default function AboutPage() {
  return (
    <>
      <PageHero label="企業理念" title={MESSAGE_JP} image={ILLUST.vision}>
        <MessageEn className="page-hero__en" />
        <p className="page-hero__lead">{VISION_LEAD}</p>
        <p className="page-hero__text">
          企業や個人の挑戦を支援するとともに、自らも社会課題の解決に挑戦し、日本から世界へ、持続可能な事業を生み出す企業を目指します。
        </p>
      </PageHero>

      <section className="section section--paper">
        <div className="container split">
          <div>
            <p className="section-label">現在の事業</p>
            <h2 className="section-heading">{BUSINESS_COPY}</h2>
          </div>
          <div>
            <p className="value-text">
              THE BIGLE株式会社は、技術・採用広報、開発者・コミュニティ支援、イベントプロデュース、講演・人材育成を通じて、企業と人のより良い関係づくりを支援します。戦略・企画・実行・改善を一つの流れとして捉え、目的に合った活動を継続できる形に整えます。
            </p>
            <div className="link-row"><a className="btn btn--secondary" href="/services/">サービスを見る</a></div>
          </div>
        </div>
      </section>

      <Values />

      <About />
      <CtaBand
        heading="課題がまだ整理できていなくても、ご相談ください。"
        text="現状を伺い、必要な支援内容や進め方を一緒に検討します。"
        href={contactHref()}
        label="支援について相談する"
      />
    </>
  )
}
