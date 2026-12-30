import { CtaBand, Faq, Illustration } from '../components/Parts'
import { contactHref } from '../content/contact'
import { ILLUST } from '../content/illustrations'
import {
  EVENT_DELIVERABLES, EVENT_ENGAGEMENTS, EVENT_FAQ, EVENT_FEATURES, EVENT_ISSUES, EVENT_METRICS, EVENT_PROCESS, EVENT_TYPES,
} from '../content/events'

const CTA = 'イベント企画について相談する'

export default function EventsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container event-hero">
          <div>
            <p className="event-hero__en" lang="en">EVENT DESIGN &amp; MANAGEMENT</p>
            <h1 className="event-hero__title"><span className="nowrap">イベント</span><span className="nowrap">企画・運営</span></h1>
            <p className="event-hero__message">
              <span className="nowrap">開催することが</span><span className="nowrap">ゴールではない。</span><br />
              <span className="nowrap">その先の変化まで、</span><span className="nowrap">デザインする。</span>
            </p>
          </div>
          <Illustration image={ILLUST.event} className="event-hero__image" eager />
          <div className="event-hero__text">
            <p>イベントは、企業の技術やプロダクトの価値を届け、人と人をつなぎ、新しい関係を生み出す機会です。</p>
            <p>THE BIGLEでは、イベントの目的や対象者の整理から、コンセプト設計、プログラム企画、集客、運営、開催後の分析までを支援します。</p>
            <p>一度きりの開催で終わらせるのではなく、事業や組織の成長につながる体験と仕組みをつくります。</p>
            <a className="btn btn--primary" href={contactHref('events')}>{CTA}</a>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container split">
          <h2 className="section-heading">このような課題は<br />ありませんか？</h2>
          <ul className="issue-list">
            {EVENT_ISSUES.map((issue) => <li key={issue}>{issue}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-heading">対象となるイベント</h2>
          <dl className="event-types">
            {EVENT_TYPES.map((t) => (
              <div key={t.name}>
                <dt>{t.name}</dt>
                <dd>{t.purpose}</dd>
              </div>
            ))}
          </dl>
          <p className="event-types__note">オフライン、オンライン、ハイブリッドなど、開催目的に応じた形式をご相談いただけます。</p>
        </div>
      </section>

      <section className="section event-features">
        <div className="container">
          <h2 className="section-heading">THE BIGLEの<span className="nowrap">イベント支援の特徴</span></h2>
          <div className="event-features__list">
            {EVENT_FEATURES.map((f) => (
              <div key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <h2 className="section-heading">支援プロセス</h2>
          <ol className="event-process">
            {EVENT_PROCESS.map((step, i) => (
              <li key={step.title}>
                <p className="event-process__when">{step.when}</p>
                <span className="event-process__num" aria-hidden="true">0{i + 1}</span>
                <h3>{step.title}</h3>
                <ul>
                  {step.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <p className="note">各業務の実行範囲は、開催規模やクライアントの体制に応じて個別に調整します。</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <h2 className="section-heading">成果物の例</h2>
          <dl className="support-table event-deliverables">
            {EVENT_DELIVERABLES.map((d) => (
              <div key={d.phase}>
                <dt>{d.phase}</dt>
                <dd>{d.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container split">
          <div>
            <h2 className="section-heading">成果の評価</h2>
            <p className="body-text">開催目的に応じて、適切な評価指標を設定します。</p>
          </div>
          <ul className="chips event-metrics">
            {EVENT_METRICS.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-heading">支援形態</h2>
          <div className="event-engagements">
            {EVENT_ENGAGEMENTS.map((e) => (
              <div key={e.name}>
                <h3>{e.name}</h3>
                <p>{e.text}</p>
              </div>
            ))}
          </div>
          <a className="more" href="/approach/">支援の進め方を見る</a>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container split">
          <h2 className="section-heading">よくあるご質問</h2>
          <Faq items={EVENT_FAQ} />
        </div>
      </section>

      <CtaBand
        heading="次のイベントを、事業の成長につながる機会に。"
        text="企画がまだ具体化していない段階でも、お気軽にご相談ください。"
        href={contactHref('events')}
        label={CTA}
      />
    </>
  )
}
