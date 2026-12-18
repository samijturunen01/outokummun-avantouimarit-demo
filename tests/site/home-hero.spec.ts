/**
 * Home hero (Prompt.md §4 "Choosing the hero composition", §5 signature moment): the H1, the lead,
 * the primary CTA and the three work thumbnails of the full-bleed hybrid are fully visible in the
 * first screen at the Prompt's sizes, above the phone call bar – also while the intro plays.
 */
import { expect, test, type Page } from '@playwright/test'
import { ready, url } from '../starter/helpers'

const VIEWPORTS = [
  { width: 1366, height: 768 },
  { width: 1280, height: 720 },
  { width: 1920, height: 1080 },
  { width: 1024, height: 768 },
  { width: 390, height: 844 },
  { width: 360, height: 740 },
]

async function firstScreenProblems(page: Page) {
  return page.evaluate(() => {
    const vh = window.innerHeight
    const bar = document.querySelector('[data-call-bar]')
    const barTop = bar && getComputedStyle(bar).display !== 'none' ? bar.getBoundingClientRect().top : vh
    const limit = Math.min(vh, barTop)
    const hero = document.querySelector('[data-hero]')!
    const targets: Array<[string, Element | null]> = [
      ['h1', hero.querySelector('h1')],
      ['lead', hero.querySelector('h1 + p')],
      ['primary cta', hero.querySelector('a.btn-hehku')],
      ...[...hero.querySelectorAll('ul li a')].map((a, i) => [`thumbnail ${i + 1}`, a] as [string, Element]),
    ]
    const problems: string[] = []
    for (const [name, el] of targets) {
      if (!el) {
        problems.push(`${name} missing`)
        continue
      }
      const r = el.getBoundingClientRect()
      if (r.top < 0 || r.bottom > limit + 0.5 || r.left < 0 || r.right > window.innerWidth + 0.5) problems.push(`${name} outside the first screen (${Math.round(r.top)}–${Math.round(r.bottom)} / ${Math.round(limit)})`)
    }
    return problems
  })
}

test.describe('home hero', () => {
  for (const vp of VIEWPORTS) {
    test(`content and thumbnails in the first screen at ${vp.width}×${vp.height}`, async ({ page }) => {
      await page.setViewportSize(vp)
      await page.goto(url('/'))
      // Measured immediately (intro running) and after it has ended: the moment never moves content.
      expect(await firstScreenProblems(page)).toEqual([])
      await ready(page)
      await page.waitForFunction(() => !document.documentElement.classList.contains('intro'), undefined, { timeout: 5000 })
      expect(await firstScreenProblems(page)).toEqual([])
    })
  }

  test('the signature moment plays on a fresh load and ends by itself', async ({ page }) => {
    await page.goto(url('/'))
    await expect(page.locator('html')).toHaveClass(/intro/)
    await expect(page.locator('#hero-title')).toBeVisible()
    await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 4000 })
  })
})
