import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Instagram,
  Menu,
  Phone,
  Send,
  Settings2,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useEnrollment } from '../contexts/EnrollmentContext'
import { useSettings } from '../contexts/SettingsContext'
import { BRAND, NAV_LINKS, PRICE_LABEL } from '../data/site'
import { useActiveSection, useScrollState } from '../hooks/useScrollState'
import { Logo } from './ui/Logo'

export function Navbar() {
  const { scrolled } = useScrollState(20)
  const activeSection = useActiveSection(['about', 'courses', 'contact'])
  const { openSettings, animations } = useSettings()
  const { openEnrollment } = useEnrollment()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return

    const body = document.body
    const previousOverflow = body.style.overflow
    body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const media = window.matchMedia('(min-width: 768px)')
    const handleMediaChange = () => {
      if (media.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    media.addEventListener('change', handleMediaChange)

    return () => {
      body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      media.removeEventListener('change', handleMediaChange)
    }
  }, [menuOpen])

  const handleSettings = () => {
    setMenuOpen(false)
    openSettings()
  }

  const handleEnroll = () => {
    setMenuOpen(false)
    window.requestAnimationFrame(() => openEnrollment())
  }

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}
    >
      <div className="container-px">
        <nav className="navbar" aria-label="Asosiy navigatsiya">
          <a
            href="#home"
            className="nav-brand"
            aria-label="Teens IT School — bosh sahifa"
            onClick={() => setMenuOpen(false)}
          >
            <Logo />
          </a>

          <div className="nav-links">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'location' : undefined}
                >
                  {active && animations ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span>{link.label}</span>
                </a>
              )
            })}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="settings-button"
              onClick={handleSettings}
              aria-label="Sozlamalarni ochish"
              aria-haspopup="dialog"
            >
              <Settings2 size={19} aria-hidden="true" />
              <span className="settings-tooltip" aria-hidden="true">
                Sozlamalar
              </span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X size={21} aria-hidden="true" />
              ) : (
                <Menu size={21} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={animations ? { opacity: 0, y: -14 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu-inner">
              <p className="mobile-menu-label">Navigatsiya</p>
              <div className="mobile-menu-links">
                {NAV_LINKS.map((link, index) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`mobile-menu-link ${activeSection === link.id ? 'is-active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="mobile-menu-index">
                      0{index + 1}
                    </span>
                    <span>{link.label}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                ))}
              </div>

              <button type="button" className="btn btn-primary mobile-menu-cta" onClick={handleEnroll}>
                Kursga yozilish
                <span className="mobile-menu-price">{PRICE_LABEL}</span>
              </button>

              <div className="mobile-menu-contact">
                <a href={`tel:${BRAND.phoneRaw}`} aria-label="Qo'ng'iroq qilish">
                  <Phone size={16} aria-hidden="true" />
                  {BRAND.phone}
                </a>
                <div>
                  <a
                    href={BRAND.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Telegram"
                  >
                    <Send size={16} aria-hidden="true" />
                    Telegram
                  </a>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <Instagram size={16} aria-hidden="true" />
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
