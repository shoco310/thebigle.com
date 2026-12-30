const VALUES = [
  { en: 'Curiosity', jp: '好奇心', text: '知らない世界に飛び込み、新しい可能性を探す。' },
  { en: 'Challenge', jp: '挑戦', text: '前例や常識にとらわれず、最初の一歩を踏み出す。' },
  { en: 'Give First', jp: '分かち合う', text: '知識、経験、機会を分かち合い、他者の可能性を広げる。' },
  { en: 'Impact', jp: '社会的価値', text: '社会にどのような変化を生み出せるかを大切にする。' },
  { en: 'Independence', jp: '自立', text: '自ら考え、責任を持って行動する。' },
  { en: 'Enjoy', jp: '楽しむ', text: '好奇心とワクワクを原動力にする。' },
]

export default function Values() {
  return (
    <section className="section values">
      <div className="container">
        <p className="values__label" lang="en">Our Values</p>
        <h2 className="section-heading">私たちが大切にすること</h2>
        <ul className="values__list">
          {VALUES.map((v) => (
            <li key={v.en}>
              <h3>
                <span className="values__en" lang="en">{v.en}</span>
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
