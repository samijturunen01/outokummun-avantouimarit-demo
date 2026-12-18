/**
 * Subpage header band (Prompt.md §4 "Subpage header band"): a short full-bleed photo band that
 * opens a subpage, with the breadcrumbs, the page's H1, a lead line and the primary CTA over it.
 *
 * The band carries the technical rules; the look is the project's:
 *  - full-bleed: place it as the first child of <main>, OUTSIDE the page's content container
 *    (its own content is centred in --band-content-max);
 *  - height capped by the viewport (presets in ./page-band.ts, default min(55svh, 560px) /
 *    min(50svh, 420px) on phones). Change the height with the `height` prop, never in CSS only:
 *    the same numbers compute `sizes`;
 *  - the photo is the page's one priority image, with `sizes` computed for object-fit: cover, and
 *    an optional art-directed phone crop (`phoneImage`, a cropped entry in images.config.mjs);
 *  - a scrim between photo and text, and a background colour before the photo loads;
 *  - `underHeader` for a transparent header over the band: the content is pushed below it;
 *  - without `image`, a brand-colour band (the fallback of the Prompt rule);
 *  - a static logo motif (`motif`), hidden from screen readers. The band does not animate: the
 *    signature moment belongs to the home page only;
 *  - `title` is the page's single <h1>.
 *
 * Customise with props, CSS variables (set them in a class on `className` or in the design system):
 *   --band-bg  --band-text  --band-scrim-color  --band-scrim-strength  --band-motif-color
 *   --band-content-max  --band-text-max  --band-pad-x  --band-pad-y  --band-gap
 * and class names for every part (`classNames`). The structural CSS lives in src/styles/index.css
 * (`.page-band`, zero specificity), so any class or Tailwind utility overrides it.
 *
 * Test hooks (tests/starter/page-band.spec.ts): data-page-band, data-page-band-lead,
 * data-page-band-actions, data-breadcrumbs.
 */
import { useId, type CSSProperties, type ReactNode } from 'react'
import { Breadcrumbs, type BreadcrumbsProps } from '../routing/Breadcrumbs'
import {
  BAND_PHONE_MEDIA,
  combinedSizes,
  defaultScrim,
  desktopSizes,
  HEADER_ALLOWANCE_PX,
  heightCss,
  phoneSizes,
  resolveHeights,
  type BandAlign,
  type BandHeightPreset,
  type BandHeights,
  type BandScrim,
} from './page-band'
import { fallbackSrcFor, imageEntry, srcSetFor, type ImageName } from './ResponsiveImage'

export type BandMotifPlacement = 'bottom-edge' | 'top-edge' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end' | 'under-title' | 'free'

type BandPart = 'media' | 'scrim' | 'motif' | 'inner' | 'content' | 'eyebrow' | 'title' | 'lead' | 'actions'

type BandImage =
  | {
      /** Photo from images.config.mjs: authentic, about this page, not used in another band or the home hero. */
      image: ImageName
      /** Required with a photo: describe it, or "" when it is purely decorative. */
      alt: string
      /** Optional phone crop (a cropped entry of the same photo), recommended for wide photos. */
      phoneImage?: ImageName
      /** object-position of the photo: one value, or separate values for desktop and phone. */
      focus?: string | { desktop?: string; phone?: string }
    }
  | { image?: undefined; alt?: undefined; phoneImage?: undefined; focus?: undefined }

export type PageBandProps = BandImage & {
  /** The page's H1. */
  title: ReactNode
  /** One line of lead text under the title. */
  lead?: ReactNode
  /** Small label above the title (category, short tagline). */
  eyebrow?: ReactNode
  /** The primary CTA (and at most a secondary one), e.g. a phone link or a link to the form. */
  actions?: ReactNode
  /** Anything else inside the content column, after the actions. */
  children?: ReactNode
  /** Height preset or exact heights. Default "default". */
  height?: BandHeightPreset | BandHeights
  /** Horizontal position of the text. Default "start". */
  align?: BandAlign
  /** Vertical position of the text. Default "end". */
  vertical?: 'center' | 'end'
  /** "light": light text on a dark photo or colour (default). "dark": dark text on a light one. */
  tone?: 'light' | 'dark'
  /** Gradient between photo and text. Default: from the side of the text; none without a photo. */
  scrim?: BandScrim
  /** Scrim opacity 0–1 (default 0.6, or --band-scrim-strength). */
  scrimStrength?: number
  /** The logo's motif as a static decoration (SVG or element). Never animated. */
  motif?: ReactNode
  /** Where the motif sits. Default "bottom-edge". "free": a full-size layer the motif positions itself in. */
  motifPlacement?: BandMotifPlacement
  /** Show breadcrumbs above the title (default true), or pass props to style them. */
  breadcrumbs?: boolean | BreadcrumbsProps
  /** The site header is transparent and sits over the band: push the content below it. */
  underHeader?: boolean
  className?: string
  classNames?: Partial<Record<BandPart, string>>
  style?: CSSProperties
}

const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(' ') || undefined

export function PageBand(props: PageBandProps) {
  const {
    title,
    lead,
    eyebrow,
    actions,
    children,
    image,
    alt,
    phoneImage,
    focus,
    height,
    align = 'start',
    vertical = 'end',
    tone = 'light',
    scrim,
    scrimStrength,
    motif,
    motifPlacement = 'bottom-edge',
    breadcrumbs = true,
    underHeader = false,
    className,
    classNames = {},
    style,
  } = props
  const titleId = useId()
  const heights = resolveHeights(height)
  const scrimKind = scrim ?? defaultScrim(Boolean(image), align)
  const focusDesktop = typeof focus === 'string' ? focus : focus?.desktop
  const focusPhone = typeof focus === 'string' ? focus : (focus?.phone ?? focus?.desktop)

  const vars: Record<string, string> = {
    '--band-h-desktop': heightCss(heights.desktop),
    '--band-h-phone': heightCss(heights.phone),
  }
  if (focusDesktop) vars['--band-focus'] = focusDesktop
  if (focusPhone) vars['--band-focus-phone'] = focusPhone
  if (scrimStrength !== undefined) vars['--band-scrim-strength'] = String(scrimStrength)

  const motifLayer = motif ? (
    <div aria-hidden="true" className={cx('page-band__motif', classNames.motif)} data-placement={motifPlacement}>
      {motif}
    </div>
  ) : null

  return (
    <section
      aria-labelledby={titleId}
      data-page-band=""
      data-tone={tone}
      data-align={align}
      data-vertical={vertical}
      data-scrim={scrimKind}
      data-under-header={underHeader ? '' : undefined}
      className={cx('page-band', className)}
      style={{ ...(vars as CSSProperties), ...style }}
    >
      {image ? <BandPicture image={image} phoneImage={phoneImage} alt={alt} heights={heights} underHeader={underHeader} className={classNames.media} /> : null}
      {scrimKind !== 'none' ? <div aria-hidden="true" className={cx('page-band__scrim', classNames.scrim)} /> : null}
      {motifPlacement !== 'under-title' ? motifLayer : null}
      <div className={cx('page-band__inner', classNames.inner)}>
        <div className={cx('page-band__content', classNames.content)}>
          {breadcrumbs ? <Breadcrumbs {...(typeof breadcrumbs === 'object' ? breadcrumbs : {})} /> : null}
          {eyebrow ? <p className={cx('page-band__eyebrow', classNames.eyebrow)}>{eyebrow}</p> : null}
          <h1 id={titleId} className={cx('page-band__title', classNames.title)}>
            {title}
          </h1>
          {motifPlacement === 'under-title' ? motifLayer : null}
          {lead ? (
            <p data-page-band-lead="" className={cx('page-band__lead', classNames.lead)}>
              {lead}
            </p>
          ) : null}
          {actions ? (
            <div data-page-band-actions="" className={cx('page-band__actions', classNames.actions)}>
              {actions}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  )
}

/** The band photo: the page's priority image, phone crop first so phones never fetch the wide file. */
function BandPicture({
  image,
  phoneImage,
  alt,
  heights,
  underHeader,
  className,
}: {
  image: ImageName
  phoneImage?: ImageName
  alt: string
  heights: BandHeights
  underHeader: boolean
  className?: string
}) {
  const desktop = imageEntry(image)
  if (!desktop) throw new Error(`Unknown image "${String(image)}" – run npm run images`)
  const phone = phoneImage ? imageEntry(phoneImage) : undefined
  if (phoneImage && !phone) throw new Error(`Unknown image "${String(phoneImage)}" – run npm run images`)
  const extra = underHeader ? HEADER_ALLOWANCE_PX : 0
  const aspect = desktop.width / desktop.height
  return (
    <picture className={cx('page-band__media', className)} data-page-band-picture="">
      {phone && phoneImage ? (
        <source
          media={BAND_PHONE_MEDIA}
          type="image/webp"
          srcSet={srcSetFor(phoneImage)}
          sizes={phoneSizes(phone.width / phone.height, heights.phone.max + extra)}
        />
      ) : null}
      <source
        type="image/webp"
        srcSet={srcSetFor(image)}
        sizes={phone ? desktopSizes(aspect, heights.desktop.max + extra) : combinedSizes(aspect, heights, extra)}
      />
      <img src={fallbackSrcFor(image)} alt={alt} width={desktop.width} height={desktop.height} loading="eager" decoding="sync" fetchPriority="high" />
    </picture>
  )
}
