import { areaStyle, AreaTag, Breadcrumbs, RelatedServices, ServiceName } from '../components/Areas'
import { CtaBand, Faq, Illustration, PageHero } from '../components/Parts'
import { RecordLinks, TalkRecords } from '../components/Records'
import { areaOf, SPEAKING, TRAINING } from '../content/areas'
import { contactHref } from '../content/contact'
import { ILLUST } from '../content/illustrations'
import { WORKSHOP_RECORD } from '../content/records'
import {
  SPEAKING_FAQ, SPEAKING_FORMATS, SPEAKING_ISSUES, SPEAKING_STEPS, SPEAKING_TOPICS, TRAINING_FORMATS, WORKSHOP_PROGRAMS,
} from '../content/speaking'

const PATH = '/speaking/'
const CTA = '講演・研修について相談する'
const SERVICES = [
  {
    id: 'speaking',
    name: SPEAKING.name,
    lead: '実践から得た知見を共有し、参加者に新しい視点や気づきを届けます。',
    text: 'イベントの目的、テーマ、聴衆の属性に合わせて、内容や進行方法を検討します。',
    formats: SPEAKING_FORMATS,
    category: 'speaking',
    cta: '登壇・講演について相談する',
  },
  {
    id: 'workshops',
    name: TRAINING.name,
    lead: '知識を得るだけでなく、参加者が自ら考え、実際の業務や活動に活かせる状態を目指します。',
    text: '目的や参加者の経験に応じて、講義、対話、事例検討、グループワークなどを組み合わせたプログラムを設計します。',
    formats: TRAINING_FORMATS,
    category: 'training',
    cta: '研修について相談する',
  },
] as const

export default function SpeakingPage() {
  const area = areaOf(PATH)!
  return (
    <div style={areaStyle(area)}>
      <PageHero
        breadcrumbs={<Breadcrumbs current="講演・研修・ワークショップ" path={PATH} />}
        label={<AreaTag area={area} />}
        title={<><span className="nowrap">講演・研修・</span><span className="nowrap">ワークショップ</span></>}
        image={ILLUST.speaking}
      >
        <p className="page-hero__message">
          <span className="nowrap">知ることから、</span><span className="nowrap">変わることへ。</span>
        </p>
        <div className="page-hero__texts">
          <p>テクノロジーと人をつなぐ実践的な知見を、学びと対話を通じて届けます。</p>
          <p>エンジニア、技術広報、コミュニティ運営、経営など、さまざまな立場で培った経験を活かし、企業や教育機関、コミュニティの目的に合わせた学びの場を提供します。</p>
        </div>
        <a className="btn btn--primary" href={contactHref('speaking')}>{CTA}</a>
      </PageHero>

      <section className="section section--paper">
        <div className="container split">
          <h2 className="section-heading">このようなご相談に<br />対応します</h2>
          <ul className="issue-list">
            {SPEAKING_ISSUES.map((issue) => <li key={issue}>{issue}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-heading">2つのサービス</h2>
          {SERVICES.map((s) => (
            <article key={s.id} id={s.id} className="talk">
              <div>
                <h3 className="talk__title area-line"><ServiceName name={s.name} /></h3>
                <p className="talk__lead">{s.lead}</p>
                <p>{s.text}</p>
                <a className="btn btn--secondary" href={contactHref(s.category)}>{s.cta}</a>
                {s.id === 'workshops' && <Illustration image={ILLUST.workshop} className="talk__image" sizes="(max-width: 767px) 90vw, 480px" />}
              </div>
              <div>
                <h4 className="talk__sub">対応形式</h4>
                <ul className="talk__formats">
                  {s.formats.map((f) => <li key={f}>{f}</li>)}
                </ul>
                {s.id === 'workshops' && (
                  <p className="talk__record">
                    代表者の実績：{WORKSHOP_RECORD.title}
                    <RecordLinks links={WORKSHOP_RECORD.links} name={WORKSHOP_RECORD.title} />
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <h2 className="section-heading">主な講演・研修テーマ</h2>
          <p className="body-text">ご相談いただけるテーマの例です。目的や対象者に合わせて、内容を調整します。</p>
          <dl className="topics">
            {SPEAKING_TOPICS.map((t) => (
              <div key={t.name}>
                <dt><ServiceName name={t.name} /></dt>
                <dd>{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section programs">
        <div className="container">
          <h2 className="section-heading">ワークショップの<span className="nowrap">プログラム例</span></h2>
          <div className="programs__list">
            {WORKSHOP_PROGRAMS.map((p) => (
              <article key={p.name}>
                <h3><ServiceName name={p.name} /></h3>
                <p>対象：{p.audience}</p>
                <ol>
                  {p.items.map((item) => <li key={item}>{item}</li>)}
                </ol>
              </article>
            ))}
          </div>
          <p className="programs__note">実施内容の一例です。内容や時間は、目的や参加者に合わせて個別に設計します。</p>
        </div>
      </section>

      <section className="section">
        <div className="container activity">
          <figure>
            <img
              src="/images/speaking-event.webp"
              width={639}
              height={426}
              loading="lazy"
              alt="演台でマイクを持って話す登壇者と、会場の席で話を聞く参加者"
            />
            <figcaption>登壇の様子</figcaption>
          </figure>
          <div>
            <h2 className="section-heading area-line">過去の登壇・活動</h2>
            <p>イベントでの登壇に加え、国内外の開発者コミュニティの運営にも携わっています。</p>
            <ul className="doc-list">
              <li>OutSystems Japan / Korea Community Manager</li>
              <li>Women Techmakers Tokyo Organizer</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container speaker">
          <img src="/images/profile-sato-shoko.webp" width={720} height={886} loading="lazy" alt="佐藤祥子" />
          <div>
            <h2 className="section-heading section-heading--sm">講師・登壇者プロフィール</h2>
            <p className="speaker__name">佐藤 祥子</p>
            <p className="speaker__role">THE BIGLE株式会社 代表取締役</p>
            <p>エンジニアとしての経験を経て、LINE（現LINEヤフー）で技術広報に従事。現在はテクノロジー企業の技術広報、採用広報、開発者マーケティング、コミュニティ運営を支援しています。</p>
            <p>国内外の開発者コミュニティでの活動や、企業支援の実践を通じて得た知見を、講演や研修、ワークショップで共有します。</p>
            <a className="btn btn--secondary" href="/about/">プロフィールの詳細を見る</a>
          </div>
        </div>
      </section>

      <TalkRecords />

      <section className="section section--paper">
        <div className="container">
          <h2 className="section-heading">ご依頼から実施まで</h2>
          <ol className="steps">
            {SPEAKING_STEPS.map((step, i) => (
              <li key={step}>
                <span className="steps__num" aria-hidden="true">{i + 1}</span>
                <h3>{step}</h3>
              </li>
            ))}
          </ol>
          <p className="note">
            テーマ、目的、対象者、開催日時、形式、想定時間、予算、録画・二次利用の有無を、決まっている範囲でお知らせください。
          </p>
          <a className="more" href="/approach/">支援の進め方を見る</a>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <h2 className="section-heading">よくあるご質問</h2>
          <Faq items={SPEAKING_FAQ} />
        </div>
      </section>

      <RelatedServices path={PATH} />

      <CtaBand
        heading="新しい気づきを、次の行動につなげる。"
        text="企業内研修、カンファレンス、教育機関、コミュニティなど、目的に応じた内容をご提案します。"
        href={contactHref('speaking')}
        label={CTA}
      />
    </div>
  )
}
