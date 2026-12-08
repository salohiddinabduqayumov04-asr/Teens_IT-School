export const BRAND = {
  name: 'Teens IT School',
  founded: 2024,
  phone: '+998 97 303 70 70',
  phoneRaw: '+998973037070',
  phoneDigits: '998973037070',
  whatsapp: 'https://wa.me/998973037070',
  telegram: '@teens_it_school',
  telegramUrl: 'https://t.me/teens_it_school',
  instagram: '@teens.it.school',
  instagramUrl: 'https://instagram.com/teens.it.school',
  address: 'Novza bekati yonida, Toshkent shahri',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Novza+metro+bekati+Toshkent',
  mapsEmbed:
    'https://www.google.com/maps?q=Novza%20metro%20bekati%2C%20Toshkent&z=15&hl=uz&output=embed',
}

export const PRICE = 950_000
export const PRICE_LABEL = '950 000 so‘m'

export type CourseId = 'robototexnika' | 'suniy-intellekt' | 'dasturlash'

export interface Course {
  id: CourseId
  index: string
  name: string
  shortName: string
  tag: string
  description: string
  features: string[]
  accent: 'cyan' | 'blue' | 'teal'
}

export const COURSES: Course[] = [
  {
    id: 'robototexnika',
    index: '01',
    name: 'Robototexnika',
    shortName: 'Robototexnika',
    tag: 'Muhandislik',
    description:
      'Robototexnika orqali texnologiyalar olamini o‘rganing. Zamonaviy robotlar va muhandislik bilimlari bilan tanishing.',
    features: ['Muhandislik asoslari', 'Robot yasash', 'Amaliy loyihalar'],
    accent: 'cyan',
  },
  {
    id: 'suniy-intellekt',
    index: '02',
    name: "Sun'iy intellekt",
    shortName: "Sun'iy intellekt",
    tag: 'Intellekt',
    description:
      "Sun'iy intellekt texnologiyalari bilan tanishing va AI imkoniyatlarini o'rganing.",
    features: ['AI asoslari', 'Neyron tarmoqlar', 'Amaliy loyihalar'],
    accent: 'blue',
  },
  {
    id: 'dasturlash',
    index: '03',
    name: 'Dasturlash',
    shortName: 'Dasturlash',
    tag: 'Kod',
    description:
      "Dasturlashni o'rganing, o'z loyihalaringizni yarating va IT olamiga ilk qadamlaringizni qo'ying.",
    features: ['Web asoslari', 'Kod yozish', 'Loyiha yaratish'],
    accent: 'teal',
  },
]

export interface Teacher {
  id: string
  name: string
  role: string
  bio: string
  initials: string
  accent: [string, string]
  icon: 'robot' | 'ai' | 'code' | 'chip' | 'rocket'
}

export const TEACHERS: Teacher[] = [
  {
    id: 'ibrat',
    name: 'Ibrat ustoz',
    role: 'Teens IT School ustozi',
    bio: "Texnologiyalarni amaliy tushuntirishga alohida e'tibor qaratadi.",
    initials: 'IB',
    accent: ['#17213F', '#13C5EE'],
    icon: 'robot',
  },
  {
    id: 'zafar',
    name: 'Zafar ustoz',
    role: 'Teens IT School ustozi',
    bio: "O'quvchilarni izlanishga va mustaqil fikrlashga undaydi.",
    initials: 'ZA',
    accent: ['#0E2A47', '#2F7BFF'],
    icon: 'ai',
  },
  {
    id: 'diyor',
    name: 'Diyor ustoz',
    role: 'Teens IT School ustozi',
    bio: 'Murakkab mavzularni sodda va qiziqarli tarzda yetkazadi.',
    initials: 'DI',
    accent: ['#10172D', '#22D3EE'],
    icon: 'code',
  },
  {
    id: 'hojiakbar',
    name: 'Hojiakbar ustoz',
    role: 'Teens IT School ustozi',
    bio: "Har bir o'quvchining kuchli tomonini yuzaga chiqarishga yordam beradi.",
    initials: 'HO',
    accent: ['#12203B', '#4F8CFF'],
    icon: 'chip',
  },
  {
    id: 'rustam',
    name: 'Rustam ustoz',
    role: 'Teens IT School ustozi',
    bio: 'Amaliy mashg‘ulotlar orqali bilimni mustahkamlashga undaydi.',
    initials: 'RU',
    accent: ['#0B1730', '#2DD4BF'],
    icon: 'rocket',
  },
]

export const NAV_LINKS = [
  { id: 'about', label: 'Haqida' },
  { id: 'courses', label: 'Kurslar' },
  { id: 'contact', label: 'Aloqa' },
] as const

export const TEACHING_DIRECTIONS = [
  {
    title: 'Robototexnika',
    description: 'Muhandislik va robot yasash asoslari.',
    icon: 'robot' as const,
  },
  {
    title: "Sun'iy intellekt",
    description: 'AI texnologiyalari va imkoniyatlari.',
    icon: 'ai' as const,
  },
  {
    title: 'Dasturlash',
    description: 'Kod yozish va loyiha yaratish.',
    icon: 'code' as const,
  },
]

export function formatPrice(value: number) {
  return `${new Intl.NumberFormat('ru-RU').format(value).replace(/\u00A0/g, ' ')} so‘m`
}

export function getCourse(id: CourseId) {
  return COURSES.find((course) => course.id === id)
}
