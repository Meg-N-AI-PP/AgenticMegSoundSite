export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'theme-preference'

/**
 * Runs inline in <head> before first paint: resolves the stored preference
 * (default: system) and sets data-theme / data-theme-pref on <html>.
 * Keep it tiny, dependency-free and wrapped in try/catch.
 */
export const themeInitScript = `(function(){try{var d=document.documentElement,p=localStorage.getItem('${THEME_STORAGE_KEY}');if(p!=='light'&&p!=='dark')p='system';var t=p==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):p;d.setAttribute('data-theme',t);d.setAttribute('data-theme-pref',p)}catch(e){}})()`

export function isThemePreference(v: unknown): v is ThemePreference {
  return v === 'light' || v === 'dark' || v === 'system'
}
