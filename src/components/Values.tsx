import { useEffect, useRef } from 'react'

const VALUES = [
  { en: 'Curiosity', jp: '好奇心', text: '知らない世界に飛び込み、新しい可能性を探す。' },
  { en: 'Challenge', jp: '挑戦', text: '前例や常識にとらわれず、最初の一歩を踏み出す。' },
  { en: 'Give First', jp: '分かち合う', text: '知識、経験、機会を分かち合い、他者の可能性を広げる。' },
  { en: 'Impact', jp: '社会的価値', text: '社会にどのような変化を生み出せるかを大切にする。' },
  { en: 'Independence', jp: '自立', text: '自ら考え、責任を持って行動する。' },
  { en: 'Enjoy', jp: '楽しむ', text: '好奇心とワクワクを原動力にする。' },
]

/**
 * 画面外にある項目だけを待機させ、スクロールで見えたら一度だけ動かす。
 * JavaScript が無効のとき、動きを減らす設定のときは、最初から完成形で表示する。
 * 動きの内容は index.css の「Our Values の動き」にある。
 */
function useValuesMotion() {
  const ref = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = ref.current
    if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const waiting = Array.from(list.children).filter(
      (el): el is HTMLLIElement => el instanceof HTMLLIElement && el.getBoundingClientRect().top > window.innerHeight,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting || e.boundingClientRect.bottom < 0)
          .forEach((e, i) => {
            const li = e.target as HTMLLIElement
            li.style.setProperty('--delay', `${i * 160}ms`)
            li.dataset.motion = 'play'
            observer.unobserve(li)
          })
      },
      { threshold: 0.35, rootMargin: '0px 0px -8% 0px' },
    )
    waiting.forEach((li) => {
      li.dataset.motion = 'wait'
      observer.observe(li)
    })

    return () => {
      observer.disconnect()
      waiting.forEach((li) => delete li.dataset.motion)
    }
  }, [])

  return ref
}

export default function Values() {
  const listRef = useValuesMotion()

  return (
    <section className="section values">
      <div className="container">
        <p className="values__label" lang="en">Our Values</p>
        <h2 className="section-heading">私たちが大切にすること</h2>
        <ul className="values__list" ref={listRef}>
          {VALUES.map((v) => (
            <li key={v.en}>
              <h3>
                <span className="values__en" lang="en"><span className="values__word">{v.en}</span></span>
                <span className="values__jp">{v.jp}</span>
              </h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
