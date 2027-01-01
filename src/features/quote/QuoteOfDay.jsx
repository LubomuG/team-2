import { useEffect, useState } from 'react'
import './quote.css'

const URL = 'https://dummyjson.com/quotes/random'

export default function QuoteOfDay() {
  const [quote, setQuote] = useState(null)
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [attempt, setAttempt] = useState(0) // змінюється — завантажуємо нову цитату

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const res = await fetch(URL, { signal: controller.signal })
        if (!res.ok) throw new Error('HTTP ' + res.status)
        setQuote(await res.json())
        setStatus('ready')
      } catch {
        // якщо пішли зі сторінки, запит скасовано — це не помилка
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    load()
    return () => controller.abort()
  }, [attempt])

  function loadAnother() {
    setStatus('loading')
    setAttempt((n) => n + 1)
  }

  const loading = status === 'loading'

  return (
    <div className="quote">
      <div aria-live="polite" aria-busy={loading}>
        {status === 'error' && <p className="muted">Не вдалося завантажити цитату 😔 Спробуйте ще раз.</p>}
        {loading && !quote && <p className="muted">Завантажуємо цитату…</p>}
        {status !== 'error' && quote && (
          <blockquote>
            <p>«{quote.quote}»</p>
            <footer>— {quote.author}</footer>
          </blockquote>
        )}
      </div>
      <button type="button" className="btn" onClick={loadAnother} disabled={loading}>
        🔄 Ще цитату
      </button>
    </div>
  )
}
