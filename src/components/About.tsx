import { SOCIALS } from '../content/socials'

const CAREER = [
  { period: '2015年2月〜2019年2月', role: 'フロントエンドエンジニア' },
  { period: '2019年', role: 'マーケティングマネージャー' },
  { period: '2019年9月〜2024年1月', role: 'LINE・LINEヤフー Developer Relations' },
  { period: '2024年3月', role: 'THE BIGLE株式会社設立、代表取締役就任' },
  { period: '2025年3月', role: '株式会社セレス 社外取締役就任' },
  { period: '現在の活動', role: 'OutSystems Japan / Korea Community Manager、Women Techmakers Tokyo Organizer' },
]

const ROLE_TAGS = [
  '開発者マーケティング',
  'Community Manager',
  '技術広報',
  '採用広報',
  'Event Organizer',
  'Speaker',
]

export default function About() {
  return (
    <section className="section section--paper">
      <div className="container">
        <p className="section-label">代表プロフィール</p>

        <div className="about-v2__layout">
          {/* Photo column */}
          <div>
            <div className="about-v2__photo">
              <img
                src="/images/hero-profile-waist-up.png"
                alt="佐藤祥子"
                width={1130}
                height={1390}
              />
            </div>
          </div>

          {/* Content column */}
          <div>
            <h2 className="about-v2__name">佐藤 祥子<span className="about-v2__name-en" lang="en">Shoko Sato</span></h2>
            <p className="about-v2__role">
              THE BIGLE株式会社 代表取締役 &nbsp;/&nbsp; Developer Relations · Community Manager
            </p>

            {/* Social links */}
            <div className="about-v2__socials" aria-label="ソーシャルメディア">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-v2__social-link"
                  aria-label={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>

            <p className="about-v2__bio">
              フロントエンドエンジニアとして4年間、Webアプリケーションの開発やUI/UX設計に従事。その後、マーケティングマネージャーを経て、2019年よりLINE（現LINEヤフー）にてDeveloper Relationsを担当。技術ブランディング、技術広報、開発者向けマーケティング、技術イベントの企画・運営などに携わる。
            </p>
            <p className="about-v2__bio">
              Google Developer Groups Tokyoのオーガナイザー、Women Techmakersアンバサダーとしても活動。テクノロジーを通じた学びや交流、挑戦の機会づくりに取り組む。
            </p>
            <p className="about-v2__bio">
              2024年3月、THE BIGLE株式会社を設立。エンジニアリングとマーケティングの双方の経験を活かし、企業の技術広報、採用広報、開発者マーケティング、コミュニティ形成、イベントプロデュースなどを支援している。2025年3月、株式会社セレス社外取締役に就任。
            </p>

            <h3 className="about-v2__career-heading">主な経歴</h3>

            <dl className="about-v2__career">
              {CAREER.map((item) => (
                <div key={item.period} className="about-v2__career-item">
                  <dt>{item.period}</dt>
                  <dd>{item.role}</dd>
                </div>
              ))}
            </dl>

            <p className="about-v2__records">
              <a className="more" href="/speaking/#records">登壇・講演の実績を見る</a>
              <a className="more" href="/services/events/#records">カンファレンス企画運営の実績を見る</a>
            </p>

            <ul className="chips about-v2__roles-tags" aria-label="専門領域">
              {ROLE_TAGS.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
