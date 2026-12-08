import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useSettings } from '../contexts/SettingsContext'
import { useScrollState } from '../hooks/useScrollState'

export function ScrollProgress() {
  const { progress } = useScrollState()
  return (
    <div
      className="scroll-progress"
      aria-hidden="true"
      style={{ opacity: progress > 0.015 ? 1 : 0 }}
    >
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}

export function BackToTop() {
  const { scrolled } = useScrollState(700)
  const { animations } = useSettings()

  return (
    <AnimatePresence>
      {scrolled ? (
        <motion.button
          type="button"
          className="back-to-top"
          aria-label="Sahifa boshiga qaytish"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: animations ? 'smooth' : 'auto',
            })
          }
          initial={animations ? { opacity: 0, scale: 0.8, y: 10 } : false}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
          whileHover={animations ? { y: -3 } : undefined}
          whileTap={animations ? { scale: 0.94 } : undefined}
        >
          <ArrowUp aria-hidden="true" size={19} />
        </motion.button>
      ) : null}
    </AnimatePresence>
  )
}
