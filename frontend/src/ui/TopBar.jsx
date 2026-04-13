import { Bug, Zap, Brain, Search } from 'lucide-react'
import { Brand } from './Brand.jsx'
import { LANGUAGES, MODES } from './constants.js'

function modeIcon(modeId) {
  switch (modeId) {
    case 'bugs':
      return <Bug size={16} />
    case 'optimize':
      return <Zap size={16} />
    case 'explain':
      return <Brain size={16} />
    case 'review':
      return <Search size={16} />
    default:
      return null
  }
}

export function TopBar({
  language,
  onLanguageChange,
  mode,
  onModeChange,
  canAnalyze,
  onAnalyze,
}) {
  return (
    <header className="flex min-h-16 flex-wrap items-center gap-3 border-b border-[var(--color-border)] bg-[rgba(15,21,34,0.55)] px-3 py-2 sm:px-4 md:flex-nowrap md:px-5 backdrop-blur">
      <Brand />

      <div className="flex w-full flex-wrap items-center justify-end gap-2 md:w-auto md:flex-1 md:gap-3">
        <label className="relative w-full sm:w-auto">
          <span className="sr-only">Language</span>
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="h-10 w-full rounded-xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.03)] px-4 pr-10 text-sm text-[var(--color-text)] outline-none ring-0 transition focus:border-[rgba(16,185,129,0.45)] sm:w-auto"
          >
            {LANGUAGES.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-1 md:flex-none md:overflow-visible md:pb-0">
          {MODES.map((m) => {
            const active = m.id === mode
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onModeChange(m.id)}
                className={[
                  'inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border px-3 text-sm transition whitespace-nowrap',
                  active
                    ? 'border-[rgba(16,185,129,0.55)] bg-[rgba(16,185,129,0.12)] text-[var(--color-text)]'
                    : 'border-[var(--color-border)] bg-[rgba(255,255,255,0.03)] text-[var(--color-text-muted)] hover:bg-[rgba(255,255,255,0.05)]',
                ].join(' ')}
              >
                <span className={active ? 'text-[var(--color-accent)]' : 'text-[#fbbf24]'}>
                  {modeIcon(m.id)}
                </span>
                <span className="inline">{m.label}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={onAnalyze}
          disabled={!canAnalyze}
          className={[
            'h-10 rounded-xl px-4 text-sm font-semibold transition',
            canAnalyze
              ? 'bg-[var(--color-accent)] text-[#061014] hover:brightness-110'
              : 'cursor-not-allowed bg-[rgba(255,255,255,0.06)] text-[rgba(230,237,247,0.35)]',
          ].join(' ')}
        >
          Analyze
        </button>
      </div>
    </header>
  )
}

