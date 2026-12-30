import { SOCIALS } from '../content/socials'

type CareerStatus = 'current' | 'past'

type CareerItem = {
  role: string
  status: CareerStatus
  statusLabel: string
}

const CAREER: CareerItem[] = [
  {
    role: 'THE BIGLE株式会社 代表取締役',
    status: 'current',
    statusLabel: '現在',
  },
  {
    role: 'OutSystems Japan / Korea Community Manager',
    status: 'current',
    statusLabel: '現在兼任',
  },
  {
    role: 'Women Techmakers Tokyo Organizer',
    status: 'current',
    statusLabel: '現在兼任',
  },
  {
    role: 'LINEヤフー株式会社 技術広報',
    status: 'past',
    statusLabel: '前職',
  },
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
            <h2 className="about-v2__name">佐藤 祥子</h2>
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
              フロントエンドエンジニアとしてキャリアをスタート。その後、LINE（現LINEヤフー）にてDeveloper Relationsに従事し、技術広報、開発者コミュニティの運営、技術イベントの企画・推進などを経験しました。
            </p>
            <p className="about-v2__bio">
              エンジニアとしての開発現場での経験と、技術・マーケティング・コミュニティを横断する知見を活かし、2024年3月にTHE BIGLE株式会社を設立。テクノロジーと人をつなぎ、企業の事業成長と組織の成長を支援しています。
            </p>
            <p className="about-v2__bio">
              開発者マーケティング、技術広報、採用広報、コミュニティ運営を中心に、企業と開発者、地域と人材をつなぐ活動を行っています。OutSystems Japan / Korea Community Manager、Women Techmakers Tokyo Organizerとしても活動し、国内外の開発者コミュニティを牽引しています。
            </p>

            <h3 className="about-v2__career-heading">主な経歴</h3>

            <ul className="about-v2__career" aria-label="主な経歴">
              {CAREER.map((item) => (
                <li
                  key={item.role}
                  className="about-v2__career-item"
                >
                  <span className="about-v2__career-role">{item.role}</span>
                  <span
                    className={`about-v2__career-status${item.status === 'past' ? ' about-v2__career-status--past' : ''}`}
                  >
                    {item.statusLabel}
                  </span>
                </li>
              ))}
            </ul>

            <ul className="chips about-v2__roles-tags" aria-label="専門領域">
              {ROLE_TAGS.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
