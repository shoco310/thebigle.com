/**
 * お問い合わせフォームの受信処理。
 * 送信元の確認 → 入力検証 → Turnstile → Resend でメール送信、の順に処理する。
 * 入力内容は保存せず、ログにも出さない(ログはエラーコードのみ)。
 */
const MAX_BYTES = 40_000
const DEFAULT_ORIGIN = 'https://thebigle.com'
const DEFAULT_TO = 'info@thebigle.com'

// 上限は src/components/Contact.tsx の maxLength と合わせる
const LIMITS = { name: 100, company: 200, email: 254, category: 50, stage: 50, message: 5000 }
const REQUIRED = ['name', 'email', 'category', 'message']

const oneLine = (value) => value.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').trim()

/** 検証済みの入力を返す。不正なら null */
export function parseFields(raw) {
  if (!raw || typeof raw !== 'object' || raw.consent !== true) return null
  const fields = {}
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = raw[key] ?? ''
    if (typeof value !== 'string') return null
    // ブラウザの maxLength は改行を1文字と数えるため、数える前に改行を揃える
    fields[key] = key === 'message' ? value.replace(/\r\n?/g, '\n').trim() : oneLine(value)
    if (fields[key].length > max) return null
  }
  if (REQUIRED.some((key) => !fields[key])) return null
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(fields.email)) return null
  return fields
}

export function buildEmail(fields, env) {
  return {
    from: `THE BIGLE お問い合わせフォーム <${env.RESEND_FROM_EMAIL}>`,
    to: [env.CONTACT_TO_EMAIL || DEFAULT_TO],
    reply_to: fields.email,
    subject: `【お問い合わせ】${fields.category} — ${fields.name}`,
    text: [
      `お名前: ${fields.name}`,
      `会社名: ${fields.company || '(未記入)'}`,
      `メールアドレス: ${fields.email}`,
      `相談領域: ${fields.category}`,
      `相談段階: ${fields.stage || '(未選択)'}`,
      '',
      '相談内容:',
      fields.message,
      '',
      '---',
      'thebigle.com のお問い合わせフォームから送信されました。',
      'このメールに返信すると、お問い合わせいただいた方に届きます。',
    ].join('\n'),
  }
}

async function verifyTurnstile(token, request, env, fetchFn) {
  if (typeof token !== 'string' || !token || token.length > 2048) return false
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token })
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim()
  if (ip) body.set('remoteip', ip)
  const res = await fetchFn('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
    signal: AbortSignal.timeout(6000),
  })
  return (await res.json()).success === true
}

export async function handleContact(request, env, { fetchFn = fetch, log = console.error } = {}) {
  const allowed = (env.ALLOWED_ORIGINS || DEFAULT_ORIGIN).split(',').map((o) => o.trim())
  const origin = request.headers.get('origin')
  const originOk = allowed.includes(origin)
  const headers = { 'cache-control': 'no-store', vary: 'Origin' }
  if (originOk) {
    headers['access-control-allow-origin'] = origin
    headers['access-control-allow-methods'] = 'POST'
    headers['access-control-allow-headers'] = 'content-type'
  }
  const reply = (status, error) =>
    Response.json(error ? { ok: false, error } : { ok: true }, { status, headers })
  const failed = (status, error, detail = error) => {
    log(`[contact] ${detail}`)
    return reply(status, error)
  }

  if (!originOk) return reply(403, 'forbidden_origin')
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })

  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL || !env.TURNSTILE_SECRET_KEY) {
    return failed(503, 'not_configured')
  }

  let raw
  try {
    const text = await request.text()
    if (text.length > MAX_BYTES) return reply(413, 'too_large')
    raw = JSON.parse(text)
  } catch {
    return reply(400, 'invalid')
  }
  const fields = parseFields(raw)
  if (!fields) return reply(400, 'invalid')

  try {
    if (!(await verifyTurnstile(raw.turnstileToken, request, env, fetchFn))) {
      return failed(403, 'turnstile_failed')
    }
  } catch {
    return failed(502, 'turnstile_unavailable')
  }

  try {
    const res = await fetchFn('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify(buildEmail(fields, env)),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) return failed(502, 'send_failed', `send_failed http-${res.status}`)
  } catch {
    return failed(502, 'send_failed', 'send_failed network')
  }
  return reply(200)
}
