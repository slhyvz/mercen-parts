import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'mercen-parts.theme'
export type MercenTheme = 'light' | 'dark'

function applyTheme(theme: MercenTheme) {
  document.documentElement.setAttribute('data-theme', theme)
}

export function useTheme() {
  const [theme, setThemeState] = useState<MercenTheme>(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as MercenTheme | null
    return stored === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setThemeState((t) => (t === 'light' ? 'dark' : 'light'))
  }, [])

  return { theme, toggleTheme }
}