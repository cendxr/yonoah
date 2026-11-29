import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

type Theme = 'light' | 'dark'
const KEY = 'yonoah-theme'

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function readTheme(): Theme {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Storage blocked: follow the device.
  }
  return systemTheme()
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? '#1c1c1e' : '#fef8ec')
}

// Follows the device until a manual choice is saved; that choice then overrides the device.
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      try {
        const saved = localStorage.getItem(KEY)
        if (saved === 'dark' || saved === 'light') return
      } catch {
        // Storage blocked: keep following the device.
      }
      setTheme(mq.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      className="icon-btn icon-btn-sm theme-toggle"
      aria-label={`Switch to ${next} theme`}
      onClick={() => {
        setTheme(next)
        try {
          localStorage.setItem(KEY, next)
        } catch {
          // Storage blocked: the choice just won't persist.
        }
      }}
    >
      {theme === 'dark' ? <Sun size={15} strokeWidth={1.75} aria-hidden="true" /> : <Moon size={15} strokeWidth={1.75} aria-hidden="true" />}
    </button>
  )
}
