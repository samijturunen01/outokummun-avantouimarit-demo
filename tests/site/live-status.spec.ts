/**
 * Live swim status (Prompt.md §7): computed in the browser in Finnish time, whatever the visitor's
 * own time zone, from the same data as the visible schedule.
 */
import { expect, test } from '@playwright/test'
import { ready, url } from '../starter/helpers'

test.use({ timezoneId: 'America/New_York' })

test('shows the members’ turn on sunday 17.30 Finnish time for a visitor in New York', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-20T17:30:00+02:00'))
  await page.goto(url('/kokeile-avantoa'))
  await ready(page)
  await expect(page.locator('[data-live-status="members"]').first()).toContainText('Nyt jäsenvuoro')
})

test('names the next evening on a friday', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-18T12:00:00+02:00'))
  await page.goto(url('/'))
  await ready(page)
  await expect(page.locator('[data-hero] [data-live-status]')).toContainText('Seuraava uinti-ilta sunnuntaina klo 17–21')
})

test('the prerendered HTML contains no status (it cannot know the visitor’s moment)', async ({ request }) => {
  const html = await (await request.get(url('/'))).text()
  expect(html).not.toContain('Seuraava uinti-ilta')
  expect(html).not.toContain('Avanto auki nyt')
})
