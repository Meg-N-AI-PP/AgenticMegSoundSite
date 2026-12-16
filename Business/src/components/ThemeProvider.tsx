'use client'

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { isThemePreference, THEME_STORAGE_KEY, type ResolvedTheme, type ThemePreference } from '@/lib/theme'

interface ThemeContextValue {
  preference: ThemePreference
  resolved: ResolvedTheme
  setPreference: (p: ThemePreference) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const media = () => window.matchMedia('(prefers-color-scheme: dark)')

function readInitial(): { preference: ThemePreference; resolved: ResolvedTheme } {
  if (typeof document === 'undefined') return { preference: 'system', resolved: 'light' }
  const d = document.documentElement
  const pref = d.getAttribute('data-theme-pref')
  const resolved = d.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
  return { preference: isThemePreference(pref) ? pref : 'system', resolved }
}

function apply(resolved: ResolvedTheme, preference: ThemePreference, animate: boolean) {
  const d = document.documentElement
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (animate && !reduce) {
    d.classList.add('theme-transition')
    window.setTimeout(() => d.classList.remove('theme-transition'), 250)
  }
  d.setAttribute('data-theme', resolved)
  d.setAttribute('data-theme-pref', preference)
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Server and first client render use the same default so hydration matches;
  // the real value (already applied to <html> by the head script) is read after mount.
  const [state, setState] = useState<{ preference: ThemePreference; resolved: ResolvedTheme }>({
    preference: 'system',
    resolved: 'light',
  })
  useEffect(() => {
    setState(readInitial())
  }, [])

  // Follow OS changes while the preference is "system".
  useEffect(() => {
    if (state.preference !== 'system') return
    const mq = media()
    const onChange = () => {
      const resolved: ResolvedTheme = mq.matches ? 'dark' : 'light'
      apply(resolved, 'system', true)
      setState({ preference: 'system', resolved })
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [state.preference])

  // Keep tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== THEME_STORAGE_KEY) return
      const p = isThemePreference(e.newValue) ? e.newValue : 'system'
      const resolved: ResolvedTheme = p === 'system' ? (media().matches ? 'dark' : 'light') : p
      apply(resolved, p, false)
      setState({ preference: p, resolved })
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const setPreference = useCallback((p: ThemePreference) => {
    const resolved: ResolvedTheme = p === 'system' ? (media().matches ? 'dark' : 'light') : p
    try {
      localStorage.setItem(THEME_STORAGE_KEY, p)
    } catch {
      /* storage unavailable: theme still applies for this page view */
    }
    apply(resolved, p, true)
    setState({ preference: p, resolved })
  }, [])

  return <ThemeContext.Provider value={{ ...state, setPreference }}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within <ThemeProvider>')
  return ctx
}
