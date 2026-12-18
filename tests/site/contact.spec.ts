/**
 * Contact page and the shared form (Prompt.md §7 "Inquiry form first", §11 demo mode).
 */
import { expect, test } from '@playwright/test'
import { ready, url } from '../starter/helpers'

test('the inquiry form is the first content after the page heading', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const order = await page.evaluate(() => [...document.querySelectorAll('#main > section')].map((s) => s.querySelector('h1, h2')?.id))
  expect(order[0]).toBe('yhteys-title')
  expect(order[1]).toBe('lomake')
})

test('?aihe= preselects the topic and the membership topic asks for the address', async ({ page }) => {
  await page.goto(url('/yhteystiedot?aihe=jasenyys'))
  await ready(page)
  await expect(page.locator('input[name="aihe"][value="jasenyys"]')).toBeChecked()
  await expect(page.locator('input[name="address"]')).toBeVisible()
  await expect(page.locator('textarea[name="message"]')).toHaveCount(0)
})

test('the demo form validates, then says nothing was sent – and nothing leaves the site', async ({ page }) => {
  await page.goto(url('/jaseneksi'))
  await ready(page)
  const origin = new URL(page.url()).origin
  const form = page.locator('form[data-form="contact"]')
  await form.locator('button[type="submit"]').click()
  await expect(page.locator('[data-error-summary]')).toBeVisible()
  await form.locator('input[name="name"]').fill('Testi Uimari')
  await form.locator('input[name="email"]').fill('testi@example.com')
  await form.locator('input[name="address"]').fill('Testikatu 1, 83500 Outokumpu')
  await page.waitForTimeout(1600)
  const sent: string[] = []
  page.on('request', (r) => {
    if (new URL(r.url()).origin !== origin || r.method() !== 'GET') sent.push(`${r.method()} ${r.url()}`)
  })
  await form.locator('button[type="submit"]').click()
  await expect(page.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(sent).toEqual([])
})
