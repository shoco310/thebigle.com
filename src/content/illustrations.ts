/** サイトで使うイラスト(全12点)。素材と使用場所の一覧は docs/illustrations.md */
export type IllustrationData = { src: string; srcSet: string; width: number; height: number; alt: string }

const make = (name: string, alt: string, widths: number[], ratio: number): IllustrationData => {
  const largest = widths[widths.length - 1]
  return {
    src: `/images/illust/${name}-${largest}.webp`,
    srcSet: widths.map((w) => `/images/illust/${name}-${w}.webp ${w}w`).join(', '),
    width: largest,
    height: Math.round(largest / ratio),
    alt,
  }
}
const landscape = (name: string, alt: string) => make(name, alt, [640, 1200], 4 / 3)
const square = (name: string, alt: string) => make(name, alt, [640, 1200], 1)

export const ILLUST = {
  hero: make('hero', '話し合う人、ノートパソコンで作る人、本を手渡す人、マイクで話す人、学ぶ人など、アイデアを形にするチーム', [800, 1440, 2172], 3),
  vision: landscape('vision', '三人が、色とりどりの形をつなぎ合わせて一つの大きな作品を組み立てている'),
  developerMarketing: landscape('developer-marketing', '開発者が画面を見ながら、製品をノートパソコンで試している'),
  technicalBranding: landscape('technical-branding', '技術者がボードの図を説明し、その内容が載った誌面を読む人がいる'),
  recruitmentMarketing: landscape('recruitment-marketing', 'キャリアの道筋を見て考える候補者に、職場の仲間の写真を見せて話す担当者'),
  communityMarketing: landscape('community-marketing', '丸いテーブルを囲み、ユーザー同士が意見を交わしている'),
  strategy: square('strategy', '二人がボードに付箋を貼り、目標までの道筋を描いている'),
  execution: square('execution', '三人が色の違うブロックを持ち寄り、一つの橋を組み立てている'),
  measurement: square('measurement-enablement', '成果のグラフを確かめながら、ノートを手渡して引き継ぐ二人'),
  event: landscape('event-design-management', 'ステージで話す登壇者を、配信卓の進行担当、機材を整えるスタッフ、メモを取り拍手する参加者が囲むイベント会場'),
  workshop: make('workshop', '進行役がホワイトボードの図を示し、テーブルを囲む参加者が付箋やノートを使って意見を出し合うワークショップ', [640, 1200], 3 / 2),
  speaking: landscape('speaking-training', '話し手がスクリーンの前で問いかけ、参加者が手を挙げたりメモを取ったりしている'),
}
