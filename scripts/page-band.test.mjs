/**
 * <PageBand> sizes (src/core/media/page-band.ts), checked with check-dist's own sizes parser so the
 * component and the phone LCP-image budget check always agree.
 */
import { describe, expect, it } from 'vitest'
import { BAND_HEIGHTS, combinedSizes, coverWidth, defaultScrim, desktopSizes, heightCss, phoneSizes, resolveHeights } from '../src/core/media/page-band.ts'
import { slotWidth } from './check-dist.mjs'

/** Width (CSS px) a cover photo of `aspect` is drawn at in a band of this height at viewport vw. */
const drawn = (aspect, vw, bandHeight) => Math.max(vw, bandHeight * aspect)

describe('page band sizes', () => {
  it('uses the Prompt.md heights by default', () => {
    expect(resolveHeights(undefined)).toBe(BAND_HEIGHTS.default)
    expect(heightCss(BAND_HEIGHTS.default.desktop)).toBe('min(55svh, 560px)')
    expect(heightCss(BAND_HEIGHTS.default.phone)).toBe('min(50svh, 420px)')
    expect(resolveHeights('compact')).toBe(BAND_HEIGHTS.compact)
  })

  it('a wide photo on a phone asks for the width it is drawn at, not 100vw', () => {
    // 2400 × 900 in a 420 px band: drawn 1120 px wide on every phone.
    const sizes = combinedSizes(2400 / 900, BAND_HEIGHTS.default)
    for (const vw of [360, 390, 412]) expect(slotWidth(sizes, vw)).toBe(coverWidth(2400 / 900, 420))
  })

  it('never asks for less than the drawn width at the cap (checked with check-dist’s own parser)', () => {
    const cases = [2400 / 900, 16 / 9, 3 / 2, 4 / 3, 1, 4 / 5]
    for (const aspect of cases) {
      for (const preset of Object.values(BAND_HEIGHTS)) {
        const sizes = combinedSizes(aspect, preset)
        for (const vw of [320, 360, 390, 412, 600, 767]) {
          expect(slotWidth(sizes, vw)).toBeGreaterThanOrEqual(drawn(aspect, vw, preset.phone.max) - 1)
        }
        for (const vw of [768, 1024, 1280, 1366, 1536, 1920, 2560]) {
          expect(slotWidth(sizes, vw)).toBeGreaterThanOrEqual(drawn(aspect, vw, preset.desktop.max) - 1)
          // …and never more than needed: no oversized downloads.
          expect(slotWidth(sizes, vw)).toBeLessThanOrEqual(Math.ceil(drawn(aspect, vw, preset.desktop.max)))
        }
      }
    }
  })

  it('a portrait phone crop is just 100vw; a desktop source above the phone breakpoint', () => {
    expect(phoneSizes(3 / 4, 420)).toBe('100vw')
    // 4:5 is drawn 336 px wide: wider than a 320 px phone.
    expect(phoneSizes(4 / 5, 420)).toBe('(max-width: 336px) 336px, 100vw')
    expect(phoneSizes(1, 420)).toBe('(max-width: 420px) 420px, 100vw')
    expect(desktopSizes(16 / 9, 560)).toBe('(max-width: 996px) 996px, 100vw')
    expect(desktopSizes(4 / 3, 560)).toBe('100vw')
  })

  it('a transparent header adds its allowance to the band height', () => {
    const plain = slotWidth(combinedSizes(2, BAND_HEIGHTS.default), 390)
    const under = slotWidth(combinedSizes(2, BAND_HEIGHTS.default, 96), 390)
    expect(under).toBe(plain + 192)
  })

  it('the scrim comes from the side of the text, and there is none without a photo', () => {
    expect(defaultScrim(true, 'start')).toBe('start')
    expect(defaultScrim(true, 'center')).toBe('full')
    expect(defaultScrim(true, 'end')).toBe('end')
    expect(defaultScrim(false, 'start')).toBe('none')
  })
})
