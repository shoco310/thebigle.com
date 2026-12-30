import { areaStyle, ServiceName } from '../components/Areas'
import Hero from '../components/Hero'
import { CtaBand, EngagementLinks, Illustration } from '../components/Parts'
import { VISION_LEAD } from '../content/brand'
import { ILLUST } from '../content/illustrations'
import { AREAS, CAPABILITIES } from '../content/areas'
import { contactHref } from '../content/contact'

// サービスの比較や成果物は /services/ に集約し、トップでは事業領域とサービス名だけを載せる
const ISSUES = [
  '技術的な強みがあるのに、外部に十分に伝わっていない。',
  '専門職の採用で、候補者に仕事や組織の魅力を理解してもらえない。',
  '開発者向け製品の認知はあるが、学習や利用につながる接点が不足している。',
  'ユーザーコミュニティを立ち上げたい、または継続的な参加につなげたい。',
  '広報・イベントを続けているが、成果を判断する基準が明確でない。',
]

const VALUES = [
  {
    title: '目的と対象者を整理し、戦略を設計する',
    text: '誰に、何を、なぜ届けるのかを最初に決めます。今ある施策も見直し、優先順位をつけます。',
    image: ILLUST.strategy,
  },
  {
    title: '技術・事業・人事をつなぎ、実行を進める',
    text: '部門ごとの事情や言葉の違いを整理しながら、企画、制作、当日の運営まで関係者と一緒に進めます。',
    image: ILLUST.execution,
  },
  {
    title: '効果を確かめ、社内で続けられる形にする',
    text: '目的に合った指標を決めて振り返ります。手順や判断の理由も残し、社内の担当者へ引き継ぎます。',
    image: ILLUST.measurement,
  },
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section section--paper section--arc">
        <div className="container split split--even">
          <div>
            <p className="section-label">THE BIGLEについて</p>
            <h2 className="section-heading">私たちが目指す未来</h2>
            <p className="vision-text">{VISION_LEAD}</p>
            <p className="body-text">
              私たちは、企業や個人の挑戦を支援するとともに、自らも社会課題の解決に挑戦し、日本から世界へ、持続可能な事業を生み出すことを目指しています。
            </p>
            <a className="btn btn--secondary" href="/about/">THE BIGLEについて</a>
          </div>
          <Illustration image={ILLUST.vision} className="vision-image" />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <h2 className="section-heading">こんな課題に<br />向き合います</h2>
          <ul className="issue-list">
            {ISSUES.map((issue) => <li key={issue}>{issue}</li>)}
          </ul>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <p className="section-label">サービス</p>
          <h2 className="section-heading">人と技術の可能性を、広げる。</h2>
          <p className="section-intro">
            技術広報、採用広報、開発者・コミュニティ支援、イベントプロデュース、講演・人材育成。企業の課題に合わせた支援を通じて、技術と人をつなぎ、事業と組織の成長を支えます。
          </p>
          <div className="home-areas">
            {AREAS.map((area) => (
              <article key={area.id} style={areaStyle(area)}>
                <Illustration image={area.image} />
                <h3 className="home-areas__title">{area.nameJp}</h3>
                <p className="home-areas__en" lang="en">{area.nameEn}</p>
                <p className="home-areas__lead">{area.lead}</p>
                <ul>
                  {area.services.map((s) => <li key={s.href}><a className="more" href={s.href}><span><ServiceName name={s.name} /></span></a></li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="home-common">
            <h3>すべての事業領域に共通する支援</h3>
            <ul className="chips">
              {CAPABILITIES.map((c) => <li key={c.name}>{c.name}</li>)}
            </ul>
            <a className="btn btn--primary" href="/services/">サービス一覧を見る</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="home-intro">
            <p className="section-label">支援の進め方</p>
            <h2 className="section-heading">戦略だけで終わらない</h2>
            <p className="section-intro">
              考える人と動く人が分かれると、施策は途中で止まりがちです。計画づくりから現場での実行、社内への引き継ぎまで、続けて担当します。
            </p>
          </div>
          {VALUES.map((v, i) => (
            <article key={v.title} className="value">
              <div>
                <p className="value__num" aria-hidden="true">0{i + 1}</p>
                <h3 className="value__title">{v.title}</h3>
                <p className="value__text">{v.text}</p>
              </div>
              <Illustration image={v.image} className="value__image" />
            </article>
          ))}
          <div className="split engagement-block">
            <div>
              <h3 className="section-heading">5つの支援形態</h3>
              <p className="body-text">課題の段階や社内の体制に合わせて、関わり方を選べます。</p>
              <a className="btn btn--secondary" href="/approach/">支援の進め方を見る</a>
            </div>
            <EngagementLinks />
          </div>
        </div>
      </section>

      <CtaBand
        heading="課題がまだ整理できていなくても、ご相談ください。"
        text="現状を伺い、必要な支援内容や進め方を一緒に検討します。"
        href={contactHref()}
        label="支援について相談する"
      />
    </>
  )
}
