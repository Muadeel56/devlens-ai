
import { useMemo, useState } from 'react'
import { AppShell } from './ui/AppShell.jsx'

function buildStubResult(mode, language, code) {
  const lineCount = Math.max(1, code.split('\n').length)
  const langLabel = language.charAt(0).toUpperCase() + language.slice(1)

  switch (mode) {
    case 'bugs':
      return {
        title: 'Bug Scan (stub)',
        items: [
          `Parsed ${lineCount} lines of ${langLabel}.`,
          'No runtime context available yet (wire your backend API next).',
          'Tip: keep functions small and add input validation at boundaries.',
        ],
      }
    case 'optimize':
      return {
        title: 'Optimization Ideas (stub)',
        items: [
          `Reviewed ${lineCount} lines of ${langLabel}.`,
          'Look for repeated work inside loops and add caching where safe.',
          'Prefer early returns and avoid unnecessary allocations.',
        ],
      }
    case 'explain':
      return {
        title: 'Explanation (stub)',
        items: [
          `This is a placeholder explanation for your ${langLabel} snippet.`,
          'Connect an API to generate real explanations from the code.',
          'The UI already matches the DevLens layout and states.',
        ],
      }
    case 'review':
      return {
        title: 'Code Review (stub)',
        items: [
          `Checked ${lineCount} lines of ${langLabel}.`,
          'Add tests for edge-cases and error paths.',
          'Ensure consistent naming and remove dead code.',
        ],
      }
    default:
      return { title: 'Analysis (stub)', items: ['Connect backend to enable real results.'] }
  }
}

export default function App() {
  const [activeView, setActiveView] = useState('analyzer')
  const [language, setLanguage] = useState('javascript')
  const [mode, setMode] = useState('bugs')
  const [code, setCode] = useState('')
  const [analysisState, setAnalysisState] = useState('idle') // idle | loading | done
  const [analysisResult, setAnalysisResult] = useState(null)

  const canAnalyze = useMemo(() => code.trim().length > 0, [code])

  const onAnalyze = () => {
    if (!canAnalyze) return
    setAnalysisState('loading')
    setAnalysisResult(null)

    // Stub output to keep UI behavior consistent until API exists.
    window.setTimeout(() => {
      setAnalysisResult(buildStubResult(mode, language, code))
      setAnalysisState('done')
    }, 600)
  }

  return (
    <AppShell
      activeView={activeView}
      onChangeView={setActiveView}
      language={language}
      onLanguageChange={setLanguage}
      mode={mode}
      onModeChange={setMode}
      canAnalyze={canAnalyze}
      onAnalyze={onAnalyze}
      code={code}
      onChangeCode={setCode}
      analysisState={analysisState}
      analysisResult={analysisResult}
    />
  )
}
