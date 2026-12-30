import { CtaBand, EngagementLinks, Faq, PageHero } from '../components/Parts'
import type { Service } from '../content/services'
import { COMMON_FAQ } from '../content/approach'
import { contactHref } from '../content/contact'

export default function ServiceDetail({ service: s }: { service: Service }) {
  return (
    <>
      <PageHero label="サービス" title={s.nameJp} lead={s.statement} image={s.image}>
        <a className="btn btn--primary" href={contactHref(s.slug)}>{s.cta}</a>
      </PageHero>

      <section className="section section--paper section--tight">
        <div className="container split">
          <div>
            <h2 className="section-heading section-heading--sm">
              {s.issues.length > 0 ? 'こんな課題に' : '対象となるイベント'}
            </h2>
            {s.issues.length > 0 && (
              <div className="audience">
                <h3>対象となる方</h3>
                <p>{s.audience}</p>
              </div>
            )}
          </div>
          <div>
            {s.issues.length > 0 ? (
              <ul className="issue-list">
                {s.issues.map((issue) => <li key={issue}>{issue}</li>)}
              </ul>
            ) : (
              <p className="value-text">{s.audience}</p>
            )}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container split">
          <div><h2 className="section-heading section-heading--sm">提供する価値</h2></div>
          <div><p className="value-text">{s.value}</p></div>
        </div>
      </section>

      <section className="section section--paper section--tight">
        <div className="container">
          <h2 className="section-heading section-heading--sm">支援内容</h2>
          {s.support.every((item) => item.detail) ? (
            <dl className="support-table">
              {s.support.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <ol className="support-steps">
              {s.support.map((item) => <li key={item.title}>{item.title}</li>)}
            </ol>
          )}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container pair">
          <div className="panel">
            <h2 className="panel__heading">成果物の例</h2>
            <ul className="doc-list">
              {s.deliverables.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
          <div className="panel panel--line">
            <h2 className="panel__heading">評価指標の例</h2>
            <ul className="chips">
              {s.metrics.map((m) => <li key={m}>{m}</li>)}
            </ul>
            {s.metricsNote && <p className="note">{s.metricsNote}</p>}
          </div>
        </div>
      </section>

      <section className="section section--paper section--tight">
        <div className="container split">
          <div>
            <h2 className="section-heading section-heading--sm">支援形態</h2>
            <p className="body-text">課題の成熟度や社内の実行体制に応じて、関わり方をお選びいただけます。</p>
          </div>
          <div><EngagementLinks /></div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container split">
          <div><h2 className="section-heading section-heading--sm">よくあるご質問</h2></div>
          <div><Faq items={[...s.faq, ...COMMON_FAQ]} /></div>
        </div>
      </section>

      <CtaBand
        heading="課題がまだ整理できていなくても、ご相談ください。"
        text="現状を伺い、必要な支援内容や進め方を一緒に検討します。"
        href={contactHref(s.slug)}
        label={s.cta}
      />
    </>
  )
}
