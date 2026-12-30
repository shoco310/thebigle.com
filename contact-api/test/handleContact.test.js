import test from 'node:test'
import assert from 'node:assert/strict'
import { handleContact } from '../lib/handleContact.js'

const env = { RESEND_API_KEY: 'key', RESEND_FROM_EMAIL: 'noreply@example.com', TURNSTILE_SECRET_KEY: 'secret' }
const input = {
  name: '山田 花子', company: '', email: 'hanako@example.com', category: 'その他', stage: '',
  message: '1行目\r\n2行目', consent: true, turnstileToken: 'token',
}

async function run({ body = input, origin = 'https://thebigle.com', method = 'POST', vars = env, turnstile = true, resend = 200 } = {}) {
  const calls = []
  const logs = []
  const headers = { 'content-type': 'application/json' }
  if (origin) headers.origin = origin
  const request = new Request('https://api.test/api/contact', {
    method, headers, body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
  })
  const fetchFn = async (url, init) => {
    calls.push({ url, init })
    const result = url.includes('cloudflare') ? turnstile : resend
    if (result === 'down') throw new Error('network')
    return url.includes('cloudflare') ? Response.json({ success: result }) : Response.json({}, { status: result })
  }
  const res = await handleContact(request, vars, { fetchFn, log: (m) => logs.push(m) })
  return { res, calls, logs, mail: calls[1] && JSON.parse(calls[1].init.body) }
}

test('全文を info@thebigle.com に送り、返信先を相手にする', async () => {
  const { res, mail } = await run()
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('access-control-allow-origin'), 'https://thebigle.com')
  assert.deepEqual(mail.to, ['info@thebigle.com'])
  assert.equal(mail.reply_to, 'hanako@example.com')
  assert.equal(mail.subject, '【お問い合わせ】その他 — 山田 花子')
  assert.match(mail.text, /1行目\n2行目/)
})

test('プリフライトは許可した送信元だけ通す', async () => {
  assert.equal((await run({ method: 'OPTIONS' })).res.status, 204)
  const { res } = await run({ method: 'OPTIONS', origin: 'https://evil.example' })
  assert.equal(res.status, 403)
  assert.equal(res.headers.get('access-control-allow-origin'), null)
})

test('許可していない送信元からは何も送らない', async () => {
  for (const origin of ['https://evil.example', 'https://thebigle.com.evil.example', null]) {
    const { res, calls } = await run({ origin })
    assert.equal(res.status, 403)
    assert.equal(calls.length, 0)
  }
})

test('不正な入力は外部に送らず 400', async () => {
  const bad = [
    'not json', 'null', { ...input, name: ' ' }, { ...input, email: 'abc' }, { ...input, email: 'a@b.co, c@d.co' },
    { ...input, consent: false }, { ...input, message: 'あ'.repeat(5001) }, { ...input, category: ['x'] },
  ]
  for (const body of bad) {
    const { res, calls } = await run({ body })
    assert.equal(res.status, 400, JSON.stringify(body).slice(0, 80))
    assert.equal(calls.length, 0)
  }
  assert.equal((await run({ body: 'x'.repeat(40_001) })).res.status, 413)
})

test('改行を含む上限ちょうどの本文は受け付ける', async () => {
  assert.equal((await run({ body: { ...input, message: 'あ\r\n'.repeat(2499) + 'ああ' } })).res.status, 200)
})

test('件名に改行を入れられない', async () => {
  const { mail } = await run({ body: { ...input, name: 'a\r\nBcc: x@example.com' } })
  assert.doesNotMatch(mail.subject, /[\r\n]/)
})

test('Turnstile に失敗したらメールを送らない', async () => {
  for (const [opts, status] of [[{ turnstile: false }, 403], [{ turnstile: 'down' }, 502], [{ body: { ...input, turnstileToken: '' } }, 403]]) {
    const { res, mail } = await run(opts)
    assert.equal(res.status, status)
    assert.equal(mail, undefined)
  }
})

test('Resend の失敗は成功扱いにせず、個人情報をログに出さない', async () => {
  for (const resend of [422, 'down']) {
    const { res, logs } = await run({ resend })
    assert.equal(res.status, 502)
    assert.equal(logs.length, 1)
    assert.doesNotMatch(logs.join(), /花子|hanako|行目/)
  }
})

test('環境変数が足りなければ 503', async () => {
  const { res, calls } = await run({ vars: { ...env, RESEND_API_KEY: '' } })
  assert.equal(res.status, 503)
  assert.equal(calls.length, 0)
})
