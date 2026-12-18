import { useSearchParams } from 'react-router'
import { MapPin, MessagesSquare, Navigation, Users } from 'lucide-react'
import { track } from '../core/analytics'
import { useIsClient } from '../core/hooks/useIsClient'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { ExternalLink } from '../core/media/links'
import { StepLine } from '../components/Brand'
import { LiveStatusCard } from '../components/LiveStatus'
import { SectionHead } from '../components/ui'
import { YhteydenottoForm } from '../components/YhteydenottoForm'
import { directionsUrl, facebookGroup, mapsEmbedUrl, mapsUrl, place } from '../data/uinti'
import { topics, type Topic } from '../forms'

/** ?aihe=jasenyys etc. preselects the topic – read only after hydration (no mismatch). */
function useTopicParam(): Topic | undefined {
  const [params] = useSearchParams()
  const client = useIsClient()
  const value = params.get('aihe')
  return client && topics.some((t) => t.value === value) ? (value as Topic) : undefined
}

export function YhteystiedotPage() {
  const topic = useTopicParam()
  return (
    <>
      <section aria-labelledby="yhteys-title" className="on-dark bg-yo pt-12 pb-14 text-white md:pt-16 md:pb-16">
        <div className="wrap">
          <p className="eyebrow flex items-center gap-3 text-hehku">
            <StepLine width={44} className="flex-none" />
            Yhteystiedot
          </p>
          <h1 id="yhteys-title" className="mt-4 max-w-3xl text-[clamp(2.1rem,1.3rem+3.2vw,3.6rem)] text-white">
            Kysy, liity tai tule suoraan saunalle
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Lähetä kysymys tai jäsenilmoitus lomakkeella. Uinti-iltoina meidät tavoittaa parhaiten paikan päältä Kolmikannasta.
          </p>
          <LiveStatusCard tone="dark" className="mt-6" />
        </div>
      </section>

      <section aria-labelledby="lomake" className="on-light py-14 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 id="lomake" className="text-[clamp(1.8rem,1.3rem+1.8vw,2.6rem)] text-yo">
              Lähetä viesti
            </h2>
            <p className="mt-3 mb-8 text-harmaa">Valitse aihe, niin oikea henkilö yhdistyksessä saa viestisi.</p>
            <YhteydenottoForm key={topic ?? 'none'} topic={topic} />
          </div>

          <aside aria-label="Muut yhteystavat" className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-jaa bg-white p-6">
              <h2 className="flex items-center gap-3 font-sans text-lg font-bold text-yo">
                <MessagesSquare size={22} aria-hidden="true" className="text-sini" />
                Facebook-ryhmä
              </h2>
              <p className="mt-2 text-harmaa">
                Ajankohtaiset tiedot, poikkeukset uintivuoroihin ja yhdistyksen tiedotteet. Ryhmässä on yli 300 jäsentä vuodesta {facebookGroup.since}.
              </p>
              <ExternalLink href={facebookGroup.url} className="btn btn-yo mt-4" onClick={() => track('cta_click', { location: 'contact', label: 'facebook' })}>
                Avaa Facebook-ryhmä
              </ExternalLink>
            </div>
            <div className="rounded-2xl border border-jaa bg-white p-6">
              <h2 className="flex items-center gap-3 font-sans text-lg font-bold text-yo">
                <Users size={22} aria-hidden="true" className="text-sini" />
                Saunalla uinti-iltoina
              </h2>
              <p className="mt-2 text-harmaa">
                Uinti-iltoina tiistaisin, torstaisin ja sunnuntaisin saunan lämmittäjä ja muut uimarit neuvovat mielellään – kysy rohkeasti.
              </p>
            </div>
            <div className="rounded-2xl border border-jaa bg-white p-6">
              <h2 className="font-sans text-lg font-bold text-yo">Yhdistys</h2>
              <p className="mt-2 text-harmaa">
                Outokummun Avantouimarit ry
                <br />
                Avantosauna Kolmikannan leirikeskuksessa, Outokumpu
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="kartta-title" className="on-dark bg-yo py-14 text-white md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHead id="kartta-title" tone="dark" eyebrow="Sijainti" title="Kolmikannan leirikeskus" lead={`Avantosauna on leirikeskuksen vanha sauna järven rannalla, ${place.distance}.`} />
            <address className="mt-6 flex gap-3 text-lg not-italic text-white/90">
              <MapPin size={22} aria-hidden="true" className="mt-1 flex-none text-hehku" />
              <span>
                {place.sauna}
                <br />
                {place.name}, {place.street}
                <br />
                {place.postalCode} {place.city}
              </span>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-hehku" onClick={() => track('directions_click', { location: 'contact' })}>
                <Navigation size={18} aria-hidden="true" />
                Katso reittiohjeet
                <span className="sr-only"> (avautuu uuteen välilehteen)</span>
              </a>
              <ExternalLink href={mapsUrl} className="btn btn-line-light">
                Avaa Google Mapsissa
              </ExternalLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ClickToLoadEmbed
              title="Kartta: Kolmikannan leirikeskus, Outokumpu"
              src={mapsEmbedUrl}
              buttonLabel="Näytä kartta"
              className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl border border-white/15 bg-yo-2 sm:aspect-[16/10]"
              frameClassName="absolute inset-0 h-full w-full border-0"
              buttonClassName="btn btn-hehku relative z-10 mt-28"
            >
              <div aria-hidden="true" className="absolute inset-0 opacity-50 [background:radial-gradient(circle_at_50%_42%,rgb(235_165_86/0.35),transparent_40%),repeating-linear-gradient(0deg,rgb(169_193_238/0.08)_0_1px,transparent_1px_44px),repeating-linear-gradient(90deg,rgb(169_193_238/0.08)_0_1px,transparent_1px_44px)]" />
              <div className="absolute top-[42%] left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center text-center">
                <MapPin size={40} aria-hidden="true" className="text-hehku" />
              </div>
              <p className="absolute inset-x-0 bottom-5 px-6 text-center text-sm text-white/80">
                Kartta ladataan Google Mapsista vasta, kun avaat sen.
              </p>
            </ClickToLoadEmbed>
          </div>
        </div>
      </section>
    </>
  )
}
