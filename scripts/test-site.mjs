import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const baseURL = process.env.BASE_URL || 'http://localhost:4173'
const shots = join(process.cwd(), '.screenshots')
mkdirSync(shots, { recursive: true })

const browser = await chromium.launch()
const errors = []
const results = []

function pass(name, condition, detail = '') {
  results.push({ name, ok: Boolean(condition), detail })
  console.log(`${condition ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

const context = await browser.newContext({
  viewport: { width: 1440, height: 960 },
  deviceScaleFactor: 1,
})
const page = await context.newPage()

page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`console: ${msg.text()}`)
})
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

await page.addInitScript(() => {
  window.__waOpens = []
  window.open = (url) => {
    window.__waOpens.push(String(url))
    return null
  }
})

await page.goto(baseURL, { waitUntil: 'networkidle' })
await page.waitForTimeout(1600)

pass(
  'Hero heading',
  (await page.locator('h1').innerText()).replace(/\s+/g, ' ').trim() ===
    'Kelajagingni IT bilan yarat!',
)
pass('Three course cards', (await page.locator('.course-card').count()) === 3)
pass('Five teacher cards', (await page.locator('.teacher-card').count()) === 5)
pass(
  'All prices are 950 000',
  (await page.getByText('950 000 so‘m').count()) >= 3,
  `${await page.getByText('950 000 so‘m').count()} occurrences`,
)
pass(
  'No horizontal overflow (desktop)',
  await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
  await page.evaluate(() => `${document.documentElement.scrollWidth}/${window.innerWidth}`),
)
pass('Navbar has 3 links', (await page.locator('.nav-links .nav-link').count()) === 3)
pass(
  'Phone link is valid',
  (await page.locator('a[href="tel:+998973037070"]').count()) > 0,
)
pass(
  'Telegram + Instagram links',
  (await page.locator('a[href="https://t.me/teens_it_school"]').count()) > 0 &&
    (await page.locator('a[href="https://instagram.com/teens.it.school"]').count()) > 0,
)
pass(
  'All Telegram links use the new URL',
  await page.locator('a[href*="t.me/"]').evaluateAll((links) =>
    links.length > 0 &&
    links.every((link) => link.getAttribute('href') === 'https://t.me/teens_it_school'),
  ),
)
pass(
  'New logo in navbar and footer',
  (await page.locator('.brand-photo').count()) >= 2 &&
    (await page.locator('.brand-photo').evaluateAll((images) =>
      images.every((image) => image.complete && image.naturalWidth >= 512),
    )),
)
pass(
  'New favicon available',
  (await page.request.get(`${baseURL}/favicon-32.png`)).ok(),
)
pass('Google Maps iframe present', (await page.locator('iframe[title*="Novza"]').count()) === 1)
pass('Footer copyright', (await page.locator('.footer-bottom').innerText()).includes('© 2024–2026 Teens IT School'))

await page.screenshot({ path: join(shots, '01-hero-classic-light.png') })
await page.locator('#about').scrollIntoViewIfNeeded()
await page.waitForTimeout(700)
await page.screenshot({ path: join(shots, '02-about-classic-light.png') })
await page.locator('#courses').scrollIntoViewIfNeeded()
await page.waitForTimeout(700)
await page.screenshot({ path: join(shots, '03-courses-classic-light.png') })
await page.locator('#teachers').scrollIntoViewIfNeeded()
await page.waitForTimeout(700)
await page.screenshot({ path: join(shots, '04-teachers-classic-light.png') })
await page.locator('#contact').scrollIntoViewIfNeeded()
await page.waitForTimeout(1000)
await page.screenshot({ path: join(shots, '05-contact-classic-light.png') })

// Settings — design + theme persistence
await page.getByRole('button', { name: 'Sozlamalarni ochish' }).click()
await page.waitForTimeout(500)
pass('Settings modal opens', await page.locator('#settings-title').isVisible())
await page.screenshot({ path: join(shots, '06-settings-classic-light.png') })

await page.locator('.settings-design-card').filter({ hasText: 'Liquid Glass' }).click()
pass(
  'Liquid Glass applies instantly',
  (await page.locator('html').getAttribute('data-design')) === 'glass',
)
await page.locator('.settings-theme-card').filter({ hasText: 'Dark Mode' }).click()
pass('Dark mode applies instantly', (await page.locator('html').getAttribute('data-theme')) === 'dark')
await page.waitForTimeout(300)
await page.screenshot({ path: join(shots, '07-settings-glass-dark.png') })

const animationsSwitch = page.getByRole('switch')
await animationsSwitch.click()
pass('Animations switch off', (await page.locator('html').getAttribute('data-anim')) === 'off')
await animationsSwitch.click()

await page.locator('.modal-close').click()
await page.waitForTimeout(400)
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(900)
await page.screenshot({ path: join(shots, '08-hero-glass-dark.png') })
await page.locator('#courses').scrollIntoViewIfNeeded()
await page.waitForTimeout(700)
await page.screenshot({ path: join(shots, '09-courses-glass-dark.png') })
await page.locator('#contact').scrollIntoViewIfNeeded()
await page.waitForTimeout(700)
await page.screenshot({ path: join(shots, '10-contact-glass-dark.png') })

await page.reload({ waitUntil: 'networkidle' })
await page.waitForTimeout(1600)
pass(
  'Design choice survives reload',
  (await page.locator('html').getAttribute('data-design')) === 'glass',
)
pass(
  'Theme choice survives reload',
  (await page.locator('html').getAttribute('data-theme')) === 'dark',
)

// Restore classic light for enrollment screenshots
await page.getByRole('button', { name: 'Sozlamalarni ochish' }).click()
await page.waitForTimeout(400)
await page.locator('.settings-design-card').filter({ hasText: 'Classic' }).click()
await page.locator('.settings-theme-card').filter({ hasText: 'Light Mode' }).click()
await page.locator('.modal-close').click()
await page.waitForTimeout(400)

// Enrollment flow
await page.locator('#courses').scrollIntoViewIfNeeded()
await page.waitForTimeout(500)
await page.locator('.course-card').first().getByRole('button', { name: 'Kursga yozilish' }).click()
await page.waitForTimeout(400)
pass('Enrollment modal opens', await page.locator('#enroll-title').isVisible())
pass(
  'Course is preselected',
  (await page.locator('#course').inputValue()) === 'robototexnika',
  await page.locator('#course').inputValue(),
)
await page.screenshot({ path: join(shots, '11-enroll-form.png') })

await page.getByRole('button', { name: 'Arizani yuborish' }).click()
await page.waitForTimeout(300)
pass('Validation errors visible', (await page.locator('.form-error').count()) >= 3)
pass('Error banner visible', await page.locator('.form-banner').isVisible())
await page.screenshot({ path: join(shots, '12-enroll-errors.png') })

await page.locator('#firstName').fill('Aziz')
await page.locator('#lastName').fill('Karimov')
await page.locator('#phone').fill('901234567')
pass(
  'Phone input is formatted',
  (await page.locator('#phone').inputValue()) === '+998 90 123 45 67',
  await page.locator('#phone').inputValue(),
)
await page.locator('#message').fill('Iltimos, dars jadvali haqida ma’lumot bering.')
await page.getByRole('button', { name: 'Arizani yuborish' }).click()
await page.waitForTimeout(700)
pass('Success state visible', await page.locator('.enroll-success').isVisible())

const waUrl = await page.evaluate(() => window.__waOpens?.[0] || '')
const decoded = decodeURIComponent(waUrl.split('text=')[1] || '')
pass('WhatsApp URL uses correct number', waUrl.startsWith('https://wa.me/998973037070?text='), waUrl.slice(0, 52))
pass('WhatsApp message has full name', decoded.includes('Ism: Aziz') && decoded.includes('Familiya: Karimov'))
pass('WhatsApp message has price', decoded.includes('Narxi: 950 000 so‘m'))
pass('WhatsApp message has course', decoded.includes('Kurs: Robototexnika'))
pass(
  'WhatsApp message keeps the formatted phone',
  decoded.includes('Telefon: +998 90 123 45 67'),
  decoded.match(/Telefon: [^\n]+/)?.[0] || 'missing',
)
pass('WhatsApp message is URL-safe encoded', waUrl.includes('%0A') && !waUrl.includes(' '))
await page.screenshot({ path: join(shots, '13-enroll-success.png') })
await page.getByRole('button', { name: 'Yopish', exact: true }).click()
await page.waitForFunction(() => !document.querySelector('.modal-panel'), null, {
  timeout: 2500,
})
pass('Modal closes', (await page.locator('.modal-panel').count()) === 0)

// Active nav / smooth anchors
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(300)
await page.locator('.nav-links').getByRole('link', { name: 'Kurslar' }).click()
await page.waitForFunction(
  () => document.querySelector('.nav-link.is-active')?.textContent?.includes('Kurslar'),
  null,
  { timeout: 3000 },
).catch(() => {})
const activeLink = await page.locator('.nav-link.is-active').innerText().catch(() => '')
pass('Nav active section updates', activeLink.includes('Kurslar'), activeLink)

// Mobile
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
})
const mobilePage = await mobile.newPage()
mobilePage.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`mobile console: ${msg.text()}`)
})
mobilePage.on('pageerror', (error) => errors.push(`mobile pageerror: ${error.message}`))
await mobilePage.goto(baseURL, { waitUntil: 'networkidle' })
await mobilePage.waitForTimeout(1600)
pass(
  'No horizontal overflow (mobile)',
  await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
  await mobilePage.evaluate(() => `${document.documentElement.scrollWidth}/${window.innerWidth}`),
)
await mobilePage.screenshot({ path: join(shots, '14-mobile-hero.png') })
await mobilePage.getByRole('button', { name: 'Menyuni ochish' }).click()
await mobilePage.waitForTimeout(400)
pass('Mobile menu opens', await mobilePage.locator('#mobile-menu').isVisible())
pass('Mobile menu links', (await mobilePage.locator('.mobile-menu-link').count()) === 3)
await mobilePage.screenshot({ path: join(shots, '15-mobile-menu.png') })
await mobilePage.locator('.mobile-menu-link').nth(1).click()
await mobilePage.waitForTimeout(900)
pass(
  'Mobile menu closes on navigation',
  (await mobilePage.locator('#mobile-menu').count()) === 0,
)
await mobilePage.screenshot({ path: join(shots, '16-mobile-courses.png') })

await mobilePage.getByRole('button', { name: 'Sozlamalarni ochish' }).click()
await mobilePage.waitForTimeout(500)
await mobilePage.screenshot({ path: join(shots, '17-mobile-settings.png') })
pass(
  'Settings modal fits mobile',
  await mobilePage.evaluate(() => {
    const modal = document.querySelector('.modal-panel')
    return modal ? modal.getBoundingClientRect().right <= window.innerWidth + 1 : false
  }),
)
await mobilePage.locator('.settings-design-card').filter({ hasText: 'Liquid Glass' }).click()
await mobilePage.locator('.modal-close').click()
await mobilePage.waitForTimeout(500)
await mobilePage.screenshot({ path: join(shots, '18-mobile-glass.png') })

await mobilePage.evaluate(() => window.scrollTo(0, 0))
await mobilePage.waitForTimeout(300)
await mobilePage.locator('.course-card').first().getByRole('button', { name: 'Kursga yozilish' }).click()
await mobilePage.waitForTimeout(400)
pass(
  'Enrollment modal fits mobile',
  await mobilePage.evaluate(() => {
    const modal = document.querySelector('.modal-panel')
    return modal ? modal.getBoundingClientRect().right <= window.innerWidth + 1 : false
  }),
)
await mobilePage.screenshot({ path: join(shots, '19-mobile-enroll.png') })

// Tablet
const tablet = await browser.newContext({ viewport: { width: 820, height: 1180 } })
const tabletPage = await tablet.newPage()
await tabletPage.goto(baseURL, { waitUntil: 'networkidle' })
await tabletPage.waitForTimeout(1500)
pass(
  'No horizontal overflow (tablet)',
  await tabletPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
  await tabletPage.evaluate(() => `${document.documentElement.scrollWidth}/${window.innerWidth}`),
)
await tabletPage.screenshot({ path: join(shots, '20-tablet-hero.png') })

// Errors + summary
const relevantErrors = errors.filter(
  (error) =>
    !error.includes('Failed to load resource') &&
    !error.includes('net::ERR') &&
    !error.toLowerCase().includes('google maps'),
)
pass('No JavaScript console errors', relevantErrors.length === 0, relevantErrors.join(' | ').slice(0, 400))

const failed = results.filter((result) => !result.ok)
console.log(`\n${results.length - failed.length}/${results.length} checks passed.`)
if (errors.length) {
  console.log('\nBrowser console/network errors:')
  for (const error of errors) console.log(' -', error.slice(0, 300))
}
await browser.close()
if (failed.length) process.exit(1)
