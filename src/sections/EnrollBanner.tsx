import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  Code2,
  GraduationCap,
  Send,
  Sparkles,
} from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { useEnrollment } from '../contexts/EnrollmentContext'
import { BRAND, PRICE_LABEL } from '../data/site'

const PERKS = ['Robototexnika', 'Sun’iy intellekt', 'Dasturlash']

export function EnrollBanner() {
  const { openEnrollment } = useEnrollment()

  return (
    <section className="enroll-cta-section" aria-labelledby="enroll-cta-title">
      <div className="container-px">
        <Reveal>
          <div className="enroll-cta">
            <div className="enroll-cta-grid" aria-hidden="true" />
            <span className="enroll-cta-orb enroll-cta-orb--one" aria-hidden="true" />
            <span className="enroll-cta-orb enroll-cta-orb--two" aria-hidden="true" />

            <div className="enroll-cta-content">
              <span className="enroll-cta-eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                Yangi boshlanish
              </span>
              <h2 id="enroll-cta-title">
                Kelajagingizni
                <br />
                <span>bugun boshlang</span>
              </h2>
              <p>
                Uchta zamonaviy yo‘nalish, amaliy yondashuv va sizning
                kelajagingiz. Kursga yozilish uchun bir necha daqiqa yetarli.
              </p>

              <div className="enroll-cta-actions">
                <button
                  type="button"
                  className="btn enroll-cta-primary btn-lg"
                  onClick={() => openEnrollment()}
                >
                  Kursga yozilish
                  <ArrowUpRight size={18} aria-hidden="true" />
                </button>
                <a
                  href={BRAND.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn enroll-cta-secondary btn-lg"
                >
                  <Send size={16} aria-hidden="true" />
                  Telegram
                </a>
              </div>

              <ul className="enroll-cta-perks">
                {PERKS.map((perk) => (
                  <li key={perk}>
                    <span aria-hidden="true">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <div className="enroll-cta-visual" aria-hidden="true">
              <div className="cta-orbit">
                <span className="cta-orbit-ring cta-orbit-ring--outer" />
                <span className="cta-orbit-ring cta-orbit-ring--inner" />
                <span className="cta-orbit-center">
                  <GraduationCap size={38} strokeWidth={1.6} />
                </span>
                <span className="cta-orbit-node cta-orbit-node--one">
                  <Bot size={19} />
                </span>
                <span className="cta-orbit-node cta-orbit-node--two">
                  <BrainCircuit size={19} />
                </span>
                <span className="cta-orbit-node cta-orbit-node--three">
                  <Code2 size={19} />
                </span>
              </div>
              <div className="cta-price-card">
                <span>Kurs narxi</span>
                <strong>{PRICE_LABEL}</strong>
              </div>
              <div className="cta-location-card">
                <span className="cta-location-dot" />
                Novza bekati yonida
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
