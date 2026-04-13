import { TopBar } from './TopBar.jsx'
import { SidebarNav } from './SidebarNav.jsx'
import { AnalyzerView } from './views/AnalyzerView.jsx'
import { HistoryView } from './views/HistoryView.jsx'
import { SettingsView } from './views/SettingsView.jsx'

export function AppShell({
  activeView,
  onChangeView,
  language,
  onLanguageChange,
  mode,
  onModeChange,
  canAnalyze,
  onAnalyze,
  code,
  onChangeCode,
  analysisState,
  analysisResult,
}) {
  return (
    <div className="flex h-full flex-col">
      <TopBar
        language={language}
        onLanguageChange={onLanguageChange}
        mode={mode}
        onModeChange={onModeChange}
        canAnalyze={canAnalyze}
        onAnalyze={onAnalyze}
      />

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <SidebarNav activeView={activeView} onChangeView={onChangeView} />

        <main className="min-h-0 flex-1 p-3 sm:p-4 md:p-6">
          {activeView === 'analyzer' ? (
            <AnalyzerView
              language={language}
              mode={mode}
              code={code}
              onChangeCode={onChangeCode}
              analysisState={analysisState}
              analysisResult={analysisResult}
            />
          ) : null}
          {activeView === 'history' ? <HistoryView /> : null}
          {activeView === 'settings' ? <SettingsView /> : null}
        </main>
      </div>
    </div>
  )
}

