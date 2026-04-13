export function SettingsView() {
  return (
    <div className="flex h-full items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.02)] p-8">
      <div className="max-w-md text-center">
        <div className="text-lg font-semibold text-[var(--color-text)]">Settings</div>
        <div className="mt-2 text-sm text-[var(--color-text-muted)]">
          Theme and preferences will live here.
        </div>
      </div>
    </div>
  )
}

