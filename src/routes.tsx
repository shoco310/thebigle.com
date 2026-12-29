import type { ReactElement } from 'react'
import { ALL_SERVICES } from './content/services'
import { CONTACT_EMAIL } from './content/contact'
import Home from './pages/Home'
import ServicesPage from './pages/ServicesPage'
import ServiceDetail from './pages/ServiceDetail'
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

const ORGANIZATION = {
  '@type': 'Organization',
  name: 'THE BIGLE株式会社',
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
  email: CONTACT_EMAIL,
}

const page = (title: string) => `${title} | ${SITE_NAME}`

export const ROUTES: Route[] = [
  {
    path: '/',
    title: 'THE BIGLE Inc. | Developer Relations・技術広報・採用広報の支援',
    description:
      'THE BIGLEは、テクノロジー企業のDeveloper Relationsとマーケティングコミュニケーションを支援します。技術発信、採用、プロダクト利用、コミュニティをつなぎ、戦略から実行、改善、仕組みづくりまで伴走します。',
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
  ...ALL_SERVICES.map((s) => ({
    path: `/services/${s.slug}/`,
    title: page(s.title),
    description: s.description,
    element: <ServiceDetail service={s} />,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.nameJp,
      alternateName: s.nameEn,
      description: s.description,
      url: `${SITE_URL}/services/${s.slug}/`,
      provider: ORGANIZATION,
    },
  })),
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
      'Developer Relations、技術広報、採用広報、コミュニティ運営、AI活用、キャリア形成、地域DXなどをテーマに、目的や対象者に合わせた講演・研修・モデレーションを行います。',
    element: <SpeakingPage />,
  },
  {
    path: '/about/',
    title: page('会社・代表プロフィール'),
    description:
      'THE BIGLE株式会社は、技術と人の関係づくりを通じて、企業の事業と組織の成長を支えることを目指しています。会社の考え方と代表 佐藤祥子のプロフィールをご紹介します。',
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
    description: 'THE BIGLE株式会社のプライバシーポリシーです。',
    element: <PrivacyPage />,
    // 確定版の本文を掲載したら noindex を外す
    noindex: true,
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
