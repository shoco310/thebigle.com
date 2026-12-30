import { areaStyle, Breadcrumbs, ServiceName } from '../components/Areas'
import Capabilities from '../components/Capabilities'
import { CtaBand, Illustration, PageHero } from '../components/Parts'
import { AREAS, COMBINATIONS, type Area } from '../content/areas'
import { contactHref } from '../content/contact'

// 比較して選ぶためのページ。成果物や評価指標は各サービスの詳細ページに載せる
function AreaSection({ area }: { area: Area }) {
  return (
    <section id={area.id} className="area" style={areaStyle(area)}>
      <div className="container">
        <header className="area-head">
          <div>
            <h2 className="area-head__title">{area.nameJp}</h2>
            <p className="area-head__en" lang="en">{area.nameEn}</p>
          </div>
          <div>
            <p className="area-head__catch">{area.catchcopy}</p>
            <p>{area.lead}</p>
          </div>
        </header>
        <div className={`area-services${area.services.length === 1 ? ' area-services--single' : ''}`}>
          {area.services.map((s) => (
            <article key={s.href} className="service-card">
              <Illustration image={s.image} className="service-card__image" sizes="(max-width: 767px) 72vw, 450px" />
              <div>
                <h3><ServiceName name={s.name} /></h3>
                <p className="service-card__catch">{s.catchcopy}</p>
                <p className="service-card__summary">{s.summary}</p>
                <ul className="service-card__support" aria-label="主な支援内容">
                  {s.support.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a className="more" href={s.href}>詳しく見る<span className="sr-only">（{s.name}）</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
          breadcrumbs={<Breadcrumbs current="サービス" path="/services/" />}
          label={<p className="approach-label" lang="en">SERVICES</p>}
          title={<><span className="nowrap">技術と人をつなぎ、</span><br /><span className="nowrap">事業と組織の</span><span className="nowrap">成長を支える。</span></>}
          lead="4つの事業領域、7つのサービス。企業の課題や目指す成果に合わせて、戦略設計から実行まで支援します。"
        >
          <nav aria-label="事業領域">
            <ul className="area-index">
              {AREAS.map((area) => (
                <li key={area.id} style={areaStyle(area)}>
                  <a href={`#${area.id}`}>
                    <strong>{area.nameJp}</strong>
                    <ul>
                      {area.services.map((s) => <li key={s.href}><ServiceName name={s.name} /></li>)}
                    </ul>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
      </PageHero>

      {AREAS.map((area) => <AreaSection key={area.id} area={area} />)}

      <section className="section">
        <div className="container">
          <h2 className="section-heading">課題からサービスを選ぶ</h2>
          <dl className="cases cases--compact">
            {AREAS.flatMap((area) => area.services).map((s) => (
              <div key={s.href}>
                <dt>{s.issue}</dt>
                <dd className="cases__arrow" aria-hidden="true">→</dd>
                <dd><a className="more" href={s.href}><span><ServiceName name={s.name} /></span></a></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <h2 className="section-heading">サービスを組み合わせて支援する</h2>
          <p className="section-intro">
            目的に応じて、4つの事業領域を横断して支援できます。以下は支援の例で、実際の顧客事例や成果ではありません。
          </p>
          <ul className="combo">
            {COMBINATIONS.map((c) => (
              <li key={c.goal}>
                <h3>{c.goal}</h3>
                <ul className="combo__parts">
                  {c.parts.map(({ area, service }) => (
                    <li key={service.href} style={areaStyle(area)}><a href={service.href}>{service.name}</a></li>
                  ))}
                </ul>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2 className="section-heading">すべての事業領域に<br />共通する支援</h2>
            <p className="body-text">計画から実行、改善、社内への引き継ぎまで、どのサービスでも必要に応じて組み合わせます。</p>
            <a className="btn btn--secondary" href="/approach/">支援の進め方を見る</a>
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
