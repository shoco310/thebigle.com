import type { CSSProperties } from 'react'
import { areaStyle, Breadcrumbs } from '../components/Areas'
import { CtaBand, Faq, PageHero } from '../components/Parts'
import {
  APPROACH_FAQ, ENGAGEMENTS, PRICING_EXTRA, PRICING_NOTE, STAGES, START_STEPS, STYLES,
} from '../content/approach'
import { AREAS } from '../content/areas'
import { contactHref } from '../content/contact'
import { ILLUST } from '../content/illustrations'

const CTA = '支援について相談する'

export default function ApproachPage() {
  return (
    // 特定の事業領域に属さないページなので、ブランドのアクセント色を使う
    <div style={{ '--area': 'var(--c-coral)' } as CSSProperties}>
      <PageHero
        breadcrumbs={<Breadcrumbs current="支援の進め方" path="/approach/" />}
        label={<p className="approach-label" lang="en">HOW WE WORK</p>}
        title={<><span className="nowrap">戦略から実行まで。</span><br /><span className="nowrap">ともに考え、</span><span className="nowrap">ともに進める。</span></>}
        lead="課題を整理するところから、施策の実行、効果検証、仕組みづくりまで。企業の状況や目指す未来に合わせて、最適な支援の形をご提案します。"
        image={ILLUST.strategy}
      >
        <a className="btn btn--primary" href={contactHref('approach')}>{CTA}</a>
      </PageHero>

      <section className="section event-features">
        <div className="container">
          <h2 className="section-heading">THE BIGLEが<span className="nowrap">大切にする</span><span className="nowrap">支援スタイル</span></h2>
          <div className="event-features__list">
            {STYLES.map((s) => (
              <div key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <h2 className="section-heading">5つの支援形態</h2>
          <div className="engagements">
            {ENGAGEMENTS.map((e) => (
              <article key={e.id} id={e.id} className="engagement">
                <div>
                  <p className="engagement__en" lang="en">{e.nameEn}</p>
                  <h3 className="engagement__jp">{e.nameJp}</h3>
                  <p className="engagement__audience">{e.audience}に</p>
                  <p>{e.text}</p>
                </div>
                <div>
                  <h4>支援内容</h4>
                  <ul className="engagement__support">
                    {e.support.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <h4>成果物例</h4>
                  <p>{e.deliverables}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-heading">支援形態の選び方</h2>
          <p className="section-intro">現在の状況に近いものから、支援形態をお選びください。</p>
          <dl className="cases">
            {ENGAGEMENTS.map((e) => (
              <div key={e.id}>
                <dt>{e.situation}</dt>
                <dd className="cases__arrow" aria-hidden="true">→</dd>
                <dd><a className="more" href={`#${e.id}`}>{e.nameJp}</a></dd>
              </div>
            ))}
          </dl>
          <p className="service-value cases-note">
            支援形態は、1つに絞る必要はありません。複数を組み合わせることも、段階的に変えることもできます。例えば、現状分析・戦略設計から始め、体制を整えてから、継続的な伴走支援へ移る進め方です。
          </p>
        </div>
      </section>

      <section id="process" className="section section--paper">
        <div className="container">
          <h2 className="section-heading">支援開始後のプロセス</h2>
          <ol className="event-phases">
            {STAGES.map((stage, p) => {
              const offset = STAGES.slice(0, p).reduce((sum, prev) => sum + prev.steps.length, 0)
              return (
                <li key={stage.title}>
                  <h3 className="event-phases__name event-phases__name--long">{stage.title}</h3>
                  <ol className="event-process" start={offset + 1}>
                    {stage.steps.map((step, i) => (
                      <li key={step.title}>
                        <span className="event-process__num" aria-hidden="true">0{offset + i + 1}</span>
                        <h4>{step.title}<span className="service-steps__aim">{step.aim}</span></h4>
                        <ul>
                          {step.items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </li>
              )
            })}
          </ol>
          <p className="note">ご契約の支援範囲によって、対象となる工程は異なります。</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-heading">ご相談から支援開始まで</h2>
          <ol className="steps steps--4">
            {START_STEPS.map((step, i) => (
              <li key={step.name}>
                <span className="steps__num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{step.name}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container split">
          <h2 className="section-heading">費用について</h2>
          <div>
            <p className="value-text">{PRICING_NOTE}</p>
            <p className="pricing-extra">{PRICING_EXTRA}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <h2 className="section-heading">よくあるご質問</h2>
          <Faq items={APPROACH_FAQ} />
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <h2 className="section-heading">支援できるサービス</h2>
          <p className="section-intro">4つの事業領域から、課題や目的に合わせてお選びいただけます。</p>
          <nav className="area-nav" aria-label="事業領域">
            {AREAS.map((a) => <a key={a.id} href={`/services/#${a.id}`} style={areaStyle(a)}>{a.nameJp}</a>)}
          </nav>
          <div className="link-row"><a className="btn btn--secondary" href="/services/">サービス一覧を見る</a></div>
        </div>
      </section>

      <CtaBand
        heading={<>まだ形になっていない課題から、<br />一緒に考えます。</>}
        text="何から始めるべきか分からない段階でも、お気軽にご相談ください。現在の状況を伺い、適切な支援方法をご提案します。"
        href={contactHref('approach')}
        label={CTA}
      />
    </div>
  )
}
