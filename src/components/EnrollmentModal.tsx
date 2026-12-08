import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useEnrollment } from '../contexts/EnrollmentContext'
import {
  COURSES,
  PRICE_LABEL,
  getCourse,
  type CourseId,
} from '../data/site'
import {
  buildWhatsAppUrl,
  formatPhoneInput,
  getPhoneDigits,
  isValidUzbekPhone,
} from '../lib/whatsapp'
import { Modal } from './ui/Modal'

type FieldName = 'firstName' | 'lastName' | 'phone' | 'course' | 'message'
type Errors = Partial<Record<FieldName, string>>
type Status = 'form' | 'success'

interface FormState {
  firstName: string
  lastName: string
  phone: string
  course: string
  message: string
}

interface Summary {
  url: string
  fullName: string
  phone: string
  courseName: string
}

const EMPTY_FORM: FormState = {
  firstName: '',
  lastName: '',
  phone: '',
  course: '',
  message: '',
}

const NAME_PATTERN = /^[\p{L}\s'’ʻ-]+$/u

function validateField(field: FieldName, form: FormState): string | undefined {
  if (field === 'firstName' || field === 'lastName') {
    const label = field === 'firstName' ? 'Ism' : 'Familiya'
    const value = form[field].trim()
    if (!value) return `${label}ni kiriting.`
    if (value.length < 2) return `${label} kamida 2 ta harfdan iborat bo‘lishi kerak.`
    if (!NAME_PATTERN.test(value)) return `${label} faqat harflardan iborat bo‘lishi kerak.`
    return undefined
  }

  if (field === 'phone') {
    if (getPhoneDigits(form.phone).length === 0) return 'Telefon raqamini kiriting.'
    if (!isValidUzbekPhone(form.phone)) {
      return 'To‘liq raqamni kiriting: +998 XX XXX XX XX.'
    }
    return undefined
  }

  if (field === 'course') {
    if (!form.course || !getCourse(form.course as CourseId)) {
      return 'Kursni tanlang.'
    }
    return undefined
  }

  if (form.message.length > 500) return 'Xabar 500 ta belgidan oshmasligi kerak.'
  return undefined
}

export function EnrollmentModal() {
  const { isOpen, preselectedCourse, closeEnrollment } = useEnrollment()
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('form')
  const [showBanner, setShowBanner] = useState(false)
  const [summary, setSummary] = useState<Summary | null>(null)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    setForm({
      ...EMPTY_FORM,
      course: preselectedCourse ?? '',
    })
    setErrors({})
    setStatus('form')
    setShowBanner(false)
    setSummary(null)
  }, [isOpen, preselectedCourse])

  useEffect(() => {
    if (status === 'success') {
      window.setTimeout(() => successRef.current?.focus(), 60)
    }
  }, [status])

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
    if (showBanner) setShowBanner(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: Errors = {}
    const fields: FieldName[] = ['firstName', 'lastName', 'phone', 'course', 'message']
    for (const field of fields) {
      const error = validateField(field, form)
      if (error) nextErrors[field] = error
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setShowBanner(true)
      const firstInvalid = fields.find((field) => nextErrors[field])
      window.requestAnimationFrame(() => {
        if (firstInvalid) document.getElementById(firstInvalid)?.focus()
      })
      return
    }

    const course = getCourse(form.course as CourseId)
    if (!course) return

    const phone = formatPhoneInput(form.phone)
    const payload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      phone,
      course,
      message: form.message,
    }
    const url = buildWhatsAppUrl(payload)

    window.open(url, '_blank', 'noopener,noreferrer')

    setSummary({
      url,
      fullName: `${payload.firstName} ${payload.lastName}`,
      phone,
      courseName: course.name,
    })
    setStatus('success')
    setShowBanner(false)
  }

  const fieldClass = (field: FieldName) =>
    `field-input ${errors[field] ? 'is-invalid' : ''}`

  return (
    <Modal
      open={isOpen}
      onClose={closeEnrollment}
      titleId="enroll-title"
      size="lg"
      className="enroll-modal"
    >
      <header className="enroll-header">
        <span className="enroll-header-icon" aria-hidden="true">
          <GraduationCap size={24} />
        </span>
        <div className="min-w-0">
          <p className="enroll-kicker">Kursga yozilish</p>
          <h2 id="enroll-title" className="enroll-title">
            Kelajagingizga birinchi qadam
          </h2>
          <p className="enroll-subtitle">
            Ma’lumotlaringizni qoldiring — arizangiz WhatsApp orqali yuboriladi.
          </p>
        </div>
        <span className="enroll-price">{PRICE_LABEL}</span>
      </header>

      {status === 'success' && summary ? (
        <div
          className="enroll-success"
          ref={successRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
        >
          <div className="success-mark" aria-hidden="true">
            <span className="success-ring success-ring--one" />
            <span className="success-ring success-ring--two" />
            <span className="success-check">
              <CheckCircle2 size={34} strokeWidth={1.8} />
            </span>
          </div>

          <p className="success-kicker">Ariza tayyor</p>
          <h3 className="success-title">WhatsApp’ga o‘ting</h3>
          <p className="success-copy">
            WhatsApp yangi oynada ochildi. Arizangiz yuborilishi uchun tayyor
            xabarni <strong>“Yuborish”</strong> tugmasi bilan tasdiqlang.
          </p>

          <div className="success-summary">
            <div>
              <span>Ism va familiya</span>
              <strong>{summary.fullName}</strong>
            </div>
            <div>
              <span>Telefon</span>
              <strong>{summary.phone}</strong>
            </div>
            <div>
              <span>Kurs</span>
              <strong>{summary.courseName}</strong>
            </div>
            <div>
              <span>Narxi</span>
              <strong>{PRICE_LABEL}</strong>
            </div>
          </div>

          <div className="success-actions">
            <a
              href={summary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full"
            >
              <MessageCircle size={17} aria-hidden="true" />
              WhatsApp’ni ochish
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button type="button" className="btn btn-secondary w-full" onClick={closeEnrollment}>
              <Check size={17} aria-hidden="true" />
              Yopish
            </button>
          </div>

          <p className="success-hint">
            <ShieldCheck size={15} aria-hidden="true" />
            Agar oyna avtomatik ochilmasa, yuqoridagi tugmani bosing. Xabar
            faqat siz tasdiqlaganingizdan keyin yuboriladi.
          </p>
        </div>
      ) : (
        <form className="enroll-form" onSubmit={handleSubmit} noValidate>
          {showBanner ? (
            <div className="form-banner" role="alert">
              <AlertCircle size={17} aria-hidden="true" />
              <span>Iltimos, belgilangan maydonlarni to‘g‘ri to‘ldiring.</span>
            </div>
          ) : null}

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="firstName" className="field-label">
                Ism <span aria-hidden="true">*</span>
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                autoComplete="given-name"
                placeholder="Masalan: Aziz"
                className={fieldClass('firstName')}
                value={form.firstName}
                onChange={(event) => update('firstName', event.target.value)}
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                required
              />
              {errors.firstName ? (
                <p className="form-error" id="firstName-error">
                  <AlertCircle size={13} aria-hidden="true" />
                  {errors.firstName}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="lastName" className="field-label">
                Familiya <span aria-hidden="true">*</span>
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                autoComplete="family-name"
                placeholder="Masalan: Karimov"
                className={fieldClass('lastName')}
                value={form.lastName}
                onChange={(event) => update('lastName', event.target.value)}
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                required
              />
              {errors.lastName ? (
                <p className="form-error" id="lastName-error">
                  <AlertCircle size={13} aria-hidden="true" />
                  {errors.lastName}
                </p>
              ) : null}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="phone" className="field-label">
              Telefon raqami <span aria-hidden="true">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+998 90 123 45 67"
              className={fieldClass('phone')}
              value={form.phone}
              onChange={(event) => update('phone', formatPhoneInput(event.target.value))}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
              required
            />
            {errors.phone ? (
              <p className="form-error" id="phone-error">
                <AlertCircle size={13} aria-hidden="true" />
                {errors.phone}
              </p>
            ) : (
              <p className="field-hint" id="phone-hint">
                Format: +998 XX XXX XX XX
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="course" className="field-label">
              Kursni tanlang <span aria-hidden="true">*</span>
            </label>
            <div className="select-wrap">
              <select
                id="course"
                name="course"
                className={`${fieldClass('course')} field-select`}
                value={form.course}
                onChange={(event) => update('course', event.target.value)}
                aria-invalid={Boolean(errors.course)}
                aria-describedby={errors.course ? 'course-error' : undefined}
                required
              >
                <option value="" disabled>
                  Kursni tanlang
                </option>
                {COURSES.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.name} — {PRICE_LABEL}
                  </option>
                ))}
              </select>
              <ChevronDown size={17} aria-hidden="true" className="select-chevron" />
            </div>
            {errors.course ? (
              <p className="form-error" id="course-error">
                <AlertCircle size={13} aria-hidden="true" />
                {errors.course}
              </p>
            ) : null}
          </div>

          <div className="form-field">
            <div className="field-label-row">
              <label htmlFor="message" className="field-label">
                Qo‘shimcha xabar
              </label>
              <span className="field-optional">Ixtiyoriy</span>
            </div>
            <textarea
              id="message"
              name="message"
              rows={3}
              placeholder="Savolingiz yoki qulay vaqtingizni yozing…"
              className={`${fieldClass('message')} resize-none`}
              value={form.message}
              onChange={(event) => update('message', event.target.value)}
              maxLength={500}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            <div className="field-meta">
              {errors.message ? (
                <p className="form-error" id="message-error">
                  <AlertCircle size={13} aria-hidden="true" />
                  {errors.message}
                </p>
              ) : (
                <span />
              )}
              <span>{form.message.length}/500</span>
            </div>
          </div>

          <button type="submit" className="btn btn-primary enroll-submit">
            <MessageCircle size={18} aria-hidden="true" />
            Arizani yuborish
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>

          <p className="enroll-note">
            <ShieldCheck size={15} aria-hidden="true" />
            Ariza WhatsApp orqali yuboriladi. Yakuniy tasdiqlash uchun xabarni
            o‘zingiz jo‘natasiz.
          </p>
        </form>
      )}
    </Modal>
  )
}
