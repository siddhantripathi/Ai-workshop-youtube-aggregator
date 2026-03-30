const SENTIMENT_COLORS = {
  positive: 'bg-green-500/15 text-green-300 border-green-500/25',
  negative: 'bg-red-500/15 text-red-300 border-red-500/25',
  neutral:  'bg-yellow-500/15 text-yellow-300 border-yellow-500/25',
  mixed:    'bg-orange-500/15 text-orange-300 border-orange-500/25',
}

function ResultRow({ result, index, total }) {
  const sentimentClass =
    SENTIMENT_COLORS[(result.sentiment || '').toLowerCase()] ||
    'bg-white/8 text-white/50 border-white/10'

  const entities = (result.entities || '')
    .split(',')
    .map(e => e.trim())
    .filter(Boolean)

  const takeaways = (result.takeaways || '')
    .split('\n')
    .map(l => l.replace(/^- /, '').trim())
    .filter(Boolean)

  return (
    <>
      {index > 0 && total > 1 && (
        <tr>
          <td colSpan={2} className="pt-5 pb-1 px-5 text-white/20 text-xs font-semibold uppercase tracking-widest">
            Result {index + 1}
          </td>
        </tr>
      )}

      <tr className="border-b border-white/5">
        <td className="py-3.5 pl-5 pr-4 align-top w-24 text-xs font-semibold text-white/25 uppercase tracking-wider whitespace-nowrap">Title</td>
        <td className="py-3.5 pr-5 align-top text-white/85 text-sm font-semibold">{result.title || '—'}</td>
      </tr>

      <tr className="border-b border-white/5">
        <td className="py-3.5 pl-5 pr-4 align-top w-24 text-xs font-semibold text-white/25 uppercase tracking-wider whitespace-nowrap">Category</td>
        <td className="py-3.5 pr-5 align-top text-white/65 text-sm">{result.category || '—'}</td>
      </tr>

      <tr className="border-b border-white/5">
        <td className="py-3.5 pl-5 pr-4 align-top w-24 text-xs font-semibold text-white/25 uppercase tracking-wider whitespace-nowrap">Sentiment</td>
        <td className="py-3.5 pr-5 align-top">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border capitalize ${sentimentClass}`}>
            {result.sentiment || '—'}
          </span>
        </td>
      </tr>

      <tr className="border-b border-white/5">
        <td className="py-3.5 pl-5 pr-4 align-top w-24 text-xs font-semibold text-white/25 uppercase tracking-wider whitespace-nowrap">Video ID</td>
        <td className="py-3.5 pr-5 align-top">
          {result.video_ID ? (
            <a
              href={`https://www.youtube.com/watch?v=${result.video_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-400 hover:text-violet-300 text-sm font-mono underline underline-offset-2 transition-colors"
            >
              {result.video_ID}
            </a>
          ) : '—'}
        </td>
      </tr>

      <tr className="border-b border-white/5">
        <td className="py-3.5 pl-5 pr-4 align-top w-24 text-xs font-semibold text-white/25 uppercase tracking-wider whitespace-nowrap">Entities</td>
        <td className="py-3.5 pr-5 align-top">
          {entities.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {entities.map((e, i) => (
                <span
                  key={i}
                  className="inline-block px-2 py-0.5 rounded-md bg-violet-500/10 border border-violet-500/20 text-violet-300/80 text-xs"
                >
                  {e}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-white/30 text-xs">—</span>
          )}
        </td>
      </tr>

      <tr>
        <td className="py-3.5 pl-5 pr-4 align-top w-24 text-xs font-semibold text-white/25 uppercase tracking-wider whitespace-nowrap">Takeaways</td>
        <td className="py-3.5 pr-5 align-top">
          <ul className="list-none space-y-1">
            {takeaways.map((line, i) => (
              <li key={i} className="flex gap-2 text-xs text-white/60 leading-relaxed py-0.5">
                <span className="text-violet-400/70 flex-shrink-0 mt-0.5">{i === 0 ? '◆' : '•'}</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </td>
      </tr>
    </>
  )
}

export default function ResultsTable({ results, onClear }) {
  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-white/30 text-xs font-semibold uppercase tracking-widest">Analysis Results</p>
        <button
          onClick={onClear}
          className="text-white/20 hover:text-white/50 transition-colors text-xs"
        >
          ✕ Clear
        </button>
      </div>
      <div className="rounded-xl border border-white/8 overflow-hidden">
        <table className="w-full border-collapse">
          <tbody>
            {results.map((r, i) => (
              <ResultRow key={i} result={r} index={i} total={results.length} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
