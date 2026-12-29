import { PageHero } from '../components/Parts'
import { CONTACT_EMAIL } from '../content/contact'

// TODO: 公開前に、確定版のプライバシーポリシー本文へ差し替える（旧サイトには本文が存在しなかった）。
// 差し替えたら src/routes.tsx の noindex も外す。
export default function PrivacyPage() {
  return (
    <>
      <PageHero label="Privacy Policy" title="プライバシーポリシー" />
      <section className="section section--paper section--tight">
        <div className="container">
          <p className="value-text">
            プライバシーポリシーは現在準備中です。個人情報の取り扱いに関するお問い合わせは、
            <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> までご連絡ください。
          </p>
        </div>
      </section>
    </>
  )
}
