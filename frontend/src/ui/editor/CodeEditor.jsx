import Editor, { loader } from '@monaco-editor/react'
import { useEffect, useMemo, useState } from 'react'
import { LANGUAGES } from '../constants.js'
import { devlensMonacoTheme } from './monacoTheme.js'

const DEFAULT_HELP = `\n\n// Then select a mode and click Analyze\n// to get AI-powered feedback`

function placeholderFor(language) {
  const entry = LANGUAGES.find((l) => l.value === language)
  return entry?.placeholder ?? '// Paste your code here...'
}

function initialValue(language) {
  return `${placeholderFor(language)}${DEFAULT_HELP}`
}

export function CodeEditor({ language, value, onChange }) {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Configure Monaco once, then define a custom theme.
    loader.init().then((monaco) => {
      monaco.editor.defineTheme('devlens-dark', devlensMonacoTheme)
      setIsReady(true)
    })
  }, [])

  const editorValue = useMemo(() => {
    if (typeof value === 'string' && value.length > 0) return value
    return initialValue(language)
  }, [language, value])

  return (
    <div className="h-full overflow-hidden rounded-b-2xl">
      <Editor
        height="100%"
        theme={isReady ? 'devlens-dark' : 'vs-dark'}
        language={language}
        value={editorValue}
        onChange={(v) => onChange(v ?? '')}
        options={{
          minimap: { enabled: false },
          lineNumbers: 'on',
          renderLineHighlight: 'line',
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          padding: { top: 14, bottom: 14 },
          scrollbar: {
            verticalScrollbarSize: 10,
            horizontalScrollbarSize: 10,
          },
        }}
      />
    </div>
  )
}

