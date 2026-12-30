# お問い合わせ受信API

thebigle.com のフォームから届いた内容を、Resend でメール送信する Vercel Function です。
内容は保存しません。サイト本体は GitHub Pages のままです。

- テスト: `cd contact-api && npm test`
- Vercel の設定: このリポジトリを読み込み、**Root Directory を `contact-api`** にする

## 環境変数(Vercel の Production に設定。値はコミットしない)

| 名前 | 内容 |
|---|---|
| `RESEND_API_KEY` | 秘密。Resend の送信専用 API キー |
| `RESEND_FROM_EMAIL` | Resend で認証済みのドメインの送信元アドレス |
| `TURNSTILE_SECRET_KEY` | 秘密。Cloudflare Turnstile のシークレットキー |
| `CONTACT_TO_EMAIL` | 省略可。既定は `info@thebigle.com` |
| `ALLOWED_ORIGINS` | 省略可。カンマ区切り。既定は `https://thebigle.com` |

## サイト側

リポジトリ直下の `.env.production` に、公開してよい次の2つを設定します。
両方そろうまでは、フォームはメールアプリを開く方式で動きます。

```
VITE_CONTACT_API_URL=https://<Vercelのプロジェクト>.vercel.app/api/contact
VITE_TURNSTILE_SITE_KEY=<Turnstileのサイトキー>
```
