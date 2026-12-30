import { CORE_SERVICES, CROSS_FUNCTIONS } from '../content/services'

/** 4つのサービスと、そこで使う実行手段の関係 */
export default function CrossFunctions() {
  return (
    <div className="means">
      <ul className="means__services" aria-label="4つのサービス">
        {CORE_SERVICES.map((s) => <li key={s.slug}>{s.nameJp}</li>)}
      </ul>
      <p className="means__caption">4つのサービスで活用する実行手段</p>
      <ul className="means__list">
        {CROSS_FUNCTIONS.map((f) => (
          <li key={f.name}>
            <h3>{f.name}</h3>
            <p>{f.example}</p>
            {f.href && <a className="more" href={f.href}>詳しく見る<span className="sr-only">（{f.name}）</span></a>}
          </li>
        ))}
      </ul>
    </div>
  )
}
