import Contact from '../components/Contact'
import { PageHero } from '../components/Parts'

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="ご相談・ご依頼"
        title="お問い合わせ"
        lead="お困りのこと、検討しているサービス、現在の体制などをお聞かせください。具体的な施策が決まっていない段階でもご相談いただけます。"
      />
      <Contact />
    </>
  )
}
