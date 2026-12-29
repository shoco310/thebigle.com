import { CtaBand, Faq, PageHero, Reveal } from '../components/Parts'
import { COMMON_FAQ, ENGAGEMENTS, PRICING_NOTE, PROCESS } from '../content/approach'
import { contactHref } from '../content/contact'

export default function ApproachPage() {
  return (
    <>
      <PageHero
        label="Approach"
        title={<>課題に合わせて、<br />適切な関わり方を選ぶ。</>}
        lead="THE BIGLEでは、一つの決まった実行メニューをすべての企業に当てはめるのではなく、課題の成熟度、社内の実行体制、予算、達成したい目標に応じて支援方法をご提案します。"
      />

      <section className="section section--paper section--tight">
        <div className="container">
          <h2 className="section-heading section-heading--sm">5つの支援形態</h2>
          <div className="engagements">
            {ENGAGEMENTS.map((e) => (
              <article key={e.id} id={e.id} className="engagement">
                <div>
                  <h3 className="engagement__jp">{e.nameJp}</h3>
                  <p className="engagement__en" lang="en">{e.nameEn}</p>
                </div>
                <dl className="engagement__facts">
                  <div>
                    <dt>支援内容</dt>
                    <dd>{e.support}</dd>
                  </div>
                  <div>
                    <dt>成果物例</dt>
                    <dd>{e.deliverables}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <h2 className="section-heading section-heading--sm">共通の進め方</h2>
          <ol className="process">
            {PROCESS.map((p, i) => (
              <li key={p.nameEn} className="process__step">
                <span className="process__num" aria-hidden="true">{i + 1}</span>
                <h3 className="process__jp">{p.nameJp}</h3>
                <p className="process__en" lang="en">{p.nameEn}</p>
                <p className="process__detail">{p.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--paper section--tight">
        <div className="container split">
          <Reveal><h2 className="section-heading section-heading--sm">費用について</h2></Reveal>
          <Reveal>
            <p className="value-text">{PRICING_NOTE}</p>
            <p className="note">実際の期間や頻度も、個別にご相談のうえ決定します。</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container split">
          <Reveal><h2 className="section-heading section-heading--sm">よくあるご質問</h2></Reveal>
          <Reveal><Faq items={COMMON_FAQ.slice(0, 1)} /></Reveal>
        </div>
      </section>

      <CtaBand
        heading="どの関わり方が合うか、一緒に整理します。"
        text="現状や目標が整理されていない段階からご相談いただけます。"
        href={contactHref('approach')}
        label="支援の進め方を相談する"
      />
    </>
  )
}
