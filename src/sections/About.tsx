import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  Code2,
  Layers,
  Users,
  Wallet,
} from 'lucide-react'
import { Avatar } from '../components/ui/Avatar'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { PRICE_LABEL, TEACHERS, TEACHING_DIRECTIONS } from '../data/site'

const DIRECTION_ICONS = {
  robot: Bot,
  ai: BrainCircuit,
  code: Code2,
} as const

const STATS = [
  { icon: CalendarDays, value: '2024', label: 'Tashkil topgan yil' },
  { icon: Layers, value: '3', label: 'Ta’lim yo‘nalishi' },
  { icon: Users, value: '5', label: 'Ustozlar' },
  { icon: Wallet, value: '950 000', label: 'Kurs narxi (so‘m)' },
]

const POINTS = [
  'Zamonaviy texnologiyalar',
  'Amaliy ko‘nikmalar',
  'Kelajak kasblariga tayyorlov',
]

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container-px">
        <div className="about-layout">
          <div className="about-copy">
            <SectionHeading
              eyebrow="Teens IT School"
              title="Biz haqimizda"
              description="Teens IT School — 2024-yilda tashkil topgan zamonaviy IT ta’lim markazi. Bizning maqsadimiz yosh avlodga zamonaviy texnologiyalarni o‘rgatish, ularning bilim va amaliy ko‘nikmalarini rivojlantirish hamda kelajak kasblariga tayyorlash."
            />

            <Reveal delay={0.1}>
              <div className="about-directions">
                {TEACHING_DIRECTIONS.map((direction) => {
                  const Icon = DIRECTION_ICONS[direction.icon]
                  return (
                    <a
                      key={direction.title}
                      href="#courses"
                      className="direction-item"
                    >
                      <span className="direction-icon" aria-hidden="true">
                        <Icon size={19} />
                      </span>
                      <span className="direction-text">
                        <span className="direction-title">{direction.title}</span>
                        <span className="direction-description">
                          {direction.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="direction-arrow"
                      />
                    </a>
                  )
                })}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="about-points">
                {POINTS.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="about-visual">
            <div className="about-stats">
              {STATS.map((stat) => {
                const Icon = stat.icon
                return (
                  <div className="surface-card about-stat" key={stat.label}>
                    <span className="about-stat-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <strong>{stat.value}</strong>
                    <span className="about-stat-label">{stat.label}</span>
                  </div>
                )
              })}
            </div>

            <div className="surface-card about-mentors">
              <div className="about-mentors-top">
                <div className="avatar-stack" aria-hidden="true">
                  {TEACHERS.map((teacher) => (
                    <Avatar key={teacher.id} teacher={teacher} size="sm" />
                  ))}
                </div>
                <span className="about-mentors-badge">2024</span>
              </div>
              <div className="about-mentors-content">
                <div>
                  <h3>Ustozlar bilan tanishing</h3>
                  <p>
                    Har bir yo‘nalishda bilim va amaliy ko‘nikmalarini yosh
                    avlod bilan bo‘lishadigan ustozlar.
                  </p>
                </div>
                <a href="#teachers" className="about-mentors-link">
                  Batafsil
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="about-mentors-footer">
                <span>
                  <strong>5</strong> ta ustoz
                </span>
                <span className="about-mentors-divider" aria-hidden="true" />
                <span>3 ta yo‘nalish</span>
                <span className="about-mentors-divider" aria-hidden="true" />
                <span>{PRICE_LABEL}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
