export function HistoryView() {
  return (
    <div className="flex h-full items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.02)] p-8">
      <div className="max-w-md text-center">
        <div className="text-lg font-semibold text-[var(--color-text)]">History</div>
        <div className="mt-2 text-sm text-[var(--color-text-muted)]">
          No runs yet. Analyze some code and your results can appear here.
        </div>
      </div>
    </div>
  )
}

