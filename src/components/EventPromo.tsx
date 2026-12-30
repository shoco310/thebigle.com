import { ILLUST } from '../content/illustrations'
import { Illustration } from './Parts'

/** イベント企画・運営への入口(トップ、サービス一覧) */
export default function EventPromo() {
  return (
    <div className="event-promo">
      <div className="event-promo__body">
        <p className="section-label">サービスを横断する専門支援</p>
        <h2 className="event-promo__title">イベントを、<br />次の価値につなげる。</h2>
        <p className="body-text">
          カンファレンス、ユーザー会、ハッカソンから採用イベントまで。目的の設計から企画・運営、開催後の改善まで一貫して支援します。
        </p>
        <a className="btn btn--primary" href="/services/events/">イベント企画・運営について見る</a>
      </div>
      <Illustration image={ILLUST.event} className="event-promo__image" />
    </div>
  )
}
