export default function WelcomePage({ onGetStarted }) {
  return (
    <div className="flex flex-col min-h-screen relative">

      {/* Background orbs */}
      <div className="orb w-96 h-96 bg-red-600" style={{ top: '-100px', left: '-100px' }} />
      <div className="orb w-80 h-80 bg-violet-600" style={{ bottom: '-80px', right: '-80px' }} />
      <div className="orb w-64 h-64 bg-indigo-700" style={{ top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-2">
          {/* YouTube-style play icon */}
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </div>
          <span className="font-semibold text-white/90 tracking-wide">TranscriptIQ</span>
        </div>
        <button
          onClick={onGetStarted}
          className="text-sm text-white/60 hover:text-white/90 transition-colors duration-200 font-medium"
        >
          Launch app →
        </button>
      </nav>

      {/* Hero */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-500/30 bg-red-500/10 text-red-300 text-sm font-medium mb-8 animate-in animate-in-delay-1">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
          Powered by AI — paste a link, get insights
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight tracking-tight glow-text animate-in animate-in-delay-2">
          YouTube videos,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-violet-400 to-indigo-400">
            instantly analyzed.
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-white/50 max-w-xl leading-relaxed animate-in animate-in-delay-3">
          Paste any YouTube URL and get a full breakdown — title, category, sentiment, key entities, and actionable takeaways — in seconds.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 animate-in animate-in-delay-4">
          <button
            onClick={onGetStarted}
            className="btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white tracking-wide w-full sm:w-auto"
          >
            Analyze a video →
          </button>
          <button className="px-8 py-4 rounded-xl text-base font-medium text-white/60 hover:text-white/80 border border-white/10 hover:border-white/20 transition-all duration-200 w-full sm:w-auto">
            See an example
          </button>
        </div>

        {/* Feature cards */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl w-full animate-in animate-in-delay-5">
          <div className="feature-card rounded-xl p-5 text-left">
            <div className="w-9 h-9 rounded-lg bg-red-500/20 flex items-center justify-center mb-3">
              {/* Transcript / text lines icon */}
              <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-white/90 text-sm mb-1">Transcript Extraction</h3>
            <p className="text-white/40 text-xs leading-relaxed">Pulls the full spoken content from any public YouTube video or Short.</p>
          </div>
          <div className="feature-card rounded-xl p-5 text-left">
            <div className="w-9 h-9 rounded-lg bg-violet-500/20 flex items-center justify-center mb-3">
              {/* Brain / AI icon */}
              <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-white/90 text-sm mb-1">AI-Powered Analysis</h3>
            <p className="text-white/40 text-xs leading-relaxed">Sentiment, category, named entities, and key takeaways generated automatically.</p>
          </div>
          <div className="feature-card rounded-xl p-5 text-left">
            <div className="w-9 h-9 rounded-lg bg-indigo-500/20 flex items-center justify-center mb-3">
              {/* Table / structured data icon */}
              <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M10 3v18M3 6a3 3 0 013-3h12a3 3 0 013 3v12a3 3 0 01-3 3H6a3 3 0 01-3-3V6z" />
              </svg>
            </div>
            <h3 className="font-semibold text-white/90 text-sm mb-1">Structured Results</h3>
            <p className="text-white/40 text-xs leading-relaxed">Results delivered in a clean table — ready to read, copy, or act on.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-white/25 text-xs">
        © 2026 TranscriptIQ. All rights reserved.
      </footer>
    </div>
  )
}
