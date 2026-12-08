import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type Theme = 'light' | 'dark'
export type Design = 'classic' | 'glass'

interface Settings {
  theme: Theme
  design: Design
  animations: boolean
}

interface SettingsContextValue extends Settings {
  isSettingsOpen: boolean
  openSettings: () => void
  closeSettings: () => void
  setTheme: (theme: Theme) => void
  setDesign: (design: Design) => void
  setAnimations: (enabled: boolean) => void
  resetSettings: () => void
}

const STORAGE_KEY = 'teens-it-school.settings.v1'

function getDefaults(): Settings {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return {
    theme: 'light',
    design: 'classic',
    animations: !prefersReducedMotion,
  }
}

function loadSettings(): Settings {
  const defaults = getDefaults()
  if (typeof window === 'undefined') return defaults

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw) as Partial<Settings>
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      design: parsed.design === 'glass' ? 'glass' : 'classic',
      animations:
        typeof parsed.animations === 'boolean'
          ? parsed.animations
          : defaults.animations,
    }
  } catch {
    return defaults
  }
}

function applySettings(settings: Settings) {
  const root = document.documentElement
  root.setAttribute('data-theme', settings.theme)
  root.setAttribute('data-design', settings.design)
  root.setAttribute('data-anim', settings.animations ? 'on' : 'off')

  const meta = document.querySelector('meta[name="theme-color"]')
  meta?.setAttribute(
    'content',
    settings.theme === 'dark' ? '#080E1C' : '#F7F9FC',
  )
}

const SettingsContext = createContext<SettingsContextValue | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(loadSettings)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  useEffect(() => {
    applySettings(settings)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      /* Storage can be unavailable in private mode. */
    }
  }, [settings])

  const setTheme = useCallback((theme: Theme) => {
    setSettings((current) => ({ ...current, theme }))
  }, [])

  const setDesign = useCallback((design: Design) => {
    setSettings((current) => ({ ...current, design }))
  }, [])

  const setAnimations = useCallback((animations: boolean) => {
    setSettings((current) => ({ ...current, animations }))
  }, [])

  const resetSettings = useCallback(() => {
    setSettings(getDefaults())
  }, [])

  const openSettings = useCallback(() => setIsSettingsOpen(true), [])
  const closeSettings = useCallback(() => setIsSettingsOpen(false), [])

  const value = useMemo<SettingsContextValue>(
    () => ({
      ...settings,
      isSettingsOpen,
      openSettings,
      closeSettings,
      setTheme,
      setDesign,
      setAnimations,
      resetSettings,
    }),
    [
      settings,
      isSettingsOpen,
      openSettings,
      closeSettings,
      setTheme,
      setDesign,
      setAnimations,
      resetSettings,
    ],
  )

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettings must be used inside SettingsProvider')
  }
  return context
}
