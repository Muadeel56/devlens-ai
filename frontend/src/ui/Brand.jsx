import { Braces } from 'lucide-react'

export function Brand() {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent-muted)] text-[var(--color-accent)]">
        <Braces size={18} />
      </span>
      <div className="flex items-baseline gap-2">
        <span className="text-[15px] font-semibold tracking-wide text-[var(--color-text)]">
          DevLens
        </span>
        <span className="rounded-md bg-[var(--color-accent-muted)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-accent)]">
          AI
        </span>
      </div>
    </div>
  )
}

