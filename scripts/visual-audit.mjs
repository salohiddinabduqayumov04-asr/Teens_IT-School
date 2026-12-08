import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const shots = join(process.cwd(), '.screenshots', 'audit')
mkdirSync(shots, { recursive: true })
const baseURL = process.env.BASE_URL || 'http://localhost:4173'
const browser = await chromium.launch()

async function open(viewport, name) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 })
  const page = await context.newPage()
  await page.goto(baseURL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }))
  console.log(`${name}: overflow ${overflow.scrollWidth}/${overflow.innerWidth}`)
  return { context, page }
}

async function captureSection(page, id, file) {
  await page.locator(`#${id}`).scrollIntoViewIfNeeded()
  await page.waitForTimeout(750)
  await page.screenshot({ path: join(shots, file) })
}

const sizes = [
  [1920, 1080, '1920'],
  [1366, 768, '1366'],
  [1024, 900, '1024'],
  [768, 1024, '768'],
  [430, 932, '430'],
  [360, 800, '360'],
  [320, 700, '320'],
]
for (const [width, height, name] of sizes) {
  const { context, page } = await open({ width, height }, name)
  if (['1024', '768', '360', '320'].includes(name)) {
    await page.screenshot({ path: join(shots, `${name}-hero.png`) })
    await captureSection(page, 'courses', `${name}-courses.png`)
    await captureSection(page, 'contact', `${name}-contact.png`)
  }
  await context.close()
}

// Card / footer checks at 390
const { context: mobileContext, page: mobile } = await open({ width: 390, height: 844 }, '390-footer')
await mobile.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await mobile.waitForTimeout(700)
await mobile.screenshot({ path: join(shots, '390-footer.png') })
await mobileContext.close()

// Tablet settings in dark glass
const { context: tabletContext, page: tablet } = await open({ width: 820, height: 1180 }, '820-settings')
await tablet.getByRole('button', { name: 'Sozlamalarni ochish' }).click()
await tablet.waitForTimeout(400)
await tablet.locator('.settings-design-card').filter({ hasText: 'Liquid Glass' }).click()
await tablet.locator('.settings-theme-card').filter({ hasText: 'Dark Mode' }).click()
await tablet.waitForTimeout(300)
await tablet.screenshot({ path: join(shots, '820-settings-glass-dark.png') })
await tabletContext.close()

await browser.close()
console.log('Visual audit screenshots complete.')
