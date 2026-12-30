import { areaStyle, AreaTag, Breadcrumbs, RelatedServices, ServiceName } from '../components/Areas'
import { areaOf } from '../content/areas'
import { CtaBand, Faq, PageHero } from '../components/Parts'
import type { Service } from '../content/services'
import { SERVICE_DETAILS, type ServiceDetailContent } from '../content/service-details'
import { UNDECIDED_FAQ } from '../content/approach'
import { contactHref } from '../content/contact'

function Journey({ loop, stages, note }: ServiceDetailContent['journey']) {
  return (
    <>
      <ol className={`journey${loop ? ' journey--loop' : ''}`}>
        {stages.map((stage) => (
          <li key={stage.name}>
            <strong>{stage.name}</strong>
            {stage.detail && <span>{stage.detail}</span>}
          </li>
        ))}
      </ol>
      {note && <p className="journey-note">{note}</p>}
    </>
  )
}

export default function ServiceDetail({ service: s }: { service: Service }) {
  const path = `/services/${s.slug}/`
  const area = areaOf(path)!
  const d = SERVICE_DETAILS[s.slug]
  return (
    <div style={areaStyle(area)}>
      <PageHero
        breadcrumbs={<Breadcrumbs current={s.nameJp} path={path} />}
        label={<AreaTag area={area} />}
        title={<ServiceName name={s.nameJp} />}
        image={s.image}
      >
        <p className="event-hero__en" lang="en">{s.nameEn}</p>
        <p className="event-hero__message phrase">{d.message}</p>
        <div className="speaking-hero__text">
          {d.intro.map((p) => <p key={p}>{p}</p>)}
        </div>
        <a className="btn btn--primary" href={contactHref(s.slug)}>{s.cta}</a>
      </PageHero>

      <section className="section section--paper">
        <div className="container split">
          <div>
            <h2 className="section-heading">このような課題は<br />ありませんか？</h2>
            <div className="audience">
              <h3>対象となる方</h3>
              <p>{d.audience}</p>
            </div>
          </div>
          <ul className="issue-list">
            {d.issues.map((issue) => <li key={issue}>{issue}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-label">提供する価値</p>
          <h2 className="section-heading">{d.valueTitle}</h2>
          <p className="service-value">{d.value}</p>
          <Journey {...d.journey} />
        </div>
      </section>

      <section className="section event-features">
        <div className="container">
          <h2 className="section-heading">{d.featuresTitle}</h2>
          <div className="event-features__list event-features__list--3">
            {d.features.map((f) => (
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
          <h2 className="section-heading">具体的な支援プロセス</h2>
          <ol className="event-process service-steps">
            {d.steps.map((step, i) => (
              <li key={step.title}>
                <span className="event-process__num" aria-hidden="true">0{i + 1}</span>
                <h3>{step.title}<span className="service-steps__aim">{step.aim}</span></h3>
                <ul>
                  {step.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <p className="note">
            合意した範囲で、企画、ディレクション、実行支援、関係者との連携を行います。すべての工程が必要とは限りません。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-heading">ご相談例</h2>
          <p className="section-intro">支援のイメージです。実際の導入事例ではありません。</p>
          <dl className="cases">
            {d.cases.map((c) => (
              <div key={c.issue}>
                <dt>{c.issue}</dt>
                <dd className="cases__arrow" aria-hidden="true">→</dd>
                <dd>{c.support}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <h2 className="section-heading">成果物と評価指標</h2>
          <p className="section-intro">いずれも例です。目的と、取得できるデータに合わせて選びます。</p>
          <div className="outcomes">
            <div>
              <h3>成果物の例</h3>
              <ul className="doc-list">
                {d.deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div>
              <h3>評価指標の例</h3>
              <dl className="support-table">
                {d.metrics.map((m) => (
                  <div key={m.name}>
                    <dt>{m.name}</dt>
                    <dd>{m.text}</dd>
                  </div>
                ))}
              </dl>
              {d.metricsNotes.map((n) => <p key={n} className="note">{n}</p>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-heading">支援形態</h2>
          <div className="event-engagements">
            {d.engagements.map((e) => (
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
          <Faq items={[...d.faq, UNDECIDED_FAQ]} />
        </div>
      </section>

      <RelatedServices path={path} />

      <CtaBand heading={d.closing.heading} text={d.closing.text} href={contactHref(s.slug)} label={s.cta} />
    </div>
  )
}
