export function OutputPanel({ state, result }) {
  return (
    <section className="min-h-[300px] rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.02)] md:min-h-[420px]">
      <div className="border-b border-[var(--color-border)] px-5 py-4">
        <h1 className="text-lg font-semibold text-[var(--color-text)]">DevLens</h1>
      </div>

      <div className="p-4 sm:p-5 md:p-6">
        {state === 'idle' ? (
          <div className="space-y-2">
            <div className="text-base font-semibold text-[var(--color-text)]">
              No analysis yet
            </div>
            <div className="text-sm text-[var(--color-text-muted)]">
              Paste code and click Analyze to begin
            </div>
          </div>
        ) : null}

        {state === 'loading' ? (
          <div className="text-sm text-[var(--color-text-muted)]">Analyzing…</div>
        ) : null}

        {state === 'done' && result ? (
          <div className="space-y-4">
            <div className="text-base font-semibold text-[var(--color-text)]">
              {result.title}
            </div>
            <ul className="space-y-2 text-sm text-[var(--color-text-muted)]">
              {result.items.map((i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}

