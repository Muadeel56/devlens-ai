import { Code2, Scan, History, Settings } from 'lucide-react'

function NavIcon({ active, children, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={[
        'relative inline-flex h-11 w-11 items-center justify-center rounded-xl border transition',
        active
          ? 'border-[rgba(16,185,129,0.55)] bg-[rgba(16,185,129,0.12)] text-[var(--color-accent)]'
          : 'border-transparent bg-transparent text-[rgba(159,176,199,0.75)] hover:bg-[rgba(255,255,255,0.04)]',
      ].join(' ')}
    >
      {children}
      {active ? (
        <span className="absolute bottom-1 right-1 h-2 w-2 rounded-full bg-[var(--color-accent)]" />
      ) : null}
    </button>
  )
}

export function SidebarNav({ activeView, onChangeView }) {
  return (
    <aside className="flex h-[72px] w-full flex-row items-center justify-start gap-2 overflow-x-auto border-b border-[var(--color-border)] bg-[rgba(15,21,34,0.35)] px-3 py-2 md:h-auto md:w-[72px] md:flex-col md:items-center md:gap-3 md:border-b-0 md:border-r md:px-0 md:py-4">
      <NavIcon
        label="Analyzer"
        active={activeView === 'analyzer'}
        onClick={() => onChangeView('analyzer')}
      >
        <Code2 size={18} />
      </NavIcon>
      <NavIcon
        label="History"
        active={activeView === 'history'}
        onClick={() => onChangeView('history')}
      >
        <History size={18} />
      </NavIcon>
      <NavIcon
        label="Settings"
        active={activeView === 'settings'}
        onClick={() => onChangeView('settings')}
      >
        <Settings size={18} />
      </NavIcon>

      <div className="ml-auto md:ml-0 md:mt-auto">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[rgba(159,176,199,0.6)]">
          <Scan size={18} />
        </span>
      </div>
    </aside>
  )
}

