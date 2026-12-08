import { useEffect, useState } from 'react'
import { useSettings } from '../contexts/SettingsContext'
import { Logo } from './ui/Logo'

export function PageLoader() {
  const { animations } = useSettings()
  const [stage, setStage] = useState<'visible' | 'leaving' | 'hidden'>('visible')

  useEffect(() => {
    const body = document.body
    const previousOverflow = body.style.overflow
    body.style.overflow = 'hidden'

    const showFor = animations ? 850 : 120
    const leaveFor = animations ? 520 : 40

    const leaveTimer = window.setTimeout(() => setStage('leaving'), showFor)
    const hideTimer = window.setTimeout(() => setStage('hidden'), showFor + leaveFor)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(hideTimer)
      body.style.overflow = previousOverflow
    }
  }, [animations])

  useEffect(() => {
    if (stage === 'hidden') {
      document.body.style.overflow = ''
    }
  }, [stage])

  if (stage === 'hidden') return null

  return (
    <div
      className={`page-loader ${stage === 'leaving' ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Sayt yuklanmoqda"
    >
      <div className="page-loader-glow" aria-hidden="true" />
      <div className="page-loader-inner">
        <Logo />
        <div className="page-loader-track" aria-hidden="true">
          <span />
        </div>
        <p className="page-loader-caption">Kelajagingiz yuklanmoqda…</p>
      </div>
    </div>
  )
}
