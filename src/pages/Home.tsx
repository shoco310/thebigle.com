import Hero from '../components/Hero'
import CrossFunctions from '../components/CrossFunctions'
import { CtaBand, Illustration, ProcessSteps } from '../components/Parts'
import { CORE_SERVICES } from '../content/services'
import { contactHref } from '../content/contact'

const REASONS = [
  {
    title: '目的と対象者を整理し、戦略を設計する',
    text: '誰に、何を、なぜ届けるのかを最初に決めます。今ある施策も見直し、優先順位をつけます。',
    example: '戦略書、施策ロードマップ、年間計画',
  },
  {
    title: '技術・事業・人事をつなぎ、実行を進める',
    text: '部門ごとの事情や言葉の違いを整理しながら、企画、制作、当日の運営まで関係者と一緒に進めます。',
    example: '企画書、編集カレンダー、進行表',
  },
  {
    title: '効果を確かめ、社内で続けられる形にする',
    text: '目的に合った指標を決めて振り返ります。手順や判断の理由も残し、社内の担当者へ引き継ぎます。',
    example: 'KPI定義書、分析レポート、運用ガイド',
  },
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section section--paper" id="goals">
        <div className="container">
          <h2 className="section-heading">どんな課題を解決したいですか？</h2>
          <p className="section-intro">目的に近いものをお選びください。複数のサービスを組み合わせることもできます。</p>
          <div className="goals">
            {CORE_SERVICES.map((s) => (
              <article key={s.slug} className="goal">
                <Illustration {...s.image} className="goal__image" />
                <h3 className="goal__title">{s.goal}</h3>
                <p className="goal__name">{s.nameJp}</p>
                <p className="goal__note">{s.goalNote}</p>
                <a className="more" href={`/services/${s.slug}/`}>
                  詳しく見る<span className="sr-only">（{s.nameJp}）</span>
                </a>
              </article>
            ))}
          </div>
          <div className="undecided">
            <p><strong>まだ課題が整理できていない場合も、ご相談いただけます。</strong><br />現状を伺い、どこから始めるかを一緒に整理します。</p>
            <a className="more" href={contactHref()}>課題の整理から相談する</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-heading">施策の実行まで任せられる</h2>
          <p className="section-intro">計画をつくるだけでなく、必要な実行手段を組み合わせて進めます。</p>
          <CrossFunctions />
        </div>
      </section>

      <section className="section section--paper">
        <div className="container split">
          <div>
            <p className="section-label">THE BIGLEの関わり方</p>
            <h2 className="section-heading">戦略だけで終わらない</h2>
            <p className="body-text">
              考える人と動く人が分かれると、施策は途中で止まりがちです。計画づくりから現場での実行、社内への引き継ぎまで、続けて担当します。
            </p>
          </div>
          <ol className="reasons">
            {REASONS.map((r, i) => (
              <li key={r.title}>
                <span className="reasons__num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  <p className="reasons__example">納品例：{r.example}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <h2 className="section-heading">支援の進め方</h2>
          <ProcessSteps />
          <div className="link-row">
            <a className="btn btn--secondary" href="/approach/">支援形態と進め方を詳しく見る</a>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container split split--even">
          <Illustration
            src="/images/illust/speaking.svg"
            alt="話者の問いかけに、参加者が手を挙げて応えている研修の様子"
          />
          <div>
            <h2 className="section-heading">講演・研修・モデレーション</h2>
            <p className="body-text">
              企業内研修、カンファレンス、パネルディスカッションなど、目的と聴衆に合わせてお引き受けします。技術広報、採用広報、コミュニティ運営、AI活用などがテーマです。
            </p>
            <a className="btn btn--secondary" href="/speaking/">講演・研修について見る</a>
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
