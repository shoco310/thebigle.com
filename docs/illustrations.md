# イラスト素材一覧

THE BIGLEから支給された11点を使っています。色と縦横比は変えず、背景の透過を保ったままWebPに変換しました。
画面幅に合わせて読み込めるよう、それぞれ2種類の幅で書き出しています。代替テキストと寸法は `src/content/illustrations.ts` にあります。

| ファイル(`public/images/illust/`) | 支給ファイル | 使用場所 |
|---|---|---|
| `hero` | アイデアを形にする7人のチーム | トップ(メインビジュアル)、SNS共有画像 |
| `vision` | 01-vision | トップ「私たちが目指す未来」、会社について |
| `developer-marketing` | 02 | トップ、サービス一覧、詳細 |
| `technical-branding` | 03 | トップ、サービス一覧、詳細 |
| `recruitment-marketing` | 04 | トップ、サービス一覧、詳細 |
| `community-marketing` | 05 | トップ、サービス一覧、詳細 |
| `strategy` | 06 | トップ「支援の進め方」01、支援の進め方 |
| `execution` | 07 | トップ「支援の進め方」02 |
| `measurement-enablement` | 08 | トップ「支援の進め方」03 |
| `speaking-training` | 09 | トップ、サービス一覧、講演・研修・ワークショップ |
| `event-design-management` | 10 | トップ、サービス一覧、カンファレンス・イベント企画運営 |

書き出し例: `cwebp -q 86 -alpha_q 95 -m 6 -metadata icc -resize 1200 0 01-vision.png -o vision-1200.webp`
