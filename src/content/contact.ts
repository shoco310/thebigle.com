/** key は /contact/?category=<key> で使う値、label はフォームで送信される値 */
export const CONTACT_CATEGORIES = [
  { key: 'developer-marketing', label: '開発者マーケティング' },
  { key: 'technical-branding', label: '技術広報・技術ブランディング' },
  { key: 'recruitment-marketing', label: '採用広報・採用マーケティング' },
  { key: 'community-marketing', label: 'コミュニティマーケティング' },
  { key: 'events', label: 'イベント企画・運営' },
  { key: 'speaking', label: '講演・研修・モデレーション' },
  { key: 'approach', label: '支援形態・進め方の相談' },
  { key: 'regional', label: '地域プロジェクト' },
  { key: 'other', label: 'その他' },
] as const

export type ContactCategory = (typeof CONTACT_CATEGORIES)[number]['key']

export const CONTACT_STAGES = ['情報収集', '課題整理', '具体検討', 'その他']

export const CONTACT_EMAIL = 'info@thebigle.com'

export const contactHref = (category?: ContactCategory) =>
  category ? `/contact/?category=${category}` : '/contact/'
