import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'portfolio-theme'
const EVENT_NAME = 'portfolio-theme-change'

/**
 * useTheme — manages the "Nebula" / "Aurora" ambient dark theme toggle.
 * Multiple instances stay in sync via a custom window event + localStorage,
 * without needing a React Context.
 */
export function useTheme() {
  const [theme, setThemeState] = useState('nebula')

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'aurora') {
      document.documentElement.classList.add('theme-aurora')
      setThemeState('aurora')
    }

    const handler = (e) => setThemeState(e.detail)
    window.addEventListener(EVENT_NAME, handler)
    return () => window.removeEventListener(EVENT_NAME, handler)
  }, [])

  const setTheme = useCallback((next) => {
    document.documentElement.classList.toggle('theme-aurora', next === 'aurora')
    localStorage.setItem(STORAGE_KEY, next)
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: next }))
    setThemeState(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'nebula' ? 'aurora' : 'nebula')
  }, [theme, setTheme])

  return { theme, setTheme, toggleTheme }
}
