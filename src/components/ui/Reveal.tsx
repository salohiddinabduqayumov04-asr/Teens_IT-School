import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useSettings } from '../../contexts/SettingsContext'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  once = true,
}: RevealProps) {
  const { animations } = useSettings()
  const prefersReducedMotion = useReducedMotion()
  const shouldAnimate = animations && !prefersReducedMotion

  if (!shouldAnimate) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px 0px -70px 0px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
