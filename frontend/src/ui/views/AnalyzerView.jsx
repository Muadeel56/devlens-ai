import { CodeEditor } from '../editor/CodeEditor.jsx'
import { OutputPanel } from './OutputPanel.jsx'

export function AnalyzerView({
  language,
  mode,
  code,
  onChangeCode,
  analysisState,
  analysisResult,
}) {
  return (
    <div className="grid h-full grid-cols-1 gap-4 md:gap-6 xl:grid-cols-2">
      <section className="min-h-[360px] rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.02)]">
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
            <span className="text-xs font-semibold tracking-[0.18em] text-[rgba(159,176,199,0.9)]">
              INPUT
            </span>
          </div>
          <div className="text-xs text-[rgba(159,176,199,0.75)]">
            {Math.max(1, code.split('\n').length)} ln
          </div>
        </div>

        <div className="h-[52vh] min-h-[320px] md:h-[520px] md:min-h-[420px]">
          <CodeEditor language={language} value={code} onChange={onChangeCode} />
        </div>
      </section>

      <OutputPanel
        mode={mode}
        state={analysisState}
        result={analysisResult}
      />
    </div>
  )
}

