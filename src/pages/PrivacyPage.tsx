import { PageHero } from '../components/Parts'
import { CONTACT_EMAIL, IS_CONTACT_API_ACTIVE } from '../content/contact'

const ExternalLink = ({ href, children }: { href: string; children: string }) => (
  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>
)

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        label="Privacy Policy"
        title="プライバシーポリシー"
        lead="THE BIGLE株式会社（以下「当社」）は、個人情報の保護に関する法律その他の関係法令を守り、お預かりした個人情報を次のとおり取り扱います。"
      />
      <section className="section section--paper section--tight">
        <div className="container">
          <div className="policy">
            <h2>1. 取得する情報</h2>
            <p>当社は、お問い合わせやご依頼の際に、次の情報を取得します。</p>
            <ul>
              <li>お名前、会社名、メールアドレス</li>
              <li>相談領域、相談段階、相談内容</li>
              <li>その後のご連絡やお取引の中でご提供いただく情報</li>
            </ul>
            <p>また、本サイトの閲覧時に、Cookie等を通じて閲覧状況に関する情報を取得します（「6. アクセス解析と外部サービス」をご覧ください）。</p>

            <h2>2. 利用目的</h2>
            <p>取得した個人情報は、次の目的で利用します。</p>
            <ul>
              <li>お問い合わせ、ご相談、講演・研修等のご依頼への回答と連絡</li>
              <li>サービスのご提案、お見積もり、契約の締結と履行</li>
              <li>請求、支払いその他の事務手続き</li>
              <li>サービスと本サイトの改善</li>
              <li>法令に基づく対応</li>
            </ul>
            <p>これらの目的の範囲を超えて利用する場合は、法令で認められる場合を除き、事前にご本人の同意を得ます。</p>

            <h2>3. 第三者への提供</h2>
            <p>当社は、法令で認められる場合を除き、ご本人の同意なく個人データを第三者に提供しません。</p>

            <h2>4. 業務の委託</h2>
            <p>利用目的の達成に必要な範囲で、個人データの取り扱いを外部の事業者に委託することがあります。その場合は、委託先を適切に選定し、必要かつ適切な監督を行います。</p>
            {IS_CONTACT_API_ACTIVE && (
              <>
                <p>お問い合わせフォームに入力された情報は、次の米国の事業者のサービスを通じて、当社にメールで届きます。</p>
                <ul>
                  <li>
                    Vercel Inc.(フォームの受信処理): <ExternalLink href="https://vercel.com/legal/privacy-policy">プライバシーポリシー</ExternalLink>
                  </li>
                  <li>
                    Resend(メールの送信): <ExternalLink href="https://resend.com/legal/privacy-policy">プライバシーポリシー</ExternalLink>
                  </li>
                </ul>
                <p>メールの内容と送信記録は、米国にあるResendのサーバーに保存されることがあります。</p>
              </>
            )}

            <h2>5. 安全管理と保管期間</h2>
            <p>当社は、個人データの漏えい、滅失、毀損を防ぐため、取り扱う者を必要な範囲に限るなど、必要かつ適切な安全管理措置を講じます。利用する必要がなくなった個人データは、法令で保存が求められる場合を除き、遅滞なく消去するよう努めます。</p>

            <h2>6. アクセス解析と外部サービス</h2>
            <p>本サイトでは、利用状況の把握と改善のため、Google LLCが提供するGoogleアナリティクスを利用しています。GoogleアナリティクスはCookie等を使用し、閲覧したページ、閲覧日時、参照元、ご利用の端末やブラウザ等の情報をGoogle LLCに送信します。当社は、この情報からお名前等を特定することはしません。</p>
            <p>
              情報の取り扱いは
              <ExternalLink href="https://policies.google.com/technologies/partner-sites?hl=ja">Googleによる情報の利用に関する説明</ExternalLink>をご確認ください。計測を希望されない場合は、ブラウザの設定でCookieを無効にするか、
              <ExternalLink href="https://tools.google.com/dlpage/gaoptout?hl=ja">Googleアナリティクス オプトアウト アドオン</ExternalLink>をご利用ください。
            </p>
            <p>また、文字の表示にGoogle Fontsを利用しており、表示の際にIPアドレス等がGoogle LLCに送信されます。</p>

            {IS_CONTACT_API_ACTIVE && (
              <p>
                お問い合わせページでは、迷惑送信を防ぐため、米国のCloudflare, Inc.が提供するTurnstileを利用しています。Turnstileは、IPアドレスやブラウザ、端末等の情報を同社に送信し、自動プログラムによる送信かどうかを判定します。詳しくは
                <ExternalLink href="https://www.cloudflare.com/privacypolicy/">同社のプライバシーポリシー</ExternalLink>をご確認ください。
              </p>
            )}

            <h2>7. 開示等のご請求</h2>
            <p>ご本人から、保有個人データの利用目的の通知、開示、訂正、追加、削除、利用停止、消去、第三者提供の停止等のご請求があった場合は、ご本人であることを確認したうえで、法令に従って遅滞なく対応します。下記の窓口までご連絡ください。</p>

            <h2>8. 本ポリシーの変更</h2>
            <p>当社は、法令の改正や事業内容の変更に応じて、本ポリシーを改定することがあります。改定後の内容は、本ページに掲載した時点から適用します。</p>

            <h2>9. お問い合わせ窓口</h2>
            <p>
              THE BIGLE株式会社<br />
              代表取締役 佐藤 祥子<br />
              メール: <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
            <p>当社の所在地は、ご本人からのお求めに応じて遅滞なくお知らせします。</p>

            {/* 公開日に合わせて更新する */}
            <p className="policy__meta">制定日: 2026年12月29日</p>
          </div>
        </div>
      </section>
    </>
  )
}
