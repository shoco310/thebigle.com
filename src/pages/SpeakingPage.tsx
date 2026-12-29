import { CtaBand, PageHero, Reveal } from '../components/Parts'
import { contactHref } from '../content/contact'

const TOPICS = [
  'Developer Relations',
  '技術広報',
  '採用広報',
  'コミュニティ運営',
  'AI活用',
  '女性とテクノロジー',
  'キャリア形成',
  '地域DX',
]

const FORMATS = ['基調講演', 'パネル登壇・進行', '社内勉強会', 'ワークショップ', 'ハッカソン審査']

const DETAILS = [
  'テーマ',
  '目的',
  '対象者',
  '開催日時',
  '形式',
  '想定時間',
  '予算',
  '録画・二次利用の有無',
]

export default function SpeakingPage() {
  return (
    <>
      <PageHero
        label="Speaking & Training"
        title="講演・研修・モデレーション"
        lead="技術と人をつなぐ実践的な知見を、学びと対話へ。"
      >
        <a className="btn btn--primary" href={contactHref('speaking')}>講演・研修を相談する</a>
      </PageHero>

      <section className="speaking-brand">
        <div className="container speaking-brand__body">
          <div>
            <h2 className="speaking-brand__heading">主なテーマ</h2>
            <p className="speaking-brand__lead">
              目的や対象者に合わせて、講演・研修・モデレーションの内容を組み立てます。
            </p>
            <ul className="speaking-brand__topics">
              {TOPICS.map((t) => <li key={t} className="speaking-brand__topic">{t}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="speaking-brand__heading">対応形式</h2>
            <ul className="speaking-brand__formats">
              {FORMATS.map((f) => (
                <li key={f} className="speaking-brand__format">
                  <span className="speaking-brand__format-dot" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container split">
          <Reveal>
            <h2 className="section-heading section-heading--sm">ご相談時にお知らせください</h2>
            <p className="body-text">決まっている範囲でかまいません。</p>
            <a className="btn btn--secondary" href="/about/">代表プロフィールを見る</a>
          </Reveal>
          <Reveal>
            <ul className="doc-list doc-list--cols">
              {DETAILS.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand
        heading="目的と聴衆に合わせて、内容をご提案します。"
        text="企業内研修、カンファレンス、パネルディスカッションなどでご相談いただけます。"
        href={contactHref('speaking')}
        label="講演・研修を相談する"
      />
    </>
  )
}
