import { GraduationCap } from 'lucide-react'
import { Avatar } from '../components/ui/Avatar'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TEACHERS } from '../data/site'

export function Teachers() {
  return (
    <section id="teachers" className="section teachers-section">
      <div className="section-orb section-orb--left" aria-hidden="true" />
      <div className="container-px">
        <SectionHeading
          eyebrow="Teens IT School jamoasi"
          title="Bizning ustozlarimiz"
          description="Har bir ustoz o‘z yo‘nalishida bilim va amaliy ko‘nikmalarini yosh avlod bilan bo‘lishadi. Birgalikda kelajak kasblarini o‘rganamiz."
          align="center"
        />

        <div className="teachers-grid">
          {TEACHERS.map((teacher, index) => (
            <Reveal key={teacher.id} delay={0.05 + index * 0.06} className="teacher-reveal">
              <article className="surface-card teacher-card">
                <span className="teacher-card-glow" aria-hidden="true" />
                <span className="teacher-card-number" aria-hidden="true">
                  0{index + 1}
                </span>

                <div className="teacher-card-avatar">
                  <Avatar teacher={teacher} size="lg" />
                </div>

                <h3 className="teacher-name">{teacher.name}</h3>
                <p className="teacher-role">{teacher.role}</p>
                <p className="teacher-bio">{teacher.bio}</p>

                <div className="teacher-card-footer">
                  <GraduationCap size={14} aria-hidden="true" />
                  Teens IT School
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
