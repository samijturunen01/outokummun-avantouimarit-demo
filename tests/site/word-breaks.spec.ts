/**
 * Word breaks (Prompt.md §4 "Word breaks"): no word in display text – headings, buttons, labels,
 * navigation, key figures – may have its letters on two lines at the Prompt's widths.
 * Breaking after a compound word's own hyphen is allowed.
 */
import { expect, test } from '@playwright/test'
import { pages, ready, url } from '../starter/helpers'

const WIDTHS = [320, 360, 390, 768, 1024, 1366]
const DISPLAY = 'h1, h2, h3, .btn, .eyebrow, [data-nav-link], dt, .font-display, label, legend, summary, [role="tab"], [data-week-schedule] p'

test('no display word is split across two lines', async ({ page }) => {
  test.setTimeout(240_000)
  const problems: string[] = []
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of pages) {
      await page.goto(url(route.path))
      await ready(page)
      const broken = await page.evaluate((selector) => {
        const out: string[] = []
        for (const el of document.querySelectorAll<HTMLElement>(selector)) {
          if ((!el.offsetParent && getComputedStyle(el).position !== 'fixed') || el.closest('.sr-only')) continue
          // Clipped or overflowing text counts too (a word that does not fit its box).
          if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1) out.push(`overflow: ${el.textContent?.trim().slice(0, 40)}`)
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const text = node.textContent ?? ''
            const re = /[^\s\u00a0–-]+-?/g
            for (let m = re.exec(text); m; m = re.exec(text)) {
              const range = document.createRange()
              range.setStart(node, m.index)
              range.setEnd(node, m.index + m[0].replace(/-$/, '').length)
              const tops = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)))
              if (tops.size > 1) out.push(m[0])
            }
          }
        }
        return out
      }, DISPLAY)
      for (const word of broken) problems.push(`${route.path} @${width}: "${word}"`)
    }
  }
  expect(problems).toEqual([])
})
