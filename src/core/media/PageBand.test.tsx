import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { PageBand, type PageBandProps } from './PageBand'
import type { ImageName } from './ResponsiveImage'

// A test manifest: a wide photo and its phone crop (the starter itself ships no images).
vi.mock('../../data/images.generated.json', () => ({
  default: {
    'band-wide': { width: 2400, height: 900, widths: [640, 960, 1280, 1600, 2400], fallback: 1600 },
    'band-phone': { width: 900, height: 1100, widths: [480, 720, 900], fallback: 720 },
  },
}))

const render = (props: PageBandProps, path = '/palvelut/esimerkkipalvelu') =>
  renderToStaticMarkup(
    <MemoryRouter initialEntries={[path]}>
      <PageBand {...props} />
    </MemoryRouter>,
  )

const wide = 'band-wide' as ImageName
const phone = 'band-phone' as ImageName

describe('<PageBand>', () => {
  it('fallback band: one h1, no photo, no scrim, heights as CSS variables', () => {
    const html = render({ title: 'Kattojen huolto', lead: 'Lyhyt kuvaus.', actions: <a href="tel:+358401234567">Soita</a>, breadcrumbs: false })
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('data-page-band=""')
    expect(html).toContain('data-scrim="none"')
    expect(html).not.toContain('<picture')
    expect(html).not.toContain('page-band__scrim')
    expect(html).toContain('--band-h-desktop:min(55svh, 560px)')
    expect(html).toContain('--band-h-phone:min(50svh, 420px)')
    expect(html).toContain('data-page-band-lead=""')
    expect(html).toContain('data-page-band-actions=""')
  })

  it('photo band: the priority image, phone crop first, sizes for object-fit: cover', () => {
    const html = render({ title: 'Kattojen huolto', image: wide, phoneImage: phone, alt: 'Katto', focus: { desktop: '60% 40%', phone: '70% 50%' } })
    expect(html.match(/fetchPriority="high"|fetchpriority="high"/gi)).toHaveLength(1)
    expect(html).toContain('loading="eager"')
    const sources = [...html.matchAll(/<source[^>]*>/g)].map((m) => m[0])
    expect(sources).toHaveLength(2)
    expect(sources[0]).toContain('media="(max-width: 47.99rem)"')
    expect(sources[0]).toContain('band-phone-480.webp')
    expect(sources[1]).toContain('sizes="(max-width: 1494px) 1494px, 100vw"')
    expect(html).toContain('--band-focus:60% 40%')
    expect(html).toContain('--band-focus-phone:70% 50%')
    expect(html).toContain('data-scrim="start"')
  })

  it('the motif is decorative and static; under-title puts it in the content', () => {
    const edge = render({ title: 'T', motif: <svg />, breadcrumbs: false })
    expect(edge).toMatch(/<div aria-hidden="true" class="page-band__motif" data-placement="bottom-edge">/)
    const under = render({ title: 'T', motif: <svg />, motifPlacement: 'under-title', breadcrumbs: false })
    expect(under.indexOf('page-band__motif')).toBeGreaterThan(under.indexOf('</h1>'))
  })

  it('customisation: classes on every part, preset heights, tone, alignment, transparent header', () => {
    const html = render({
      title: 'T',
      eyebrow: 'Palvelut',
      height: 'tall',
      tone: 'dark',
      align: 'center',
      vertical: 'center',
      underHeader: true,
      className: 'brand-band',
      classNames: { title: 'display', eyebrow: 'kicker' },
      breadcrumbs: false,
    })
    expect(html).toContain('class="page-band brand-band"')
    expect(html).toContain('class="page-band__title display"')
    expect(html).toContain('class="page-band__eyebrow kicker"')
    expect(html).toContain('--band-h-desktop:min(70svh, 720px)')
    expect(html).toContain('data-tone="dark"')
    expect(html).toContain('data-align="center"')
    expect(html).toContain('data-vertical="center"')
    expect(html).toContain('data-under-header=""')
  })
})
