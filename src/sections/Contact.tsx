import {
  ArrowUpRight,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { BRAND } from '../data/site'

const CONTACTS = [
  {
    id: 'phone',
    label: 'Telefon',
    value: BRAND.phone,
    hint: 'Qo‘ng‘iroq qilish uchun bosing',
    icon: Phone,
    href: `tel:${BRAND.phoneRaw}`,
    external: false,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    value: BRAND.telegram,
    hint: 'Telegram kanalimiz',
    icon: Send,
    href: BRAND.telegramUrl,
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: BRAND.instagram,
    hint: 'Yangiliklar va kontent',
    icon: Instagram,
    href: BRAND.instagramUrl,
    external: true,
  },
  {
    id: 'address',
    label: 'Manzil',
    value: 'Novza bekati yonida',
    hint: 'Toshkent shahri',
    icon: MapPin,
    href: BRAND.mapsUrl,
    external: true,
  },
]

export function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container-px">
        <SectionHeading
          eyebrow="Aloqa"
          title="Biz bilan bog‘laning"
          description="Savollaringiz bormi? Qo‘ng‘iroq qiling, ijtimoiy tarmoqlar orqali yozing yoki Novza bekati yonidagi markazimizga tashrif buyuring."
          align="center"
        />

        <div className="contact-layout">
          <Reveal delay={0.08} className="contact-left">
            <div className="contact-grid">
              {CONTACTS.map((contact) => {
                const Icon = contact.icon
                return (
                  <a
                    key={contact.id}
                    href={contact.href}
                    className="surface-card contact-card"
                    {...(contact.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <span className="contact-card-icon" aria-hidden="true">
                      <Icon size={19} />
                    </span>
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="contact-card-arrow"
                    />
                    <span className="contact-card-label">{contact.label}</span>
                    <strong className="contact-card-value">{contact.value}</strong>
                    <span className="contact-card-hint">{contact.hint}</span>
                  </a>
                )
              })}
            </div>

            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-whatsapp"
            >
              <span className="contact-whatsapp-icon" aria-hidden="true">
                <MessageCircle size={20} />
              </span>
              <span>
                <strong>WhatsApp orqali yozish</strong>
                <small>Savolingizni yozib qoldiring — +998 97 303 70 70</small>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>

            <div className="contact-note">
              <span className="contact-note-dot" aria-hidden="true" />
              Toshkent shahri, Novza bekati atrofida
            </div>
          </Reveal>

          <Reveal delay={0.14} className="contact-map-wrap">
            <div className="surface-card contact-map">
              <div className="contact-map-frame">
                <iframe
                  title="Teens IT School — Novza bekati atrofi xaritasi"
                  src={BRAND.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="contact-map-footer">
                <span className="contact-map-pin" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong>Novza bekati yonida</strong>
                  <span>Xarita bekati atrofini ko‘rsatadi</span>
                </div>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Xaritada ochish
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
