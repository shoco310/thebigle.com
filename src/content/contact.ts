/** key は /contact/?category=<key> で使う値、label はフォームで送信される値 */
export const CONTACT_CATEGORIES = [
  { key: 'developer-marketing', label: '開発者マーケティング' },
  { key: 'technical-branding', label: '技術広報・技術ブランディング' },
  { key: 'recruitment-marketing', label: '採用広報・採用マーケティング' },
  { key: 'community-marketing', label: 'コミュニティマーケティング' },
  { key: 'events', label: 'カンファレンス・イベント企画運営' },
  { key: 'speaking', label: '登壇・講演・モデレーション' },
  { key: 'training', label: '研修・ワークショップ' },
  { key: 'approach', label: '支援形態・進め方の相談' },
  { key: 'regional', label: '地域プロジェクト' },
  { key: 'other', label: 'その他' },
] as const

export type ContactCategory = (typeof CONTACT_CATEGORIES)[number]['key']

export const CONTACT_STAGES = ['情報収集', '課題整理', '具体検討', 'その他']

export const CONTACT_EMAIL = 'info@thebigle.com'

export const contactHref = (category?: ContactCategory) =>
  category ? `/contact/?category=${category}` : '/contact/'

// 受信API(contact-api/)の URL と Turnstile のサイトキー。どちらも公開してよい値で、.env.production に設定する。
// 両方そろうまでは、メールアプリを開く mailto: 方式で動く。
export const CONTACT_API_URL: string = import.meta.env.VITE_CONTACT_API_URL ?? ''
export const TURNSTILE_SITE_KEY: string = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? ''

export const IS_CONTACT_API_ACTIVE = CONTACT_API_URL !== '' && TURNSTILE_SITE_KEY !== ''
