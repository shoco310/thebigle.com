import { AREAS } from '../content/areas'
import { CONTACT_EMAIL, contactHref } from '../content/contact'
import { MESSAGE_JP } from '../content/brand'
import { areaStyle } from './Areas'
import { MessageEn } from './Parts'
import { SOCIALS } from '../content/socials'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <p className="footer__logo"><a href="/">THE BIGLE</a></p>
            <p className="footer__tagline">
              {MESSAGE_JP}
            </p>
            <MessageEn className="footer__en" />
          </div>

          <nav className="footer__nav" aria-label="フッターナビゲーション">
            <div className="footer__services">
              <a href="/services/" className="footer__nav-heading">サービス一覧</a>
              <div className="footer__areas">
                {AREAS.map((area) => (
                  <div key={area.id} style={areaStyle(area)}>
                    <p id={`footer-${area.id}`} className="footer__area">{area.nameJp}</p>
                    <ul aria-labelledby={`footer-${area.id}`}>
                      {area.services.map((s) => (
                        <li key={s.href}><a href={s.href} className="footer__nav-link">{s.name}</a></li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="footer__nav-col">
              <p className="footer__nav-heading">会社情報</p>
              <a href="/approach/" className="footer__nav-link">支援の進め方</a>
              <a href="/about/" className="footer__nav-link">会社について</a>
              <a href={contactHref()} className="footer__nav-link">お問い合わせ</a>
            </div>
            <div className="footer__nav-col">
              <p className="footer__nav-heading">連絡先・SNS</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="footer__nav-link">{CONTACT_EMAIL}</a>
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="footer__nav-link">
                  {s.name}
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> THE BIGLE株式会社（THE BIGLE Inc.）
          </p>
          <div className="footer__legal">
            <a href="/privacy/" className="footer__legal-link">プライバシーポリシー</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
