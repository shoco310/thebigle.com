import { ILLUST, type IllustrationData } from './illustrations'
import { SERVICE_DETAILS } from './service-details'
import { CORE_SERVICES, EVENT_SERVICE, type CoreServiceSlug } from './services'

/** 4つの事業領域と7つのサービス。メニュー、トップ、一覧、フッター、パンくずはすべてここを参照する */
export type AreaId = 'branding' | 'developer-relations' | 'event-production' | 'speaking-learning'
export type ServiceLink = {
  name: string
  href: string
  summary: string
  /** サービス一覧で見比べるための項目 */
  catchcopy: string
  support: string[]
  issue: string
  image: IllustrationData
}
export type Area = {
  id: AreaId
  nameJp: string
  nameEn: string
  catchcopy: string
  lead: string
  color: string
  image: IllustrationData
  services: ServiceLink[]
}

const core = (slug: CoreServiceSlug, issue: string, support: string[]): ServiceLink => {
  const s = CORE_SERVICES.find((c) => c.slug === slug)!
  return { name: s.nameJp, href: `/services/${slug}/`, summary: s.summary, catchcopy: SERVICE_DETAILS[slug].message, support, issue, image: s.image }
}

const EVENTS: ServiceLink = {
  name: EVENT_SERVICE.nameJp,
  href: '/services/events/',
  summary: '目的の設計から企画・運営、開催後の改善まで一貫して支援します。',
  catchcopy: '開催のその先の変化まで、デザインする。',
  support: ['目的・プログラムの設計', '集客とコミュニケーション', '準備・当日の運営', '振り返りと次への改善'],
  issue: 'イベントを開催したいが、企画や運営のノウハウが足りない',
  image: ILLUST.event,
}
export const SPEAKING: ServiceLink = {
  name: '登壇・講演・モデレーション',
  href: '/speaking/#speaking',
  summary: 'カンファレンスやパネルディスカッションなど、目的と聴衆に合わせてお引き受けします。',
  catchcopy: '実践の知見から、新しい視点を届ける。',
  support: ['基調講演・ゲスト講演', 'パネルディスカッション', 'モデレーション・司会進行', 'ハッカソン審査'],
  issue: 'イベントの登壇者や、パネルの進行役を探している',
  image: ILLUST.speaking,
}
export const TRAINING: ServiceLink = {
  name: '研修・ワークショップ',
  href: '/speaking/#workshops',
  summary: '企業内研修や社内勉強会など、対象者と目的に合わせて学びの内容を組み立てます。',
  catchcopy: '学びを、実際の業務に活かせる形へ。',
  support: ['企業内研修', 'チーム向けワークショップ', '実践型ハンズオン', 'キャリア形成プログラム'],
  issue: '社員が実践できる研修や勉強会を企画したい',
  // 専用のイラストができるまで、共同作業の絵を使う
  image: ILLUST.execution,
}

export const AREAS: Area[] = [
  {
    id: 'branding',
    nameJp: '技術・採用広報',
    nameEn: 'Branding & Communications',
    catchcopy: '企業の魅力を、選ばれる理由に。',
    lead: '企業が持つ技術、人材、組織の魅力を社会に届ける。',
    color: '#E46C8D',
    image: ILLUST.technicalBranding,
    services: [
      core('technical-branding', '技術的な強みや開発組織の魅力が、社外に伝わっていない', ['発信戦略の設計', 'テックブログ・記事の企画編集', '登壇・技術イベントの支援', '運用体制づくり']),
      core('recruitment-marketing', '専門職の候補者に、仕事や組織の魅力が届いていない', ['採用課題と候補者像の整理', '採用コンテンツの企画・制作進行', 'SNS・広告・採用イベントの企画', '効果検証と改善']),
    ],
  },
  {
    id: 'developer-relations',
    nameJp: '開発者・コミュニティ支援',
    nameEn: 'Developer Relations',
    catchcopy: 'つながりを育て、事業の成長へ。',
    lead: '企業と開発者、ユーザーとの持続的な関係をつくる。',
    color: '#4978D4',
    image: ILLUST.developerMarketing,
    services: [
      core('developer-marketing', '製品は知られているが、学習や利用につながっていない', ['開発者ジャーニーの設計', '技術コンテンツ・学習の企画', 'ハンズオン・イベントの企画', '利用促進とフィードバックの整理']),
      core('community-marketing', 'ユーザー会を始めたい、または参加が続く形にしたい', ['コミュニティ戦略の設計', '立ち上げ・運営体制づくり', 'ユーザー会・交流の企画', 'リーダー・貢献者の支援']),
    ],
  },
  {
    id: 'event-production',
    nameJp: 'イベントプロデュース',
    nameEn: 'Event Production',
    catchcopy: '出会いを、次の可能性につなげる。',
    lead: '人と技術が出会い、新しい価値が生まれる場をつくる。',
    color: '#D7A535',
    image: ILLUST.event,
    services: [EVENTS],
  },
  {
    id: 'speaking-learning',
    nameJp: '講演・人材育成',
    nameEn: 'Speaking & Learning',
    catchcopy: '学びを、行動する力に。',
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

const find = (...hrefs: string[]) =>
  hrefs.map((href) => {
    const area = AREAS.find((a) => a.services.some((s) => s.href === href))!
    return { area, service: area.services.find((s) => s.href === href)! }
  })
/** 複数のサービスを組み合わせた支援の例(実績ではない) */
export const COMBINATIONS = [
  {
    goal: '技術組織の認知と採用力を高める',
    text: '技術の取り組みを発信し、イベントで接点をつくり、候補者の企業理解につなげます。',
    parts: find('/services/technical-branding/', '/services/recruitment-marketing/', EVENTS.href),
  },
  {
    goal: '製品の認知と利用を広げる',
    text: '製品を知った開発者が試せる場をイベントで用意し、使い続ける人の交流へつなげます。',
    parts: find('/services/developer-marketing/', '/services/community-marketing/', EVENTS.href),
  },
  {
    goal: 'ユーザーの学びと製品活用を促す',
    text: 'ユーザー同士が知見を交わす場に、実践できる研修やワークショップを組み合わせます。',
    parts: find('/services/community-marketing/', TRAINING.href),
  },
]

/** すべての事業領域に共通する支援 */
export const CAPABILITIES = [
  { name: '戦略・企画設計', example: '課題の整理、目的と対象者の設定、計画づくり' },
  { name: 'コンテンツ企画・制作ディレクション', example: '技術記事、インタビュー、製品活用コンテンツ' },
  { name: 'チャネル・広告運用', example: '届けたい相手に合わせた媒体の選定と運用支援' },
  { name: 'プロジェクトマネジメント', example: '関係者の調整、スケジュールとタスクの管理' },
  { name: '分析・改善', example: '指標の設計、振り返り、次の施策の優先付け' },
  { name: 'ナレッジ移管', example: '手順書やテンプレートの整備、担当者への引き継ぎ' },
]
