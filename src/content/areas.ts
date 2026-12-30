import { ILLUST, type IllustrationData } from './illustrations'
import { CORE_SERVICES, EVENT_SERVICE, type ServiceSlug } from './services'

/** 4つの事業領域と7つのサービス。メニュー、トップ、一覧、フッター、パンくずはすべてここを参照する */
export type AreaId = 'branding' | 'developer-relations' | 'event-production' | 'speaking-learning'
export type ServiceLink = { name: string; href: string; summary: string }
export type Area = {
  id: AreaId
  nameJp: string
  nameEn: string
  lead: string
  color: string
  image: IllustrationData
  services: ServiceLink[]
}

const core = (slug: ServiceSlug): ServiceLink => {
  const s = CORE_SERVICES.find((c) => c.slug === slug)!
  return { name: s.nameJp, href: `/services/${slug}/`, summary: s.summary }
}

export const SPEAKING: ServiceLink = {
  name: '登壇・講演・モデレーション',
  href: '/speaking/#speaking',
  summary: 'カンファレンスやパネルディスカッションなど、目的と聴衆に合わせてお引き受けします。',
}
export const TRAINING: ServiceLink = {
  name: '研修・ワークショップ',
  href: '/speaking/#workshops',
  summary: '企業内研修や社内勉強会など、対象者と目的に合わせて学びの内容を組み立てます。',
}

export const AREAS: Area[] = [
  {
    id: 'branding',
    nameJp: '技術・採用広報',
    nameEn: 'Branding & Communications',
    lead: '企業が持つ技術、人材、組織の魅力を社会に届ける。',
    color: '#E46C8D',
    image: ILLUST.technicalBranding,
    services: [core('technical-branding'), core('recruitment-marketing')],
  },
  {
    id: 'developer-relations',
    nameJp: '開発者・コミュニティ支援',
    nameEn: 'Developer Relations',
    lead: '企業と開発者、ユーザーとの持続的な関係をつくる。',
    color: '#4978D4',
    image: ILLUST.developerMarketing,
    services: [core('developer-marketing'), core('community-marketing')],
  },
  {
    id: 'event-production',
    nameJp: 'イベントプロデュース',
    nameEn: 'Event Production',
    lead: '人と技術が出会い、新しい価値が生まれる場をつくる。',
    color: '#D7A535',
    image: ILLUST.event,
    services: [{ name: EVENT_SERVICE.nameJp, href: '/services/events/', summary: '目的の設計から企画・運営、開催後の改善まで一貫して支援します。' }],
  },
  {
    id: 'speaking-learning',
    nameJp: '講演・人材育成',
    nameEn: 'Speaking & Learning',
    lead: '知識と経験を分かち合い、人と組織の可能性を広げる。',
    color: '#9474BD',
    image: ILLUST.speaking,
    services: [SPEAKING, TRAINING],
  },
]

const pagePath = (href: string) => href.split('#')[0]
/** ページのパスから、属する事業領域を探す */
export const areaOf = (path: string) => AREAS.find((a) => a.services.some((s) => pagePath(s.href) === path))

const RELATED: Record<string, string[]> = {
  '/services/technical-branding/': ['/services/recruitment-marketing/', '/services/developer-marketing/', '/services/events/'],
  '/services/recruitment-marketing/': ['/services/technical-branding/', '/services/events/', TRAINING.href],
  '/services/developer-marketing/': ['/services/community-marketing/', '/services/technical-branding/', '/services/events/'],
  '/services/community-marketing/': ['/services/developer-marketing/', '/services/events/', SPEAKING.href],
  '/services/events/': ['/services/community-marketing/', '/services/technical-branding/', SPEAKING.href],
  '/speaking/': ['/services/events/', '/services/technical-branding/', '/services/recruitment-marketing/'],
}
export const relatedServices = (path: string) =>
  (RELATED[path] ?? []).flatMap((href) =>
    AREAS.flatMap((area) => area.services.filter((s) => s.href === href).map((service) => ({ area, service }))))

/** すべての事業領域に共通する支援 */
export const CAPABILITIES = [
  { name: '戦略・企画設計', example: '課題の整理、目的と対象者の設定、計画づくり' },
  { name: 'コンテンツ企画・制作ディレクション', example: '技術記事、インタビュー、製品活用コンテンツ' },
  { name: 'チャネル・広告運用', example: '届けたい相手に合わせた媒体の選定と運用支援' },
  { name: 'プロジェクトマネジメント', example: '関係者の調整、スケジュールとタスクの管理' },
  { name: '分析・改善', example: '指標の設計、振り返り、次の施策の優先付け' },
  { name: 'ナレッジ移管', example: '手順書やテンプレートの整備、担当者への引き継ぎ' },
]
