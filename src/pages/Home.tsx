import Hero from '../components/Hero'
import ServiceCards from '../components/ServiceCards'
import { CtaBand, EngagementLinks, Reveal } from '../components/Parts'
import { CROSS_FUNCTIONS } from '../content/services'
import { contactHref } from '../content/contact'

const ISSUES = [
  '技術的な強みがあるのに、外部に十分に伝わっていない。',
  '専門職の採用で、候補者に仕事や組織の魅力を理解してもらえない。',
  '開発者向け製品の認知はあるが、学習や利用につながる接点が不足している。',
  'ユーザーコミュニティを立ち上げたい、または継続的な参加につなげたい。',
  '広報・イベントを続けているが、成果を判断する基準が明確でない。',
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="section-label" lang="en">Challenges</p>
            <h2 className="section-heading">こんな課題に<br />向き合います</h2>
          </Reveal>
          <Reveal>
            <ul className="issue-list">
              {ISSUES.map((issue) => <li key={issue}>{issue}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <Reveal>
            <p className="section-label" lang="en">Services</p>
            <h2 className="section-heading">
              事業や組織の課題に合わせた<br />
              <em>4つの専門サービス</em>
            </h2>
          </Reveal>
          <ServiceCards />
          <Reveal className="cross">
            <h3 className="cross__heading">4つのサービスを横断する支援</h3>
            <ul className="chips">
              {CROSS_FUNCTIONS.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <a className="btn btn--ghost" href="/services/events/">イベント企画・運営について見る</a>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="section-label" lang="en">Approach</p>
            <h2 className="section-heading section-heading--sm">
              活動を増やすことよりも、<br />
              <em>目的に合った変化</em>を<span className="nowrap">つくること。</span>
            </h2>
            <p className="body-text">
              私たちは、誰に、何を、なぜ届けるのかを明確にしたうえで、施策を組み立てます。実行結果を振り返り、効果のある取り組みに投資を集中し、組織に知見を残していきます。
            </p>
            <a className="btn btn--secondary" href="/approach/">支援形態・進め方を見る</a>
          </Reveal>
          <Reveal>
            <EngagementLinks />
          </Reveal>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container split">
          <Reveal>
            <p className="section-label" lang="en">Speaking &amp; Training</p>
            <h2 className="section-heading section-heading--sm">技術と人の関係づくりを、<br />学びと対話の場へ。</h2>
          </Reveal>
          <Reveal className="split__end">
            <p className="body-text">
              企業内研修、カンファレンス、パネルディスカッションなど、目的と聴衆に合わせた講演やモデレーションをご相談いただけます。
            </p>
            <a className="btn btn--secondary" href="/speaking/">講演・研修について見る</a>
          </Reveal>
        </div>
      </section>

      <CtaBand
        heading="課題がまだ整理できていなくても、ご相談ください。"
        text="現状を伺い、必要な支援内容や進め方を一緒に検討します。"
        href={contactHref()}
        label="お問い合わせ"
      />
    </>
  )
}
