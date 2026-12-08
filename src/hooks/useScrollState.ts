import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: readonly string[]) {
  const [active, setActive] = useState('')
  const key = sectionIds.join('|')

  useEffect(() => {
    let frame = 0
    const ids = key.split('|').filter(Boolean)

    const update = () => {
      frame = 0
      const probe = 180
      let current = ''

      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue
        const rect = element.getBoundingClientRect()
        if (rect.top <= probe && rect.bottom > probe) {
          current = id
          break
        }
      }

      setActive((previous) => (previous === current ? previous : current))
    }

    const requestUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [key])

  return active
}

export function useScrollState(threshold = 16) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const scrollTop = window.scrollY
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      setScrolled(scrollTop > threshold)
      setProgress(scrollable > 0 ? Math.min(1, scrollTop / scrollable) : 0)
    }

    const requestUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [threshold])

  return { scrolled, progress }
}
