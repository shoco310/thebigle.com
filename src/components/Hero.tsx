import { contactHref } from '../content/contact'

const BG_WORDS: {
  text: string
  top?: string
  bottom?: string
  left?: string
  right?: string
  size: string
  rotate: number
}[] = [
  { text: 'Developer Relations', top: '10%',  left: '3%',   size: 'clamp(2rem, 5.5vw, 7rem)',  rotate: -7  },
  { text: 'Community',           top: '5%',   right: '4%',  size: 'clamp(1.5rem, 4vw, 5.5rem)', rotate: 5   },
  { text: 'Events',              top: '50%',  right: '1%',  size: 'clamp(1.2rem, 3vw, 4rem)',   rotate: -11 },
  { text: 'Speaking',            bottom: '22%', right: '7%', size: 'clamp(1.4rem, 3.5vw, 5rem)', rotate: 8  },
  { text: 'Developer Marketing', bottom: '12%', left: '2%',  size: 'clamp(1rem, 2.2vw, 3rem)',   rotate: -4  },
  { text: 'Tech Branding',       top: '35%',  left: '58%',  size: 'clamp(0.9rem, 1.8vw, 2.5rem)', rotate: 9 },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        {/* Gradient orbs */}
        <div className="hero__orb hero__orb--purple" />
        <div className="hero__orb hero__orb--coral" />

        {/* Background keywords */}
        <div className="hero__bg-words">
          {BG_WORDS.map((w) => (
            <span
              key={w.text}
              className="hero__bg-word"
              style={{
                top: w.top,
                bottom: w.bottom,
                left: w.left,
                right: w.right,
                fontSize: w.size,
                transform: `rotate(${w.rotate}deg)`,
              }}
            >
              {w.text}
            </span>
          ))}
        </div>
      </div>

      <div className="container hero__content">
        <p className="hero__eyebrow">Tokyo, Japan — THE BIGLE Inc.</p>

        <p className="hero__title" aria-hidden="true">
          <span>THE</span>
          <span>BIGLE</span>
        </p>

        <h1 className="hero__tagline">
          技術と人をつなぎ、<br />
          <span className="nowrap">事業と組織の</span><span className="nowrap">成長を支える。</span>
        </h1>

        <p className="hero__lead">
          THE BIGLEは、テクノロジー企業のDeveloper Relationsとマーケティングコミュニケーションを支援します。技術発信、採用、プロダクト利用、コミュニティをつなぎ、目的に合った戦略と施策を設計。現場での実行から改善、継続できる仕組みづくりまで伴走します。
        </p>

        <div className="hero__actions">
          <a className="btn btn--primary" href={contactHref()}>支援について相談する</a>
          <a className="btn btn--secondary" href="/services/">サービスを見る</a>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
