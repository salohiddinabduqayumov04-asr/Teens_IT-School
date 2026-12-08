import {
  ArrowUpRight,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { Logo } from '../components/ui/Logo'
import { useEnrollment } from '../contexts/EnrollmentContext'
import { BRAND, COURSES, PRICE_LABEL } from '../data/site'

export function Footer() {
  const { openEnrollment } = useEnrollment()

  return (
    <footer className="site-footer">
      <span className="footer-glow" aria-hidden="true" />
      <span className="footer-watermark" aria-hidden="true">
        TEENS
      </span>

      <div className="container-px relative z-10">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" aria-label="Teens IT School — bosh sahifa">
              <Logo />
            </a>
            <p>
              {BRAND.founded}-yilda tashkil topgan zamonaviy IT ta’lim markazi.
              Yosh avlodga robototexnika, sun’iy intellekt va dasturlashni
              o‘rgatamiz.
            </p>
            <div className="footer-socials">
              <a
                href={BRAND.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Teens IT School Telegram"
              >
                <Send size={17} aria-hidden="true" />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Teens IT School Instagram"
              >
                <Instagram size={17} aria-hidden="true" />
              </a>
              <a href={`tel:${BRAND.phoneRaw}`} aria-label="Teens IT School telefon raqami">
                <Phone size={17} aria-hidden="true" />
              </a>
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Teens IT School WhatsApp"
              >
                <MessageCircle size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav className="footer-column" aria-label="Sayt bo‘limlari">
            <h3>Sayt</h3>
            <a href="#about">Haqida</a>
            <a href="#courses">Kurslar</a>
            <a href="#teachers">Ustozlar</a>
            <a href="#contact">Aloqa</a>
          </nav>

          <div className="footer-column">
            <h3>Kurslar</h3>
            {COURSES.map((course) => (
              <button
                key={course.id}
                type="button"
                className="footer-course-link"
                onClick={() => openEnrollment(course.id)}
              >
                {course.name}
                <ArrowUpRight size={13} aria-hidden="true" />
              </button>
            ))}
            <span className="footer-price">{PRICE_LABEL}</span>
          </div>

          <div className="footer-column footer-contact">
            <h3>Aloqa</h3>
            <a href={`tel:${BRAND.phoneRaw}`}>
              <Phone size={15} aria-hidden="true" />
              {BRAND.phone}
            </a>
            <a
              href={BRAND.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Send size={15} aria-hidden="true" />
              {BRAND.telegram}
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={15} aria-hidden="true" />
              {BRAND.instagram}
            </a>
            <a href={BRAND.mapsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={15} aria-hidden="true" />
              Novza bekati yonida, Toshkent
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024–2026 Teens IT School. Barcha huquqlar himoyalangan.</p>
          <span className="footer-bottom-note">
            <span aria-hidden="true" />
            Toshkent, O‘zbekiston
          </span>
        </div>
      </div>
    </footer>
  )
}
