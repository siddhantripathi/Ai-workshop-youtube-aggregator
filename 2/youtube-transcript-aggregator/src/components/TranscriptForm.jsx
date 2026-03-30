import { useState } from 'react'
import ResultsTable from './ResultsTable'

const WEBHOOK_URL = '/webhook/youtube-transcript'

function getTimestamp() {
  const now = new Date()
  const month = now.getMonth() + 1
  const day   = String(now.getDate()).padStart(2, '0')
  const year  = String(now.getFullYear()).slice(-2)
  const hours = String(now.getHours()).padStart(2, '0')
  const mins  = String(now.getMinutes()).padStart(2, '0')
  const tzPart = Intl.DateTimeFormat('en-US', { timeZoneName: 'short' })
    .formatToParts(now)
    .find(p => p.type === 'timeZoneName')
  return `${month}-${day}-${year} ${hours}:${mins} ${tzPart ? tzPart.value : 'Local'}`
}

export default function TranscriptForm() {
  const [url, setUrl]         = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus]   = useState(null)
  const [results, setResults] = useState(null)

  async function handleSubmit() {
    if (!url.trim()) {
      setStatus({ type: 'error', text: 'Please enter a YouTube video URL before submitting.' })
      return
    }

    const payload = [
      {
        'Youtube Video Url': url.trim(),
        submittedAt: getTimestamp(),
      },
    ]

    setLoading(true)
    setStatus(null)
    setResults(null)

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        let data = null
        try { data = await res.json() } catch (_) {}

        if (Array.isArray(data) && data.length && data[0].title) {
          setStatus({ type: 'success', text: 'Request submitted successfully.' })
          setResults(data)
        } else {
          setStatus({
            type: 'success',
            text: data?.message ? `Request submitted — ${data.message}` : 'Request submitted successfully.',
          })
        }
        setUrl('')
      } else {
        setStatus({ type: 'error', text: `Request failed — server responded with status ${res.status}.` })
      }
    } catch (err) {
      setStatus({ type: 'error', text: `Network error: ${err.message}` })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="content-card p-8 animate-in animate-in-delay-2">

      {/* Icon + heading */}
      <div className="flex items-center gap-4 mb-7">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.2)' }}
        >
          <svg className="w-6 h-6 text-red-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        </div>
        <div>
          <h3 className="text-base font-semibold text-white/85">Submit Video for Transcription</h3>
          <p className="text-white/35 text-xs mt-0.5">Supports youtube.com and youtu.be links, including Shorts.</p>
        </div>
      </div>

      <div className="divider mb-7" />

      {/* Input */}
      <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">
        YouTube Video URL
      </label>
      <div className="flex gap-3">
        <input
          type="url"
          value={url}
          onChange={e => setUrl(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !loading && handleSubmit()}
          placeholder="https://www.youtube.com/watch?v=..."
          className="flex-1 border rounded-lg px-4 py-3 text-sm text-white/85 outline-none transition-all duration-200"
          style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
        />
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="btn-primary px-6 py-3 rounded-lg text-sm font-semibold text-white whitespace-nowrap flex items-center gap-2"
        >
          {loading ? (
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            </svg>
          )}
          Submit
        </button>
      </div>

      {/* Status banner */}
      {status && (
        <div
          className={`mt-5 rounded-lg px-4 py-3 text-sm font-medium border ${
            status.type === 'success'
              ? 'bg-green-500/10 border-green-500/20 text-green-300'
              : 'bg-red-500/10 border-red-500/20 text-red-300'
          }`}
        >
          {status.text}
        </div>
      )}

      {/* Results table */}
      {results && <ResultsTable results={results} onClear={() => setResults(null)} />}
    </div>
  )
}
