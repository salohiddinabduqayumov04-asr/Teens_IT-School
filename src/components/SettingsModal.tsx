import {
  Check,
  Globe2,
  Layers2,
  Moon,
  Palette,
  RotateCcw,
  Settings2,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react'
import {
  useSettings,
  type Design,
  type Theme,
} from '../contexts/SettingsContext'
import { Modal } from './ui/Modal'

const THEMES: { id: Theme; label: string; description: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Light Mode', description: 'Yorug‘ ko‘rinish', icon: Sun },
  { id: 'dark', label: 'Dark Mode', description: 'Tungi ko‘rinish', icon: Moon },
]

const DESIGNS: { id: Design; label: string; description: string }[] = [
  { id: 'classic', label: 'Classic', description: 'Toza va minimalistik' },
  { id: 'glass', label: 'Liquid Glass', description: 'Shaffof va premium' },
]

export function SettingsModal() {
  const {
    theme,
    design,
    animations,
    isSettingsOpen,
    closeSettings,
    setTheme,
    setDesign,
    setAnimations,
    resetSettings,
  } = useSettings()

  return (
    <Modal
      open={isSettingsOpen}
      onClose={closeSettings}
      titleId="settings-title"
      size="lg"
      className="settings-modal"
    >
      <header className="settings-header">
        <span className="settings-header-icon" aria-hidden="true">
          <Settings2 size={22} />
        </span>
        <div>
          <p className="settings-kicker">Sozlamalar</p>
          <h2 id="settings-title" className="settings-title">
            Sayt ko‘rinishini sozlang
          </h2>
          <p className="settings-subtitle">
            O‘zgarishlar darhol qo‘llaniladi va qurilmangizda saqlanadi.
          </p>
        </div>
      </header>

      <div className="settings-content">
        <section className="settings-section" aria-labelledby="settings-theme">
          <div className="settings-section-heading">
            <h3 id="settings-theme">
              <Sun size={16} aria-hidden="true" />
              Rang rejimi
            </h3>
            <span>Light / Dark</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {THEMES.map((option) => {
              const Icon = option.icon
              const active = theme === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`settings-theme-card ${active ? 'is-active' : ''}`}
                  onClick={() => setTheme(option.id)}
                  aria-pressed={active}
                >
                  <span
                    className={`settings-theme-preview settings-theme-preview--${option.id}`}
                    aria-hidden="true"
                  >
                    <span className="preview-nav" />
                    <span className="preview-line preview-line--wide" />
                    <span className="preview-line" />
                    <span className="preview-pill" />
                  </span>
                  <span className="settings-option-label">
                    <span>
                      <Icon size={16} aria-hidden="true" />
                      {option.label}
                    </span>
                    <span className="settings-option-description">
                      {option.description}
                    </span>
                  </span>
                  <span className={`settings-check ${active ? 'is-visible' : ''}`}>
                    <Check size={13} aria-hidden="true" />
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        <section className="settings-section" aria-labelledby="settings-design">
          <div className="settings-section-heading">
            <h3 id="settings-design">
              <Layers2 size={16} aria-hidden="true" />
              Dizayn rejimi
            </h3>
            <span>2 ta uslub</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {DESIGNS.map((option) => {
              const active = design === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`settings-design-card ${active ? 'is-active' : ''}`}
                  onClick={() => setDesign(option.id)}
                  aria-pressed={active}
                >
                  <span
                    className={`design-preview design-preview--${option.id}`}
                    aria-hidden="true"
                  >
                    {option.id === 'glass' ? (
                      <>
                        <span className="design-preview-orb design-preview-orb--one" />
                        <span className="design-preview-orb design-preview-orb--two" />
                        <span className="design-preview-glass">
                          <span />
                          <span />
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="design-preview-bar" />
                        <span className="design-preview-title" />
                        <span className="design-preview-copy" />
                        <span className="design-preview-button" />
                      </>
                    )}
                  </span>
                  <span className="design-option-meta">
                    <span className="design-option-name">
                      {option.id === 'glass' ? (
                        <Sparkles size={15} aria-hidden="true" />
                      ) : (
                        <Palette size={15} aria-hidden="true" />
                      )}
                      {option.label}
                    </span>
                    <span className="settings-option-description">
                      {option.description}
                    </span>
                  </span>
                  <span className={`settings-check ${active ? 'is-visible' : ''}`}>
                    <Check size={13} aria-hidden="true" />
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        <section className="settings-section settings-section--rows" aria-labelledby="settings-more">
          <div className="settings-section-heading">
            <h3 id="settings-more">
              <Zap size={16} aria-hidden="true" />
              Qo‘shimcha
            </h3>
          </div>

          <div className="settings-row">
            <span className="settings-row-icon" aria-hidden="true">
              <Sparkles size={17} />
            </span>
            <span className="settings-row-copy">
              <span className="settings-row-title">Animatsiyalar</span>
              <span className="settings-row-description">
                Scroll, hover va o‘tish effektlari
              </span>
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={animations}
              aria-label="Animatsiyalarni yoqish yoki o‘chirish"
              className={`settings-switch ${animations ? 'is-on' : ''}`}
              onClick={() => setAnimations(!animations)}
            >
              <span />
            </button>
          </div>

          <div className="settings-row">
            <span className="settings-row-icon" aria-hidden="true">
              <Globe2 size={17} />
            </span>
            <span className="settings-row-copy">
              <span className="settings-row-title">Til</span>
              <span className="settings-row-description">
                Sayt interfeysi tili
              </span>
            </span>
            <span className="settings-language">
              O‘zbek tili
              <Check size={13} aria-hidden="true" />
            </span>
          </div>
        </section>

        <div className="settings-footer">
          <p>Barcha tanlovlar avtomatik saqlanadi.</p>
          <button type="button" className="settings-reset" onClick={resetSettings}>
            <RotateCcw size={14} aria-hidden="true" />
            Standart holat
          </button>
        </div>
      </div>
    </Modal>
  )
}
