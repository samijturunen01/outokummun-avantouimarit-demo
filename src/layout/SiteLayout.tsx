import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { CalendarClock, Menu, Navigation, X } from 'lucide-react'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { track } from '../core/analytics'
import { DemoNotice } from '../core/demo/DemoNotice'
import { ExternalLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { Mark, StepLine, Wordmark } from '../components/Brand'
import { LiveStatusChip } from '../components/LiveStatus'
import { directionsUrl, facebookGroup, place, prices } from '../data/uinti'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block rounded-md px-3 py-2 text-[0.95rem] font-semibold transition-colors ${
    isActive ? 'text-white after:absolute after:inset-x-3 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-hehku' : 'text-white/80 hover:text-white'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl ${isActive ? 'text-hehku' : 'text-white'}`

/** Image reveals (clip-path) on scroll – images only, never text. */
function useRevealImages(pathname: string) {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.reveal-img:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
}

export function SiteLayout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  const { pathname } = useLocation()
  useRevealImages(pathname)

  useEffect(() => {
    document.body.style.overflow = menu.open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menu.open])

  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <header ref={header} className="site-header sticky top-0 z-40 text-white">
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
          <HomeLink className="-ml-1 rounded-lg px-1 py-1" aria-label="Outokummun Avantouimarit – etusivulle">
            <Wordmark />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <button
            {...menu.buttonProps}
            className="inline-flex h-11 min-w-11 flex-none items-center justify-center gap-2 rounded-lg border border-white/25 px-3 font-semibold text-white lg:hidden"
          >
            {menu.open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span className="max-[359px]:sr-only">{menu.open ? 'Sulje' : 'Valikko'}</span>
          </button>
        </div>
        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto bg-yo lg:hidden"
        >
          <div className="wrap pt-4 pb-28">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileLink} />
                </li>
              ))}
            </ul>
            <LiveStatusChip className="mt-8 text-[0.95rem]" />
            <StepLine className="mt-6 text-hehku" width={160} />
          </div>
        </nav>
      </header>

      <Main className="flex-1 bg-lumi">
        <Outlet />
      </Main>

      {/* Phones: the two actions a visitor needs on the way to the sauna. */}
      <div
        data-call-bar=""
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-white/10 bg-yo/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
      >
        <Link to="/kokeile-avantoa#uintiajat" className="btn btn-line-light min-h-11 px-3 text-[0.95rem]" onClick={() => track('cta_click', { location: 'mobile_bar', label: 'uintiajat' })}>
          <CalendarClock size={18} aria-hidden="true" />
          Uintiajat
        </Link>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-hehku min-h-11 px-3 text-[0.95rem]"
          onClick={() => track('directions_click', { location: 'mobile_bar' })}
        >
          <Navigation size={18} aria-hidden="true" />
          Reittiohje
          <span className="sr-only"> (avautuu uuteen välilehteen)</span>
        </a>
      </div>

      <SiteFooter />
    </div>
  )
}

function SiteFooter() {
  const nav = useMainNav()
  return (
    <footer className="on-dark bg-yo pb-20 text-white/85 md:pb-0">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Wordmark size="lg" />
          <p className="mt-6 max-w-xs font-display text-xl text-white">Avantosauna – hyvän mielen paikka.</p>
          <StepLine className="mt-5 text-hehku" width={150} />
        </div>
        <div className="md:col-span-3">
          <h2 className="eyebrow font-sans text-sini-vaalea">Uinti-illat</h2>
          <ul className="mt-4 space-y-1.5">
            <li>Tiistai, torstai ja sunnuntai</li>
            <li>
              Jäsenet <span className="nowrap">klo 17–19</span>
            </li>
            <li>
              Kaikki kävijät <span className="nowrap">klo 19–21</span>
            </li>
            <li className="text-white/70">Kausi lokakuusta huhtikuun loppuun</li>
            <li className="pt-2">
              Kertamaksu {prices.kertakavija}&nbsp;€, opiskelijat {prices.opiskelija}&nbsp;€
            </li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="eyebrow font-sans text-sini-vaalea">Paikka</h2>
          <address className="mt-4 not-italic">
            {place.sauna}
            <br />
            {place.name}
            <br />
            {place.street}, {place.postalCode} {place.city}
          </address>
          <p className="mt-3">
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="link-light" onClick={() => track('directions_click', { location: 'footer' })}>
              Reittiohje Google Mapsissa<span className="sr-only"> (avautuu uuteen välilehteen)</span>
            </a>
          </p>
          <p className="mt-2">
            <ExternalLink href={facebookGroup.url} className="link-light">
              Facebook-ryhmä
            </ExternalLink>
          </p>
        </div>
        <nav aria-label="Alavalikko" className="md:col-span-2">
          <h2 className="eyebrow font-sans text-sini-vaalea">Sivut</h2>
          <ul className="mt-4 space-y-1.5">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-hehku-2 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-white/75 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-3">
            <Mark className="h-6 w-6" />
            <span>© {new Date().getFullYear()} Outokummun Avantouimarit ry</span>
            <span aria-hidden="true">·</span>
            <PrivacyLink className="underline underline-offset-4 hover:text-white" />
          </p>
          <p>
            <DemoNotice className="text-white/80">– uuden verkkosivuston ehdotus, ei yhdistyksen virallinen sivusto.</DemoNotice>
          </p>
        </div>
      </div>
    </footer>
  )
}
