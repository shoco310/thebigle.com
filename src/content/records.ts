/**
 * 代表者個人の実績(2025年版レジュメに記載のものと、本人から追加で確認したもの)。THE BIGLE の法人実績ではない。
 * タイトルとリンク先は2026年12月30日に公開ページで確認した。公開ページがなくなったものはリンクを付けない。
 */
export type RecordLink = { label: string; href: string }
export type Talk = { kind: string; title: string; links: RecordLink[] }
export type EventRecord = { name: string; role: string; links: RecordLink[] }

/** 技術広報・DevRel のワークショップ。研修・ワークショップの紹介にも使う */
export const WORKSHOP_RECORD: Talk = {
  kind: 'ワークショップ・技術広報',
  title: '女性エンジニア向け！技術広報/DevRelのための基礎勉強会',
  links: [{ label: 'イベント', href: 'https://sister.connpass.com/event/311735/' }],
}

/** 最初から見せる6件 */
export const MAIN_TALKS: Talk[] = [
  {
    kind: 'メディア出演・エンジニア採用',
    title: '【エンジニア採用必勝法】DevRelとは何か？',
    links: [{ label: '動画', href: 'https://www.youtube.com/watch?v=AT7ZsBjP6-0' }],
  },
  {
    kind: '登壇・技術広報',
    title: 'エンジニアのための技術広報とは？戦略と実践のリアルを本気で討論！',
    links: [{ label: 'イベント', href: 'https://hireroo-hub.connpass.com/event/328331/' }],
  },
  {
    kind: '登壇・技術広報',
    title: 'TechLION vol.40 令和の技術広報について話そう',
    links: [{ label: 'イベント', href: 'https://techlion.jp/vol40' }],
  },
  {
    kind: '講演・技術組織',
    title: 'LINEヤフー株式会社が目指すエンジニア組織のビジョンとDevRelの役割',
    links: [
      { label: '資料', href: 'https://speakerdeck.com/lycorptech_jp/the-role-of-devrel-at-ly-corporation' },
      { label: '動画', href: 'https://www.youtube.com/watch?v=zWH-MSeFi3A' },
    ],
  },
  {
    // 開催レポートのページが削除されているためリンクなし。題名も確認できないので「講演テーマ」とする
    kind: '基調講演・女性とテクノロジー',
    title: 'Women Tech Terrace 2023（講演テーマ：自信を持ち、挑戦するために）',
    links: [],
  },
  WORKSHOP_RECORD,
]

/** 「すべての実績を見る」で開く6件 */
export const MORE_TALKS: Talk[] = [
  {
    kind: '講演・技術開発',
    title: 'watchOSとMapKitを駆使した位置情報収集：バッテリー消費最小化と取得精度向上テクニック',
    links: [{ label: '資料', href: 'https://speakerdeck.com/satoshoco/watchos-mapkit' }],
  },
  {
    kind: '講演・キャリア',
    title: 'Career Acceleration: 行動力を最大限に活かす秘訣',
    links: [{ label: 'ブログ', href: 'https://blog.shoko.dev/2023/11/career-acceleration.html' }],
  },
  {
    kind: '登壇・技術書',
    title: '技術書とお金の話 夏の夜',
    links: [{ label: 'イベント', href: 'https://tech-book-cat.connpass.com/event/325189/' }],
  },
  {
    kind: '講演・技術コンテンツ',
    title: '低コストかつ継続可能：Technical Writing Meetupの運営裏側',
    links: [{ label: '資料', href: 'https://speakerdeck.com/satoshoco/di-kosutokatuji-sok-ke-neng-technical-writing-meetupnoyun-ying-li-ce' }],
  },
  {
    kind: '講演・技術組織',
    title: 'LINEのDevRelが目指すエンジニア組織とは',
    links: [{ label: '動画', href: 'https://www.youtube.com/watch?v=KwB0bxEtjS0' }],
  },
  {
    kind: '執筆・カンファレンス',
    title: '技術カンファレンスのマスターガイド：企画から運営までの完全手引き（共著）',
    links: [{ label: '記事', href: 'https://blog.shoko.dev/2023/11/15.html' }],
  },
]

const gdg = (id: number) => `https://gdg-tokyo.connpass.com/event/${id}/`

export const EVENT_RECORDS: EventRecord[] = [
  {
    name: 'Developer eXperience Day 2024',
    role: '実行委員長：全体統括、企画、運営',
    links: [{ label: 'イベント', href: 'https://cto-a.org/dxd2024' }],
  },
  {
    name: 'OutSystems Developer Day Tokyo 2024・2025、Nagoya 2026',
    role: '実行委員長：全体統括、プロジェクト推進',
    links: [
      { label: '2024', href: 'https://usergroups.outsystems.com/events/details/outsystems-inc-tokyo-presents-osug-developer-day-tokyo/' },
      { label: '2025', href: 'https://usergroups.outsystems.com/events/details/outsystems-inc-tokyo-presents-developer-day-tokyo-2025/' },
      { label: '2026', href: 'https://usergroups.outsystems.com/events/details/outsystems-inc-nagoya-presents-developer-day-nagoya-2026/' },
    ],
  },
  {
    name: 'GDG DevFest Tokyo 2019・2020・2021・2023',
    role: '実行委員長：全体統括、企画、運営',
    links: [
      { label: '2019', href: gdg(137666) },
      { label: '2020', href: gdg(190079) },
      { label: '2021', href: gdg(229935) },
      { label: '2023', href: gdg(301690) },
    ],
  },
  {
    // 公式サイトは3年分とも閉鎖されているためリンクなし
    name: 'LINE DEVELOPER DAY 2019〜2021',
    role: '企画運営メンバー：登壇者調整、Webサイト、配信など。2021年はデザイン調整も担当',
    links: [],
  },
  {
    name: 'Tech-Verse 2022',
    role: '企画運営メンバー：登壇者調整、デザイン、Webサイト、配信関連業務',
    links: [{ label: 'イベント', href: 'https://tech-verse.me/ja' }],
  },
  {
    name: 'DevFest & Android Dev Summit Japan 2022',
    role: 'GDG Tokyo代表：Googleとの連携、企画・運営',
    links: [{ label: 'イベント', href: gdg(266648) }],
  },
  {
    name: 'Kotlin Fest 2024',
    role: '企画運営メンバー：会場手配・運営業務',
    links: [{ label: 'イベント', href: 'https://2024.kotlinfest.dev/' }],
  },
  {
    name: 'try! Swift Tokyo 2024',
    role: '企画運営メンバー：スポンサー対応',
    links: [{ label: 'イベント', href: 'https://tryswift.jp/2024/' }],
  },
]
