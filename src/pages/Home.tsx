import type { CSSProperties } from 'react'
import Hero from '../components/Hero'
import { CtaBand, Illustration } from '../components/Parts'
import { contactHref } from '../content/contact'

// サービスの説明は /services/ に集約し、トップでは会社の考え方と各ページへの入口だけを扱う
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
        <div className="container">
          <div className="home-intro">
            <p className="section-label">THE BIGLEの関わり方</p>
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
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="entry">
            <div className="entry__body">
              <p className="section-label">サービス</p>
              <h2 className="section-heading">課題に合わせて選べる支援</h2>
              <p className="body-text">4つの専門サービスと、イベントの企画・運営をご用意しています。目的や成果物を見比べてお選びください。</p>
              <a className="btn btn--primary" href="/services/">サービスを見る</a>
            </div>
            <Illustration src="/images/illust/community.svg" alt="ユーザーがテーブルを囲み、知見を教え合う勉強会" className="entry__image" />
          </article>
          <article className="entry">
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
