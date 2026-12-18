/**
 * "Saunalta avantoon" tab selector (Prompt.md §9): every tab keeps the content area at the same
 * height – selecting by click or keyboard never moves the page below – and hovering a tab does not
 * change the content (it is not a service list).
 */
import { expect, test } from '@playwright/test'
import { ready, url } from '../starter/helpers'

for (const vp of [
  { width: 1366, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`selecting any tab keeps the page below in place at ${vp.width} px`, async ({ page }) => {
    await page.setViewportSize(vp)
    await page.goto(url('/avantosauna'))
    await ready(page)
    const tabs = page.locator('[data-sauna-route] [role="tab"]')
    const below = page.locator('#kausi-title')
    const count = await tabs.count()
    expect(count).toBe(5)
    await tabs.first().scrollIntoViewIfNeeded()
    const start = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
    for (let i = 0; i < count; i++) {
      await tabs.nth(i).click()
      await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
      const top = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
      expect(Math.abs(top - start)).toBeLessThanOrEqual(1)
    }
    // Keyboard: arrows and Home/End move the selection, still without moving the page.
    await tabs.nth(count - 1).focus()
    await page.keyboard.press('Home')
    await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
    await page.keyboard.press('ArrowRight')
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
    await page.keyboard.press('End')
    await expect(tabs.nth(count - 1)).toHaveAttribute('aria-selected', 'true')
    const end = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
    expect(Math.abs(end - start)).toBeLessThanOrEqual(1)
  })
}

test('hovering a tab does not change the content', async ({ page, isMobile }) => {
  test.skip(isMobile, 'mouse only')
  await page.goto(url('/avantosauna'))
  await ready(page)
  const tabs = page.locator('[data-sauna-route] [role="tab"]')
  await tabs.nth(2).hover()
  await page.waitForTimeout(250)
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await expect(page.locator('[data-sauna-route] [role="tabpanel"]:not([inert])')).toHaveCount(1)
  await expect(page.locator('[data-sauna-route] [role="tabpanel"]:not([inert]) h3')).toContainText('pukuhuoneet')
})
