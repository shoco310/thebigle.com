import type { ReactNode } from 'react'
import { useScrollRevealChildren } from '../hooks/useScrollReveal'
import { CORE_SERVICES, type ServiceSlug } from '../content/services'

const icon = (children: ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

const ICONS: Partial<Record<ServiceSlug, ReactNode>> = {
  'developer-marketing': icon(<>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </>),
  'technical-branding': icon(<>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
  </>),
  'recruitment-marketing': icon(<>
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </>),
  'community-marketing': icon(<>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </>),
}

/** 4つの中核サービス。detailed では目的と成果物も示す */
export default function ServiceCards({ detailed = false }: { detailed?: boolean }) {
  const gridRef = useScrollRevealChildren<HTMLDivElement>('.reveal')

  return (
    <div className="services__grid--v2" ref={gridRef}>
      {CORE_SERVICES.map((s, i) => (
        <article key={s.slug} className={`service-card--v2 reveal reveal-delay-${(i % 2) + 1}`}>
          <div className="service-card__header">
            <div className="service-card__icon-v2">{ICONS[s.slug]}</div>
            <span className="service-card__num" aria-hidden="true">0{i + 1}</span>
          </div>
          <div className="service-card__title-block">
            <h3 className="service-card__title-jp">{s.nameJp}</h3>
            <p className="service-card__title-en" lang="en">{s.nameEn}</p>
          </div>
          <p className="service-card__tagline">{s.summary}</p>
          {detailed && (
            <dl className="service-card__facts">
              <div>
                <dt>こんなときに</dt>
                <dd>{s.purpose}</dd>
              </div>
              <div>
                <dt>成果物例</dt>
                <dd>{s.deliverables.join('、')}</dd>
              </div>
            </dl>
          )}
          <a className="service-card__link" href={`/services/${s.slug}/`}>
            詳しく見る<span className="sr-only">（{s.nameJp}）</span>
          </a>
        </article>
      ))}
    </div>
  )
}
