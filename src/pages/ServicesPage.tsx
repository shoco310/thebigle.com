import { areaStyle, Breadcrumbs, ServiceName } from '../components/Areas'
import Capabilities from '../components/Capabilities'
import { CtaBand, Illustration, PageHero } from '../components/Parts'
import { AREAS, SPEAKING, TRAINING, type Area } from '../content/areas'
import { contactHref } from '../content/contact'
import { EVENT_TYPES } from '../content/events'
import { CORE_SERVICES } from '../content/services'
import { SPEAKING_FORMATS, TRAINING_FORMATS } from '../content/speaking'

function AreaHead({ area }: { area: Area }) {
  return (
    <header className="area__head">
      <p className="area__en" lang="en">{area.nameEn}</p>
      <h2 className="area__title">{area.nameJp}</h2>
      <p className="area__lead">{area.lead}</p>
    </header>
  )
}

/** 2つのサービスを、選ぶ目的・支援内容・成果物で見比べる */
function CoreServices({ area }: { area: Area }) {
  return (
    <div className="area__services">
      {area.services.map(({ href }) => {
        const s = CORE_SERVICES.find((c) => href.includes(c.slug))!
        return (
          <article key={s.slug} className="service-row">
            <Illustration image={s.image} className="service-row__image" sizes="(max-width: 767px) 90vw, 320px" />
            <div>
              <h3 className="service-row__title"><ServiceName name={s.nameJp} /></h3>
              <p className="service-row__goal">{s.goal}</p>
              <p className="service-row__summary">{s.summary}</p>
              <dl className="service-row__facts">
                <div>
                  <dt>支援すること</dt>
                  <dd>{s.support.map((item) => item.title).join('、')}</dd>
                </div>
                <div>
                  <dt>成果物の例</dt>
                  <dd>{s.deliverables.join('、')}</dd>
                </div>
              </dl>
              <a className="btn btn--secondary" href={href}>詳しく見る<span className="sr-only">（{s.nameJp}）</span></a>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default function ServicesPage() {
  const [branding, devrel, event, learning] = AREAS
  return (
    <>
      <PageHero
        breadcrumbs={<Breadcrumbs current="サービス" path="/services/" />}
        title={<><span className="nowrap">目的に合わせて選べる、</span><span className="nowrap">4つの事業領域</span></>}
        lead="企業の技術や人材の魅力を届ける広報活動から、開発者との関係づくり、イベント、人材育成まで。課題や目的に合わせて、必要なサービスをお選びいただけます。"
      >
        <nav className="area-nav" aria-label="事業領域">
          {AREAS.map((a) => <a key={a.id} href={`#${a.id}`} style={areaStyle(a)}>{a.nameJp}</a>)}
        </nav>
      </PageHero>

      <div className="areas">
        {[branding, devrel].map((area) => (
          <section key={area.id} id={area.id} className="area" style={areaStyle(area)}>
            <div className="container area__split">
              <AreaHead area={area} />
              <CoreServices area={area} />
            </div>
          </section>
        ))}

        <section id={event.id} className="area" style={areaStyle(event)}>
          <div className="container">
            <AreaHead area={event} />
            <article className="event-promo">
              <div className="event-promo__body">
                <h3 className="service-row__title"><ServiceName name={event.services[0].name} /></h3>
                <p className="event-promo__copy">イベントを、次の価値につなげる。</p>
                <p className="body-text">
                  カンファレンス、ユーザー会、ハッカソンから採用イベントまで。目的の設計から企画・運営、開催後の改善まで一貫して支援します。
                </p>
                <dl className="service-row__facts">
                  <div>
                    <dt>対象イベント</dt>
                    <dd>{EVENT_TYPES.map((t) => t.name).join('、')}</dd>
                  </div>
                </dl>
                <a className="btn btn--secondary" href={event.services[0].href}>詳しく見る<span className="sr-only">（{event.services[0].name}）</span></a>
              </div>
              <Illustration image={event.image} className="event-promo__image" />
            </article>
          </div>
        </section>

        <section id={learning.id} className="area" style={areaStyle(learning)}>
          <div className="container">
            <div className="area__intro">
              <AreaHead area={learning} />
              <Illustration image={learning.image} />
            </div>
            <div className="learning">
              {[{ ...SPEAKING, formats: SPEAKING_FORMATS }, { ...TRAINING, formats: TRAINING_FORMATS }].map((s) => (
                <article key={s.href}>
                  <h3 className="service-row__title"><ServiceName name={s.name} /></h3>
                  <p className="service-row__summary">{s.summary}</p>
                  <ul className="doc-list">
                    {s.formats.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <a className="btn btn--secondary" href={s.href}>詳しく見る<span className="sr-only">（{s.name}）</span></a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="section">
        <div className="container split">
          <div>
            <h2 className="section-heading">すべての事業領域に<br />共通する支援</h2>
            <p className="body-text">
              計画から実行、改善、社内への引き継ぎまで担当します。イベントプロデュースとほかのサービスを組み合わせた支援もご相談いただけます。
            </p>
          </div>
          <Capabilities />
        </div>
      </section>

      <CtaBand
        heading="どのサービスが合うか、迷っている段階でも。"
        text="まだ課題が整理できていない場合も、ご相談いただけます。現状を伺い、どこから始めるかを一緒に整理します。"
        href={contactHref()}
        label="支援について相談する"
      />
    </>
  )
}
