import { BRAND, PRICE_LABEL, type Course } from '../data/site'

interface FormPayload {
  firstName: string
  lastName: string
  phone: string
  course: Course
  message?: string
}

export function buildEnrollmentMessage({
  firstName,
  lastName,
  phone,
  course,
  message,
}: FormPayload) {
  return [
    'Assalomu alaykum! Men Teens IT School kursiga yozilmoqchiman.',
    '',
    `Ism: ${firstName}`,
    `Familiya: ${lastName}`,
    `Telefon: ${phone}`,
    `Kurs: ${course.name}`,
    `Narxi: ${PRICE_LABEL}`,
    `Qo'shimcha xabar: ${message?.trim() || '—'}`,
  ].join('\n')
}

export function buildWhatsAppUrl(payload: FormPayload) {
  const text = buildEnrollmentMessage(payload)
  return `${BRAND.whatsapp}?text=${encodeURIComponent(text)}`
}

export function getPhoneDigits(value: string) {
  let digits = value.replace(/\D/g, '')

  // Accept both local (90 123 45 67) and international (+998 90 123 45 67)
  // input without letting the country code leak into the local number.
  if (digits.startsWith('998') && digits.length > 9) {
    digits = digits.slice(3)
  }
  if (digits.length === 10 && digits.startsWith('0')) {
    digits = digits.slice(1)
  }

  return digits
}

export function formatPhoneInput(value: string) {
  const local = getPhoneDigits(value).slice(0, 9)

  if (!local) return ''

  let formatted = '+998'
  if (local.length > 0) formatted += ` ${local.slice(0, 2)}`
  if (local.length > 2) formatted += ` ${local.slice(2, 5)}`
  if (local.length > 5) formatted += ` ${local.slice(5, 7)}`
  if (local.length > 7) formatted += ` ${local.slice(7, 9)}`
  return formatted
}

export function isValidUzbekPhone(value: string) {
  return /^\d{9}$/.test(getPhoneDigits(value))
}
