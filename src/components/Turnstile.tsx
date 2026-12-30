import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string
      reset: (id: string) => void
      remove: (id: string) => void
    }
  }
}

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
let scriptPromise: Promise<void> | null = null

function loadScript(): Promise<void> {
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SCRIPT_SRC
    s.async = true
    s.onload = () => resolve()
    s.onerror = () => {
      scriptPromise = null
      reject(new Error('turnstile_load_failed'))
    }
    document.head.appendChild(s)
  })
  return scriptPromise
}

/**
 * Cloudflare Turnstile(迷惑送信対策)。
 * トークンは1回しか使えないため、送信に失敗したら resetKey を変えて取り直す。
 */
export default function Turnstile({ siteKey, onToken, resetKey }: {
  siteKey: string
  onToken: (token: string) => void
  resetKey: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const onTokenRef = useRef(onToken)
  onTokenRef.current = onToken

  useEffect(() => {
    let cancelled = false
    const clear = () => onTokenRef.current('')
    loadScript()
      .then(() => {
        if (cancelled || !ref.current || !window.turnstile) return
        widgetId.current = window.turnstile.render(ref.current, {
          sitekey: siteKey,
          language: 'ja',
          // flexible は最小幅が300pxのため、狭い画面では小型版にする
          size: ref.current.clientWidth < 300 ? 'compact' : 'flexible',
          callback: (token: string) => onTokenRef.current(token),
          'expired-callback': clear,
          'error-callback': clear,
        })
      })
      .catch(clear)
    return () => {
      cancelled = true
      if (widgetId.current) window.turnstile?.remove(widgetId.current)
      widgetId.current = null
    }
  }, [siteKey])

  useEffect(() => {
    if (resetKey === 0 || !widgetId.current) return
    onTokenRef.current('')
    window.turnstile?.reset(widgetId.current)
  }, [resetKey])

  return <div ref={ref} className="turnstile" />
}
