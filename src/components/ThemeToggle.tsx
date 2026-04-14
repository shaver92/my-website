import { useEffect, useState } from 'react'

const THEME_KEY = 'theme'
type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  localStorage.setItem(THEME_KEY, theme)
  window.dispatchEvent(new Event('themechange'))
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className="rounded-full border border-neutral-300 bg-white/70 px-3 py-1 text-sm text-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-neutral-700 dark:bg-neutral-900/70 dark:text-neutral-200"
      aria-label={`切换到${next === 'dark' ? '暗黑' : '明亮'}模式`}
    >
      {theme === 'dark' ? '切换明亮' : '切换暗黑'}
    </button>
  )
}
