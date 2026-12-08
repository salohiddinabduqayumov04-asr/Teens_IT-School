import { ArrowUpRight, Check, MessageCircle, Sparkles } from 'lucide-react'
import { CourseArt } from '../components/visuals/CourseArt'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { useEnrollment } from '../contexts/EnrollmentContext'
import { COURSES, PRICE_LABEL } from '../data/site'

export function Courses() {
  const { openEnrollment } = useEnrollment()

  return (
    <section id="courses" className="section courses-section">
      <div className="container-px">
        <div className="courses-heading-row">
          <SectionHeading
            eyebrow="Ta’lim yo‘nalishlari"
            title="Kurslar"
            description="Har bir kurs bir xil narxda — 950 000 so‘m. Sizga mos yo‘nalishni tanlang va kelajak sari birinchi qadamni bugun qo‘ying."
          />
          <Reveal delay={0.1} className="courses-heading-note">
            <span className="courses-note-icon" aria-hidden="true">
              <Sparkles size={17} />
            </span>
            <span>
              3 ta yo‘nalish
              <small>Barchasi uchun yagona narx</small>
            </span>
          </Reveal>
        </div>

        <div className="course-grid">
          {COURSES.map((course, index) => (
            <Reveal key={course.id} delay={index * 0.08} className="course-reveal">
              <article id={`course-${course.id}`} className="surface-card course-card">
                <div className="course-media">
                  <CourseArt variant={course.accent} />
                  <span className="course-index" aria-hidden="true">
                    {course.index}
                  </span>
                  <span className="course-tag">{course.tag}</span>
                </div>

                <div className="course-body">
                  <h3 className="course-title">{course.name}</h3>
                  <p className="course-description">{course.description}</p>

                  <ul className="course-features">
                    {course.features.map((feature) => (
                      <li key={feature}>
                        <span aria-hidden="true">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="course-price-row">
                    <div className="course-price">
                      <span>Kurs narxi</span>
                      <strong>{PRICE_LABEL}</strong>
                    </div>
                    <span className="course-price-note">Barcha yo‘nalishlar uchun</span>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary course-button"
                    onClick={() => openEnrollment(course.id)}
                  >
                    Kursga yozilish
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="courses-footer-note">
            <MessageCircle size={17} aria-hidden="true" />
            <p>
              Savollaringiz bormi? Kurs jadvali va to‘lov shartlari bo‘yicha
              biz bilan bog‘laning.
            </p>
            <a href="#contact">
              Aloqa
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
