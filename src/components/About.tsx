import { useScrollReveal } from '../hooks/useScrollReveal'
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
  'Developer Relations',
  'Community Manager',
  '技術広報',
  '採用広報',
  'Event Organizer',
  'Speaker',
]

export default function About() {
  const photoRef = useScrollReveal<HTMLDivElement>()
  const contentRef = useScrollReveal<HTMLDivElement>()

  return (
    <section className="section section--paper">
      <div className="container">
        <p className="section-label">Profile</p>

        <div className="about-v2__layout">
          {/* Photo column */}
          <div ref={photoRef} className="reveal">
            <div className="about-v2__photo">
              <img
                src="/images/hero-profile-waist-up.png"
                alt="佐藤祥子"
                onError={(e) => {
                  const target = e.currentTarget
                  target.style.display = 'none'
                  const placeholder = target.nextElementSibling as HTMLElement | null
                  if (placeholder) placeholder.style.display = 'flex'
                }}
              />
              <div className="about-v2__photo-placeholder" style={{ display: 'none' }}>
                <span className="about-v2__photo-placeholder-initials">S.S.</span>
                <span className="about-v2__photo-placeholder-note">Photo</span>
              </div>
            </div>
          </div>

          {/* Content column */}
          <div ref={contentRef} className="reveal reveal-delay-2">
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
              LINE株式会社（現LINEヤフー）で技術広報を担当後、独立。
              Developer Relations、技術広報、採用広報、コミュニティ運営を中心に、企業と開発者、地域と人材をつなぐ活動を行っています。
            </p>
            <p className="about-v2__bio">
              現在はOutSystems Japan / Korea Community Manager、Women Techmakers Tokyo Organizerとしても活動し、国内外の開発者コミュニティを牽引しています。
            </p>

            <div className="about-v2__divider" aria-hidden="true" />

            <p className="about-v2__career-heading">Career Highlights</p>

            <ul className="about-v2__career" aria-label="キャリアハイライト">
              {CAREER.map((item) => (
                <li
                  key={item.role}
                  className={`about-v2__career-item${item.status === 'current' ? ' about-v2__career-item--current' : ''}`}
                >
                  <span className="about-v2__career-dot" aria-hidden="true" />
                  <span className="about-v2__career-role">{item.role}</span>
                  <span
                    className={`about-v2__career-status${item.status === 'past' ? ' about-v2__career-status--past' : ''}`}
                  >
                    {item.statusLabel}
                  </span>
                </li>
              ))}
            </ul>

            <div className="about-v2__roles-tags" role="list" aria-label="専門領域">
              {ROLE_TAGS.map((tag) => (
                <span key={tag} className="about-v2__role-tag" role="listitem">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
