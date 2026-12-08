import {
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  GraduationCap,
  Rocket,
  Sparkles,
} from 'lucide-react'

const ITEMS = [
  { label: 'Robototexnika', icon: Bot },
  { label: 'Sun’iy intellekt', icon: BrainCircuit },
  { label: 'Dasturlash', icon: Code2 },
  { label: 'Amaliy loyihalar', icon: Rocket },
  { label: 'Zamonaviy texnologiyalar', icon: Cpu },
  { label: 'Kelajak kasblari', icon: GraduationCap },
  { label: 'Yangi avlod uchun', icon: Sparkles },
]

export function TechMarquee() {
  return (
    <section className="tech-strip" aria-label="Teens IT School yo‘nalishlari">
      <div className="tech-strip-label">
        <span aria-hidden="true" />
        Yo‘nalishlar
      </div>
      <div className="marquee-mask">
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <span className="marquee-item" key={`${copy}-${item.label}`}>
                    <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
                    {item.label}
                    <span className="marquee-star" aria-hidden="true">
                      ✦
                    </span>
                  </span>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
