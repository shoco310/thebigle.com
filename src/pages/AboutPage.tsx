import About from '../components/About'
import { CtaBand, PageHero } from '../components/Parts'
import { contactHref } from '../content/contact'

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="会社について"
        title={<>技術と人の関係づくりを通じて、<br />事業と組織の成長を支える。</>}
        lead="THE BIGLE株式会社は、技術と人の関係づくりを通じて、企業の事業と組織の成長を支えることを目指しています。戦略・企画・実行・改善を一つの流れとして捉え、目的に合った活動を継続できる形に整えます。"
      />
      <About />
      <CtaBand
        heading="課題がまだ整理できていなくても、ご相談ください。"
        text="現状を伺い、必要な支援内容や進め方を一緒に検討します。"
        href={contactHref()}
        label="支援について相談する"
      />
    </>
  )
}
