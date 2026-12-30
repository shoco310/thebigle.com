import type { CSSProperties } from 'react'
import Hero from '../components/Hero'
import { CtaBand, EngagementLinks, Illustration } from '../components/Parts'
import { VISION_IMAGE, VISION_LEAD } from '../content/brand'
import { CORE_SERVICES, CROSS_FUNCTIONS } from '../content/services'
import { contactHref } from '../content/contact'

// サービスの比較や成果物は /services/ に集約し、トップでは名称と一言だけを載せる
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
    image: '/images/illust/value-1.svg',
    alt: '道筋を描いたボードに、付箋を置く手',
    accent: 'var(--c-sky)',
  },
  {
    title: '技術・事業・人事をつなぎ、実行を進める',
    text: '部門ごとの事情や言葉の違いを整理しながら、企画、制作、当日の運営まで関係者と一緒に進めます。',
    image: '/images/illust/value-2.svg',
    alt: '二人の手が、技術と人を表すパズルのピースを合わせている',
    accent: 'var(--c-coral)',
  },
  {
    title: '効果を確かめ、社内で続けられる形にする',
    text: '目的に合った指標を決めて振り返ります。手順や判断の理由も残し、社内の担当者へ引き継ぎます。',
    image: '/images/illust/value-3.svg',
    alt: '運用ガイドを手渡す二人の手',
    accent: 'var(--c-violet)',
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
          <Illustration {...VISION_IMAGE} className="rounded" />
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
          <h2 className="section-heading">4つの専門サービス</h2>
          <ul className="service-links">
            {CORE_SERVICES.map((s) => (
              <li key={s.slug}>
                <a href={`/services/${s.slug}/`}>
                  <span className="service-links__body">
                    <strong>
                      {/* 長いカタカナ語の途中で改行させない */}
                      {s.nameJp.split(/(マーケティング|ブランディング)/).map((t) => /ング$/.test(t) ? <span key={t} className="nowrap">{t}</span> : t)}
                    </strong>
                    <span>{s.summary}</span>
                  </span>
                  <img src={s.image.src} alt="" width={800} height={600} loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
          <h3 className="cross-title">4つのサービスを横断する支援</h3>
          <ul className="chips">
            {CROSS_FUNCTIONS.map((f) => <li key={f.name}>{f.name}</li>)}
          </ul>
          <div className="link-row">
            <a className="btn btn--primary" href="/services/">目的からサービスを選ぶ</a>
            <a className="btn btn--secondary" href="/services/events/">イベント企画・運営を見る</a>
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
            <article key={v.title} className="value" style={{ '--accent': v.accent } as CSSProperties}>
              <div>
                <p className="value__num" aria-hidden="true">0{i + 1}</p>
                <h3 className="value__title">{v.title}</h3>
                <p className="value__text">{v.text}</p>
              </div>
              <Illustration src={v.image} alt={v.alt} className="value__image" width={480} height={480} />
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

      <section className="section section--paper">
        <div className="container">
          <article className="entry entry--soft">
            <div className="entry__body">
              <p className="section-label">講演・研修</p>
              <h2 className="section-heading">講演・研修・モデレーション</h2>
              <p className="body-text">
                企業内研修、カンファレンス、パネルディスカッションなど、目的と聴衆に合わせてお引き受けします。
              </p>
              <a className="btn btn--primary" href="/speaking/">講演・研修について見る</a>
            </div>
            <Illustration src="/images/illust/speaking.svg" alt="話者の問いかけに、参加者が手を挙げて応えている研修の様子" className="entry__image" />
          </article>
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
