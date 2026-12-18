/**
 * Pure logic of <PageBand> (no React, no image manifest), shared by the component and the tests.
 *
 * Why the band computes its own `sizes`: the photo covers the band (object-fit: cover). A wide photo
 * in a tall phone band is drawn much wider than the screen – a 2400 × 900 photo in a 390 × 420 band
 * is drawn 1120 px wide – so the usual "100vw" makes the browser pick a file that is too small and
 * the photo looks blurred. The drawn width is max(viewport width, band height × photo aspect); the
 * band height is capped (BandHeight.max), so that cap gives the largest width the photo needs.
 */

/** Band height: a share of the viewport height, capped in CSS px – e.g. min(55svh, 560px). */
export interface BandHeight {
  /** Percent of the small viewport height (svh). */
  svh: number
  /** Cap in CSS px. */
  max: number
}

export interface BandHeights {
  desktop: BandHeight
  phone: BandHeight
}

/** Height presets. "default" is the Prompt.md rule: min(55svh, 560px) / min(50svh, 420px). */
export const BAND_HEIGHTS = {
  compact: { desktop: { svh: 40, max: 420 }, phone: { svh: 40, max: 340 } },
  default: { desktop: { svh: 55, max: 560 }, phone: { svh: 50, max: 420 } },
  tall: { desktop: { svh: 70, max: 720 }, phone: { svh: 60, max: 520 } },
} as const satisfies Record<string, BandHeights>

export type BandHeightPreset = keyof typeof BAND_HEIGHTS

/** Phones: below Tailwind's md breakpoint (48rem). The CSS of the band uses the same breakpoint. */
export const BAND_PHONE_MEDIA = '(max-width: 47.99rem)'
/** Widest phone viewport in px (47.99rem). */
const PHONE_MAX_PX = 767.84
/** Narrowest viewport worth a size condition. */
const MIN_VIEWPORT_PX = 320

/**
 * With `underHeader`, the band grows by the header's height (--header-offset). The header height
 * is only known in the browser, so `sizes` assumes this much – a typical header, slightly generous.
 */
export const HEADER_ALLOWANCE_PX = 96

export function resolveHeights(height: BandHeightPreset | BandHeights | undefined): BandHeights {
  if (!height) return BAND_HEIGHTS.default
  return typeof height === 'string' ? BAND_HEIGHTS[height] : height
}

/** CSS length of a band height: "min(55svh, 560px)". */
export function heightCss(h: BandHeight): string {
  return `min(${h.svh}svh, ${h.max}px)`
}

/** Widest the photo is drawn (CSS px) when the band is at its cap: cap height × photo aspect. */
export function coverWidth(aspect: number, maxHeight: number): number {
  return Math.ceil(maxHeight * aspect)
}

/** `sizes` of the phone source (art-directed phone crop): max(100vw, width at the cap). */
export function phoneSizes(aspect: number, maxHeight: number): string {
  const w = coverWidth(aspect, maxHeight)
  return w > MIN_VIEWPORT_PX ? `(max-width: ${w}px) ${w}px, 100vw` : '100vw'
}

/** `sizes` of the desktop source (used only above the phone breakpoint). */
export function desktopSizes(aspect: number, maxHeight: number): string {
  const w = coverWidth(aspect, maxHeight)
  return w > PHONE_MAX_PX ? `(max-width: ${w}px) ${w}px, 100vw` : '100vw'
}

/** `sizes` of a single source for every width (no phone crop): the phone part, then the desktop part. */
export function combinedSizes(aspect: number, heights: BandHeights, extra = 0): string {
  const phone = coverWidth(aspect, heights.phone.max + extra)
  const phonePart =
    phone >= PHONE_MAX_PX
      ? [`${BAND_PHONE_MEDIA} ${phone}px`]
      : phone > MIN_VIEWPORT_PX
        ? [`(max-width: ${phone}px) ${phone}px`, `${BAND_PHONE_MEDIA} 100vw`]
        : [`${BAND_PHONE_MEDIA} 100vw`]
  return [...phonePart, desktopSizes(aspect, heights.desktop.max + extra)].join(', ')
}

export type BandScrim = 'start' | 'end' | 'top' | 'bottom' | 'full' | 'none'
export type BandAlign = 'start' | 'center' | 'end'

/** Default scrim: from the side the text sits on; none without a photo. */
export function defaultScrim(hasImage: boolean, align: BandAlign): BandScrim {
  if (!hasImage) return 'none'
  return align === 'center' ? 'full' : align
}
