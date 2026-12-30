import { useEffect, useRef, useState, FormEvent } from 'react'
import {
  CONTACT_CATEGORIES,
  CONTACT_EMAIL,
  CONTACT_STAGES,
  CONTACT_API_URL,
  IS_CONTACT_API_ACTIVE,
  TURNSTILE_SITE_KEY,
} from '../content/contact'
import Turnstile from './Turnstile'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'
type Fields = Record<'name' | 'company' | 'email' | 'category' | 'stage' | 'message', string>
type Errors = Partial<Record<keyof Fields | 'consent', string>>

function validate(fields: Fields, consent: boolean): Errors {
  const errors: Errors = {}
  if (!fields.name) errors.name = 'お名前を入力してください。'
  if (!fields.email) errors.email = 'メールアドレスを入力してください。'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'メールアドレスの形式を確認してください（例: hanako@example.com）。'
  }
  if (!fields.category) errors.category = '相談領域を選択してください。'
  if (!fields.message) errors.message = '相談内容を入力してください。'
  if (!consent) errors.consent = 'プライバシーポリシーへの同意が必要です。'
  return errors
}

function buildMailtoBody(fields: Fields) {
  const lines = [
    `お名前: ${fields.name}`,
    fields.company ? `会社名: ${fields.company}` : null,
    `メールアドレス: ${fields.email}`,
    `カテゴリ: ${fields.category}`,
    fields.stage ? `相談段階: ${fields.stage}` : null,
    '',
    'メッセージ:',
    fields.message,
  ]
  return lines.filter((l): l is string => l !== null).join('\n')
}

const Required = () => <span className="form-badge form-badge--required">必須</span>
const Optional = () => <span className="form-badge">任意</span>

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [category, setCategory] = useState('')
  const successRef = useRef<HTMLDivElement>(null)
  const sendingRef = useRef(false)
  const tokenRef = useRef('')
  const [turnstileResetKey, setTurnstileResetKey] = useState(0)

  // サービスページから渡された相談領域を選択済みにする
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get('category')
    const found = CONTACT_CATEGORIES.find((c) => c.key === key)
    if (found) setCategory(found.label)
  }, [])

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sendingRef.current) return

    const form = e.currentTarget
    const data = new FormData(form)
    const get = (key: string) => ((data.get(key) as string) ?? '').trim()
    const fields: Fields = {
      name: get('name'),
      company: get('company'),
      email: get('email'),
      category: get('category'),
      stage: get('stage'),
      message: get('message'),
    }

    const found = validate(fields, data.get('consent') !== null)
    setErrors(found)
    setErrorMsg('')
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      setStatus('idle')
      form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus()
      return
    }

    if (IS_CONTACT_API_ACTIVE) {
      const token = tokenRef.current
      if (!token) {
        setErrorMsg(`送信前の自動確認が終わっていません。数秒待ってから、もう一度お試しください。解決しない場合は、直接 ${CONTACT_EMAIL} までご連絡ください。`)
        setStatus('error')
        return
      }
      sendingRef.current = true
      setStatus('sending')
      try {
        const res = await fetch(CONTACT_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...fields, consent: true, turnstileToken: token }),
        })

        if (res.ok) {
          setStatus('success')
          form.reset()
          setCategory('')
        } else {
          setErrorMsg(`送信に失敗しました。もう一度お試しいただくか、直接 ${CONTACT_EMAIL} までご連絡ください。`)
          setStatus('error')
        }
      } catch {
        setErrorMsg(`ネットワークエラーが発生しました。もう一度お試しいただくか、直接 ${CONTACT_EMAIL} までご連絡ください。`)
        setStatus('error')
      } finally {
        sendingRef.current = false
        setTurnstileResetKey((k) => k + 1)
      }
      return
    }

    // 受信API 未設定 → メールアプリを開く mailto: フォールバック
    const subject = encodeURIComponent(`【お問い合わせ】${fields.category} — ${fields.name}`)
    const body = encodeURIComponent(buildMailtoBody(fields))
    window.open(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`)
    // 送信が完了したかは分からないため、入力内容は残しておく
    setStatus('success')
  }

  const errorProps = (key: keyof Errors) =>
    errors[key] ? { 'aria-invalid': true, 'aria-describedby': `${key}-error` } : {}

  const errorText = (key: keyof Errors) =>
    errors[key] && <p id={`${key}-error`} className="form-field-error">{errors[key]}</p>

  return (
    <section className="section section--paper section--tight">
      <div className="container contact__narrow">
        {status === 'success' && (
          <div ref={successRef} className="form-success" role="status" tabIndex={-1}>
            <p className="form-success__icon" aria-hidden="true">✓</p>
            {IS_CONTACT_API_ACTIVE ? (
              <>
                <h2 className="form-success__title">お問い合わせを受け付けました</h2>
                <p className="form-success__text">2〜3営業日以内にご返信いたします。</p>
              </>
            ) : (
              <>
                <h2 className="form-success__title">メールアプリから送信してください</h2>
                <p className="form-success__text">
                  入力内容を記載したメールを作成しました。まだ送信は完了していません。<br />
                  メールアプリが開かない場合は、
                  <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> まで直接ご連絡ください。
                </p>
                <button type="button" className="btn btn--secondary" onClick={() => setStatus('idle')}>
                  入力内容に戻る
                </button>
              </>
            )}
          </div>
        )}

        <form
          className="contact__form"
          onSubmit={handleSubmit}
          noValidate
          hidden={status === 'success'}
        >
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="name">お名前<Required /></label>
              <input id="name" name="name" type="text" className="form-input" maxLength={100} placeholder="山田 花子"
                required autoComplete="name" {...errorProps('name')} />
              {errorText('name')}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="company">会社名<Optional /></label>
              <input id="company" name="company" type="text" className="form-input" maxLength={200}
                placeholder="株式会社 Example" autoComplete="organization" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">メールアドレス<Required /></label>
            <input id="email" name="email" type="email" className="form-input" maxLength={254}
              placeholder="hanako@example.com" required autoComplete="email" {...errorProps('email')} />
            {errorText('email')}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="category">相談領域<Required /></label>
              <select id="category" name="category" className="form-select" required
                value={category} onChange={(e) => setCategory(e.target.value)} {...errorProps('category')}>
                <option value="" disabled>選択してください</option>
                {CONTACT_CATEGORIES.map((c) => <option key={c.key} value={c.label}>{c.label}</option>)}
              </select>
              {errorText('category')}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="stage">相談段階<Optional /></label>
              <select id="stage" name="stage" className="form-select" defaultValue="">
                <option value="">選択しない</option>
                {CONTACT_STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="message">相談内容<Required /></label>
            <textarea id="message" name="message" className="form-textarea" rows={7} maxLength={5000}
              placeholder="現在の課題、検討していること、体制などをお書きください。"
              required {...errorProps('message')} />
            {errorText('message')}
          </div>

          <div className="form-group">
            <label className="form-consent">
              <input id="consent" name="consent" type="checkbox" value="同意する" required {...errorProps('consent')} />
              <span>
                <a className="text-link" href="/privacy/" target="_blank" rel="noopener">プライバシーポリシー</a>に同意する
                <Required />
              </span>
            </label>
            {errorText('consent')}
          </div>

          {IS_CONTACT_API_ACTIVE && (
            <Turnstile
              siteKey={TURNSTILE_SITE_KEY}
              resetKey={turnstileResetKey}
              onToken={(token) => { tokenRef.current = token }}
            />
          )}

          {status === 'error' && <p className="form-error-msg" role="alert">{errorMsg}</p>}

          <div className="form-submit">
            <p className="form-note">
              {IS_CONTACT_API_ACTIVE
                ? '2〜3営業日以内にご返信いたします。'
                : 'ボタンを押すとメールアプリが開きます。2〜3営業日以内にご返信いたします。'}
            </p>
            <button type="submit" className="btn btn--primary btn--submit" disabled={status === 'sending'}>
              {status === 'sending' ? '送信中...' : IS_CONTACT_API_ACTIVE ? '送信する' : 'メールを作成する'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
