import { EVENT_RECORDS, MAIN_TALKS, MORE_TALKS, type RecordLink, type Talk } from '../content/records'

/** 実績の関連リンク。同じ文字のリンクが並ぶので、読み上げでは実績名も伝える */
export function RecordLinks({ links, name }: { links: RecordLink[]; name: string }) {
  if (links.length === 0) return null
  return (
    <span className="records__links">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`${l.label}（${name}）`}>
          {l.label}
        </a>
      ))}
    </span>
  )
}

function TalkList({ talks }: { talks: Talk[] }) {
  return (
    <ul className="records__talks">
      {talks.map((t) => (
        <li key={t.title}>
          <p className="records__title">{t.title}</p>
          <p className="records__meta">
            <span>{t.kind}</span>
            <RecordLinks links={t.links} name={t.title} />
          </p>
        </li>
      ))}
    </ul>
  )
}

export function TalkRecords() {
  return (
    <section id="records" className="records">
      <div className="container">
        <h2 className="records__heading">代表者の主な登壇・執筆実績</h2>
        <p className="records__intro">
          技術広報、開発者とのコミュニケーション、エンジニア採用、技術組織、キャリアなどをテーマに、講演やワークショップ、メディア出演、執筆を行っています。会社設立前や、他社に所属していたときの活動も含みます。
        </p>
        <TalkList talks={MAIN_TALKS} />
        <details className="records__more">
          <summary>すべての実績を見る（ほか{MORE_TALKS.length}件）</summary>
          <TalkList talks={MORE_TALKS} />
        </details>
      </div>
    </section>
  )
}

export function EventRecords() {
  return (
    <section id="records" className="records records--paper">
      <div className="container">
        <h2 className="records__heading">代表者の主なカンファレンス企画運営経験</h2>
        <p className="records__intro">
          技術カンファレンスや開発者コミュニティのイベントにおいて、実行委員長としての全体統括から、登壇者調整、スポンサー対応、会場、Webサイト、配信などの企画運営業務まで担ってきました。会社設立前や、他社・コミュニティに所属しての活動も含みます。
        </p>
        <ul className="records__events">
          {EVENT_RECORDS.map((e) => (
            <li key={e.name}>
              <p className="records__title">{e.name}</p>
              <p className="records__role">{e.role}</p>
              <RecordLinks links={e.links} name={e.name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
