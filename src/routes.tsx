import type { ReactElement } from 'react'
import { CORE_SERVICES, EVENT_SERVICE, type ServiceSummary } from './content/services'
import { CONTACT_EMAIL } from './content/contact'
import { MESSAGE_EN, MESSAGE_JP } from './content/brand'
import Home from './pages/Home'
import ServicesPage from './pages/ServicesPage'
import ServiceDetail from './pages/ServiceDetail'
import EventsPage from './pages/EventsPage'
import ApproachPage from './pages/ApproachPage'
import SpeakingPage from './pages/SpeakingPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import PrivacyPage from './pages/PrivacyPage'
import NotFound from './pages/NotFound'

export const SITE_URL = 'https://thebigle.com'
const SITE_NAME = 'THE BIGLE Inc.'

export type Route = {
  path: string
  title: string
  description: string
  element: ReactElement
  /** 検索対象から外すページ（sitemap にも載せない） */
  noindex?: boolean
  jsonLd?: object
}

const COMPANY_DESCRIPTION =
  'THE BIGLEは、技術広報・採用広報・開発者マーケティング・コミュニティマーケティングを通じて、技術と人をつなぎ、事業と組織の成長を支援します。'

const ORGANIZATION = {
  '@type': 'Organization',
  name: 'THE BIGLE株式会社',
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
  email: CONTACT_EMAIL,
  slogan: MESSAGE_JP,
  description: COMPANY_DESCRIPTION,
}

const page = (title: string) => `${title} | ${SITE_NAME}`

const serviceRoute = (s: ServiceSummary, element: ReactElement): Route => ({
  path: `/services/${s.slug}/`,
  title: page(s.title),
  description: s.description,
  element,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.nameJp,
    alternateName: s.nameEn,
    description: s.description,
    url: `${SITE_URL}/services/${s.slug}/`,
    provider: ORGANIZATION,
  },
})

export const ROUTES: Route[] = [
  {
    path: '/',
    title: `THE BIGLE株式会社｜${MESSAGE_JP}`,
    description: COMPANY_DESCRIPTION,
    element: <Home />,
    jsonLd: { '@context': 'https://schema.org', ...ORGANIZATION },
  },
  {
    path: '/services/',
    title: page('サービス一覧'),
    description:
      '開発者マーケティング、技術広報・技術ブランディング、採用広報・採用マーケティング、コミュニティマーケティング。目的に合わせた4つの専門サービスの違いと選び方をご紹介します。',
    element: <ServicesPage />,
  },
  ...CORE_SERVICES.map((s) => serviceRoute(s, <ServiceDetail service={s} />)),
  serviceRoute(EVENT_SERVICE, <EventsPage />),
  {
    path: '/approach/',
    title: page('支援形態・進め方'),
    description:
      '現状分析・戦略設計、アドバイザリー、立ち上げ・体制構築、継続的な伴走支援、個別プロジェクト。課題の成熟度や社内の実行体制に合わせた関わり方と進め方をご紹介します。',
    element: <ApproachPage />,
  },
  {
    path: '/speaking/',
    title: page('講演・研修・モデレーション'),
    description:
      '開発者マーケティング、技術広報、採用広報、コミュニティ運営、AI活用、キャリア形成、地域DXなどをテーマに、目的や対象者に合わせた講演・研修・モデレーションを行います。',
    element: <SpeakingPage />,
  },
  {
    path: '/about/',
    title: '企業理念・代表プロフィール｜THE BIGLE株式会社',
    description:
      `${MESSAGE_JP}（${MESSAGE_EN}）THE BIGLE株式会社が目指す未来と現在の事業、代表 佐藤祥子のプロフィールをご紹介します。`,
    element: <AboutPage />,
  },
  {
    path: '/contact/',
    title: page('お問い合わせ'),
    description:
      '支援のご相談、講演・研修のご依頼はこちらから。具体的な施策が決まっていない段階でもご相談いただけます。',
    element: <ContactPage />,
  },
  {
    path: '/privacy/',
    title: page('プライバシーポリシー'),
    description: 'THE BIGLE株式会社のプライバシーポリシーです。お問い合わせで取得する情報、利用目的、アクセス解析、開示等のご請求についてご案内します。',
    element: <PrivacyPage />,
  },
]

export const NOT_FOUND: Route = {
  path: '/404.html',
  title: page('ページが見つかりません'),
  description: 'お探しのページは見つかりませんでした。',
  element: <NotFound />,
  noindex: true,
}

export function matchRoute(pathname: string): Route {
  const normalized = pathname.replace(/index\.html$/, '').replace(/\/*$/, '/')
  return ROUTES.find((r) => r.path === normalized) ?? NOT_FOUND
}

/** 旧1ページ構成のアンカー → 新ページ */
export const LEGACY_HASHES: Record<string, string> = {
  '#services': '/services/',
  '#speaking': '/speaking/',
  '#works': '/services/',
  '#about': '/about/',
  '#contact': '/contact/',
}
