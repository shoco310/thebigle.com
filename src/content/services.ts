import { ILLUST, type IllustrationData } from './illustrations'

export type ServiceSlug =
  | 'developer-marketing'
  | 'technical-branding'
  | 'recruitment-marketing'
  | 'community-marketing'
  | 'events'

/** メニュー、フッター、ページ情報で使う共通項目 */
export type ServiceSummary = {
  slug: ServiceSlug
  nameJp: string
  nameEn: string
  description: string
}

export type CoreServiceSlug = Exclude<ServiceSlug, 'events'>

/** 一覧で見比べるための要約。詳細ページの原稿は content/service-details.ts にある */
export type Service = ServiceSummary & {
  slug: CoreServiceSlug
  /** 顧客の言葉で書いた目的 */
  goal: string
  image: IllustrationData
  summary: string
  support: string[]
  deliverables: string[]
  cta: string
}

export const CORE_SERVICES: Service[] = [
  {
    slug: 'developer-marketing',
    nameJp: '開発者マーケティング',
    nameEn: 'Developer Marketing',
    goal: '製品を使う開発者を増やしたい',
    image: ILLUST.developerMarketing,
    summary: '製品を知る、学ぶ、使う。開発者の体験を設計する。',
    support: ['戦略', 'コンテンツ', 'イベント', '利用促進', '測定'],
    deliverables: ['開発者ジャーニーマップ', '施策ロードマップ', 'イベント企画', 'KPI定義書', '測定レポート'],
    cta: '開発者マーケティングについて相談する',
    description:
      '開発者が製品を知り、学び、使い続けるための接点を設計。開発者向けSaaS・API・開発ツールの戦略、技術コンテンツ、イベント、利用促進、測定までを支援します。',
  },
  {
    slug: 'technical-branding',
    nameJp: '技術広報・技術ブランディング',
    nameEn: 'Technical Branding',
    goal: '技術力や開発組織の魅力を伝えたい',
    image: ILLUST.technicalBranding,
    summary: '開発現場の知見や挑戦を、信頼につながる発信へ。',
    support: ['発信戦略', '編集・コンテンツ', '外部発信', '運用体制', '測定・改善'],
    deliverables: ['技術広報戦略', '編集カレンダー', 'メディア計画', '発信ガイド', 'KPIレポート'],
    cta: '技術広報について相談する',
    description:
      '開発現場の価値を、技術者の理解と信頼につなげる。発信戦略、テックブログの企画・編集、登壇やカンファレンス協賛、継続できる運用体制づくりを支援します。',
  },
  {
    slug: 'recruitment-marketing',
    nameJp: '採用広報・採用マーケティング',
    nameEn: 'Recruitment Marketing',
    goal: 'エンジニア・専門職の採用を強化したい',
    image: ILLUST.recruitmentMarketing,
    summary: '候補者が自分に合う企業や仕事かを判断できる情報を届ける。',
    support: ['課題・戦略', 'コンテンツ', 'チャネル', 'イベント', '効果検証'],
    deliverables: [
      '職種別採用広報戦略',
      'ファネル別コンテンツマップ',
      'メディア計画',
      '年間施策ロードマップ',
      '分析レポート',
    ],
    cta: '採用広報について相談する',
    description:
      '候補者の企業理解を深め、納得して選べる採用コミュニケーションへ。エンジニアをはじめとする専門職採用の戦略、コンテンツ、チャネル、効果検証を支援します。',
  },
  {
    slug: 'community-marketing',
    nameJp: 'コミュニティマーケティング',
    nameEn: 'Community Marketing',
    goal: 'ユーザーの継続利用を促したい',
    image: ILLUST.communityMarketing,
    summary: 'ユーザーの学び、交流、製品活用を支える継続的な関係をつくる。',
    support: ['戦略', '立ち上げ', '活性化', 'プログラム', '改善'],
    deliverables: [
      'コミュニティ戦略書',
      '年間カレンダー',
      'リーダーガイド',
      'イベント運営テンプレート',
      '活動レポート',
    ],
    cta: 'コミュニティマーケティングについて相談する',
    description:
      'ユーザーとの継続的な関係を、学び・活用・次の価値につなげる。ユーザーコミュニティの戦略、立ち上げ、活性化、アンバサダー制度、改善までを支援します。',
  },
]

/** ページの内容は content/events.ts にある */
export const EVENT_SERVICE: ServiceSummary = {
  slug: 'events',
  nameJp: 'カンファレンス・イベント企画運営',
  nameEn: 'Conference & Event Production',
  description:
    'カンファレンス・イベント企画運営（Conference & Event Production）。ユーザー会、ハッカソンから採用イベントまで、目的の設計からプログラム企画、集客、運営、開催後の改善まで一貫して支援します。',
}
