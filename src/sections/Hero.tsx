import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { useEnrollment } from '../contexts/EnrollmentContext'
import { useSettings } from '../contexts/SettingsContext'
import { HeroVisual } from '../components/visuals/HeroVisual'

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
}

const artVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
  },
}

export function Hero() {
  const { openEnrollment } = useEnrollment()
  const { animations } = useSettings()
  const prefersReducedMotion = useReducedMotion()
  const shouldAnimate = animations && !prefersReducedMotion

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg-grid" />
        <span className="hero-bg-blob hero-bg-blob--cyan" />
        <span className="hero-bg-blob hero-bg-blob--blue" />
        <span className="hero-bg-ring hero-bg-ring--one" />
        <span className="hero-bg-ring hero-bg-ring--two" />
      </div>

      <div className="container-px relative z-10">
        <motion.div
          className="hero-layout"
          variants={containerVariants}
          initial={shouldAnimate ? 'hidden' : false}
          animate={shouldAnimate ? 'show' : undefined}
        >
          <div className="hero-copy">
            <motion.div variants={itemVariants} className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              Toshkent · Novza bekati yonida
              <span className="hero-badge-year">2024</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="hero-title">
              Kelajagingni{' '}
              <span className="hero-title-accent">
                IT
                <svg
                  className="hero-title-underline"
                  viewBox="0 0 132 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 11.5C31 4.5 76 2.8 128 7.5"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              bilan yarat!
            </motion.h1>

            <motion.p variants={itemVariants} className="hero-description">
              Teens IT School bilan zamonaviy texnologiyalar olamiga qadam
              qo‘y. Robototexnika, sun’iy intellekt va dasturlash orqali
              kelajak kasblarini o‘rgan!
            </motion.p>

            <motion.div variants={itemVariants} className="hero-actions">
              <a href="#courses" className="btn btn-primary btn-lg">
                Kurslarni ko‘rish
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={() => openEnrollment()}
              >
                <Sparkles size={17} aria-hidden="true" />
                Kursga yozilish
              </button>
            </motion.div>

            <motion.dl variants={itemVariants} className="hero-stats">
              <div>
                <dd>2024</dd>
                <dt>Tashkil topgan</dt>
              </div>
              <div>
                <dd>3</dd>
                <dt>Ta’lim yo‘nalishi</dt>
              </div>
              <div>
                <dd>5</dd>
                <dt>Ustozlar</dt>
              </div>
              <div className="hero-stat-cta">
                <span className="hero-stat-icon" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
                <span>
                  <strong>Novza</strong>
                  <small>bekati yonida</small>
                </span>
              </div>
            </motion.dl>
          </div>

          <motion.div variants={artVariants} className="hero-art">
            <HeroVisual />
          </motion.div>
        </motion.div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Pastga suring — biz haqimizda">
        <span className="scroll-cue-mouse" aria-hidden="true">
          <span />
        </span>
        <span>Pastga suring</span>
      </a>
    </section>
  )
}
