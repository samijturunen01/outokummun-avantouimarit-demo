/**
 * Subpage header bands (<PageBand>, Prompt.md §4 "Subpage header band") and visible breadcrumbs.
 * Checks only the pages that render [data-page-band] / [data-breadcrumbs]; a site without them
 * passes trivially. Runs in the desktop project only (playwright.config.ts); viewports are set per test.
 *
 *  - The H1, the lead line and the actions are fully visible in the first screen at the Prompt's
 *    sizes, above a fixed [data-call-bar] (sticky call bar) when the site has one.
 *  - A band photo is the page's priority image, never the home hero's photo, and never used by
 *    another page's band (language versions of one page may share it).
 *  - Nothing in a band animates once the page has loaded (the signature moment is home-only).
 *  - Visible breadcrumbs match the BreadcrumbList structured data, ending at the current page.
 */
import { expect, test, type Page } from '@playwright/test'
import { PAGE_VISIT_LIMIT_MS, timeoutForPageVisits } from '../../src/config/e2e-timeouts'
import { homePathFor, routeLocale } from '../../src/core/routing/routes'
import { pages, ready, site, url } from './helpers'

const VIEWPORTS = [
  { width: 1366, height: 768 },
  { width: 1280, height: 720 },
  { width: 390, height: 844 },
  { width: 360, height: 740 },
]

async function visit(page: Page, path: string) {
  const deadline = Date.now() + PAGE_VISIT_LIMIT_MS
  await page.goto(url(path), { timeout: PAGE_VISIT_LIMIT_MS })
  await ready(page, Math.max(1, deadline - Date.now()))
}

/** Image name from a pipeline URL: …/images/<name>-<width>.jpg|webp. */
const imageName = (src: string | null) => src?.match(/images\/(.+)-\d+\.(?:jpe?g|webp)$/)?.[1] ?? null

test.describe('subpage header bands', () => {
  for (const vp of VIEWPORTS) {
    test(`H1, lead and actions in the first screen at ${vp.width}×${vp.height}`, async ({ page }) => {
      test.setTimeout(timeoutForPageVisits(pages.length))
      await page.setViewportSize(vp)
      const problems: string[] = []
      for (const route of pages) {
        await test.step(route.path, async () => {
          await visit(page, route.path)
          if (!(await page.locator('[data-page-band]').count())) return
          const result = await page.evaluate(() => {
            const band = document.querySelector('[data-page-band]')!
            const bar = document.querySelector<HTMLElement>('[data-call-bar]')
            const barRect = bar?.getBoundingClientRect()
            const barFixed = bar && barRect && barRect.height > 0 && ['fixed', 'sticky'].includes(getComputedStyle(bar).position)
            const limit = barFixed && barRect.top < innerHeight ? barRect.top : innerHeight
            const parts = { h1: band.querySelector('h1'), lead: band.querySelector('[data-page-band-lead]'), actions: band.querySelector('[data-page-band-actions]') }
            return Object.entries(parts)
              .filter(([, el]) => el)
              .map(([name, el]) => ({ name, top: el!.getBoundingClientRect().top, bottom: el!.getBoundingClientRect().bottom, limit }))
          })
          for (const p of result) {
            if (p.top < 0 || p.bottom > p.limit + 0.5) problems.push(`${route.path}: ${p.name} is not fully in the first screen (bottom ${Math.round(p.bottom)} > ${Math.round(p.limit)})`)
          }
        })
      }
      expect(problems).toEqual([])
    })
  }

  test('band photos: priority image, not the home hero, not repeated; bands are static; breadcrumbs match the structured data', async ({ page }) => {
    test.setTimeout(timeoutForPageVisits(pages.length))
    await page.setViewportSize({ width: 1440, height: 900 })
    const problems: string[] = []
    const heroPhotos = new Set<string>()
    const bandPhotos = new Map<string, string>() // photo → page group (translationKey or id)

    for (const locale of site.locales) {
      const home = pages.find((r) => r.path === homePathFor(locale, site))
      if (!home) continue
      await visit(page, home.path)
      const priority = page.locator('img[fetchpriority="high"]')
      const hero = (await priority.count()) ? imageName(await priority.first().getAttribute('src')) : null
      if (hero) heroPhotos.add(hero)
    }

    for (const route of pages) {
      await test.step(route.path, async () => {
        await visit(page, route.path)
        const band = page.locator('[data-page-band]')
        if (await band.count()) {
          expect(await band.count(), `${route.path}: one band per page`).toBe(1)
          const img = band.locator('[data-page-band-picture] img')
          if (await img.count()) {
            if ((await img.getAttribute('fetchpriority')) !== 'high') problems.push(`${route.path}: the band photo is not the priority image`)
            if ((await img.getAttribute('loading')) === 'lazy') problems.push(`${route.path}: the band photo is lazy-loaded`)
            const name = imageName(await img.getAttribute('src'))
            const group = route.translationKey ?? route.id
            if (name && heroPhotos.has(name) && route.path !== homePathFor(routeLocale(route, site), site)) {
              problems.push(`${route.path}: the band repeats the home hero photo "${name}"`)
            }
            if (name && bandPhotos.has(name) && bandPhotos.get(name) !== group) {
              problems.push(`${route.path}: the band photo "${name}" is also used by another page's band`)
            }
            if (name) bandPhotos.set(name, group)
          }
          await page.waitForTimeout(300)
          const running = await band.evaluate((el) =>
            document.getAnimations().filter((a) => {
              const target = (a.effect as KeyframeEffect | null)?.target
              return target instanceof Node && el.contains(target) && a.playState === 'running'
            }).length,
          )
          if (running) problems.push(`${route.path}: ${running} animation(s) running in the band (it must be static)`)
        }

        const crumbs = page.locator('[data-breadcrumbs]')
        if (await crumbs.count()) {
          const visible = (await crumbs.first().locator('li > a, li > [aria-current="page"]').allInnerTexts()).map((t) => t.trim())
          const current = await crumbs.first().locator('li:last-child > [aria-current="page"]').count()
          if (!current) problems.push(`${route.path}: the last breadcrumb is not the current page (aria-current="page")`)
          const data = await page.locator('script[type="application/ld+json"]').allTextContents()
          const list = data.map((d) => JSON.parse(d)).find((d) => d['@type'] === 'BreadcrumbList')
          const names = list?.itemListElement?.map((i: { name: string }) => i.name) ?? []
          if (JSON.stringify(visible) !== JSON.stringify(names)) {
            problems.push(`${route.path}: breadcrumbs ${JSON.stringify(visible)} differ from the structured data ${JSON.stringify(names)}`)
          }
        }
      })
    }
    expect(problems).toEqual([])
  })
})
