import { CAPABILITIES } from '../content/areas'

export default function Capabilities() {
  return (
    <dl className="capabilities">
      {CAPABILITIES.map((c) => (
        <div key={c.name}>
          <dt>{c.name}</dt>
          <dd>{c.example}</dd>
        </div>
      ))}
    </dl>
  )
}
