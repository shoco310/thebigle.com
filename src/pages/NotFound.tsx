import { PageHero } from '../components/Parts'

export default function NotFound() {
  return (
    <PageHero
      label="404 Not Found"
      title="ページが見つかりません"
      lead="お探しのページは、移動または削除された可能性があります。"
    >
      <div className="link-row">
        <a className="btn btn--primary" href="/">トップページへ</a>
        <a className="btn btn--secondary" href="/services/">サービスを見る</a>
      </div>
    </PageHero>
  )
}
