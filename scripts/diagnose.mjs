import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
await page.addInitScript(() => {
  window.__waOpens = []
  window.open = (url) => { window.__waOpens.push(String(url)); return null }
})
await page.goto('http://localhost:4173', { waitUntil: 'networkidle' })
await page.waitForTimeout(1600)
console.log('H1 innerText:', JSON.stringify(await page.locator('h1').innerText()))
console.log('H1 textContent:', JSON.stringify(await page.locator('h1').textContent()))
console.log('H1 normalized:', JSON.stringify((await page.locator('h1').innerText()).replace(/\s+/g, ' ').trim()))
await page.locator('.course-card').first().getByRole('button', { name: 'Kursga yozilish' }).click()
await page.waitForTimeout(400)
await page.locator('#firstName').fill('Aziz')
await page.locator('#lastName').fill('Karimov')
await page.locator('#phone').fill('901234567')
console.log('phone input:', JSON.stringify(await page.locator('#phone').inputValue()))
await page.locator('#message').fill('Test xabar')
await page.getByRole('button', { name: 'Arizani yuborish' }).click()
await page.waitForTimeout(700)
console.log('summary:', JSON.stringify(await page.locator('.success-summary').innerText()))
console.log('wa url:', (await page.evaluate(() => window.__waOpens?.[0]))?.slice(0, 250))
console.log('modal before close count:', await page.locator('.modal-panel').count())
await page.getByRole('button', { name: 'Yopish', exact: true }).click()
for (const ms of [0, 50, 100, 200, 300, 500, 1000]) {
  if (ms) await page.waitForTimeout(ms)
  console.log(`after +${ms}ms count:`, await page.locator('.modal-panel').count(), 'visible dialogs:', await page.locator('[role=dialog]').count())
}
console.log('body overflow:', await page.evaluate(() => document.body.style.overflow))
await browser.close()
