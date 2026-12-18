import { Link } from 'react-router'
import { MapPin, Navigation } from 'lucide-react'
import { track } from '../core/analytics'
import { Arrow, Band, Photo, SectionHead } from '../components/ui'
import { SaunaRoute } from '../components/SaunaRoute'
import { directionsUrl, place, prices } from '../data/uinti'
import type { ImageName } from '../core/media/ResponsiveImage'

const seasons: Array<{ month: string; title: string; text: string; image: ImageName; alt: string }> = [
  {
    month: 'Lokakuu',
    title: 'Kausi alkaa',
    text: 'Kun koivut ovat pudottaneet lehtensä, sauna lämpiää taas. Kausi 2026–2027 avattiin sunnuntaina 11.10.',
    image: 'laituri-syyspaiva',
    alt: 'Laituri ja tyyni järvi lokakuisena päivänä, keltaisia koivunlehtiä',
  },
  {
    month: 'Joulukuu',
    title: 'Pimeän ajan valot',
    text: 'Pimeinä iltoina laituri on valaistu, ja itsenäisyyspäivänä avannolla liehuu siniristilippu.',
    image: 'avanto-ja-siniristilippu',
    alt: 'Siniristilippu lumisella rannalla valaistun avannon vieressä',
  },
  {
    month: 'Tammi–maaliskuu',
    title: 'Sininen hetki',
    text: 'Kovimmillakin pakkasilla pumppu pitää avannon sulana. Talvi-iltojen sininen hetki on lyhyt mutta kaunis.',
    image: 'avanto-iltahamarissa',
    alt: 'Avanto ja laituri sinisessä talvi-illan hämärässä',
  },
  {
    month: 'Huhtikuu',
    title: 'Jäät lähtevät',
    text: 'Kausi päättyy huhtikuun lopussa – perinteisesti makkaranpaistoon ja kiitoksiin.',
    image: 'jaiden-lahto-kevaalla',
    alt: 'Laiturilta avautuva järvi, jäät sulamassa kevätauringossa',
  },
]

export function AvantosaunaPage() {
  return (
    <>
      <Band
        image="band-saunarakennus"
        phoneImage="band-saunarakennus-puhelin"
        alt="Kolmikannan vanha hirsisauna talvella, lunta katolla ja männyt taustalla"
        focus={{ desktop: '50% 42%', phone: '40% 45%' }}
        eyebrow="Kolmikannan leirikeskus"
        title="Vanha hirsisauna ja oma avanto"
        lead="Puulämmitteiset löylyt, valaistu laituri ja avanto, joka pysyy auki koko talven."
        actions={
          <Link to="/kokeile-avantoa" className="btn btn-hehku" onClick={() => track('cta_click', { location: 'avantosauna_band', label: 'tule_kokeilemaan' })}>
            Tule kokeilemaan
            <Arrow />
          </Link>
        }
      />

      <section aria-labelledby="reitti-title" className="on-light py-16 md:py-24">
        <div className="wrap">
          <SectionHead
            id="reitti-title"
            eyebrow="Saunalta avantoon"
            title="Näin ilta kulkee Kolmikannassa"
            lead="Pukuhuoneesta löylyihin ja portaita avantoon – katso paikat etukäteen, niin ensimmäisellä kerralla tietää, mihin mennä."
          />
          <div className="mt-10">
            <SaunaRoute />
          </div>
        </div>
      </section>

      <section aria-labelledby="kausi-title" className="on-dark bg-yo py-16 text-white md:py-24">
        <div className="wrap">
          <SectionHead
            id="kausi-title"
            tone="dark"
            eyebrow="Lokakuusta huhtikuuhun"
            title="Kausi Kolmikannan rannalla"
            lead="Avantokausi kulkee syksyn ensimmäisistä pakkasista kevään jäidenlähtöön. Kuvat ovat yhdistyksen omasta Facebook-ryhmästä."
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {seasons.map((s) => (
              <li key={s.month}>
                <Photo name={s.image} alt={s.alt} sizes="(max-width: 39.99rem) calc(100vw - 2.5rem), (max-width: 63.99rem) 45vw, 17rem" ratio="aspect-[4/5]" />
                <p className="eyebrow mt-5 text-hehku">{s.month}</p>
                <h3 className="mt-2 text-2xl text-white">{s.title}</h3>
                <p className="mt-2 text-white/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="sijainti" className="on-light py-16 md:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHead
              id="sijainti"
              eyebrow="Sijainti ja saapuminen"
              title="Kolmikannan leirikeskus, Outokumpu"
              lead={`Avantosauna on leirikeskuksen vanha sauna Kolmikannan rannalla, ${place.distance}. Leirikeskus on Särkiselän ja Kolmisopen välisellä niemellä.`}
            />
            <address className="mt-8 flex gap-4 rounded-xl border border-jaa bg-white p-5 not-italic">
              <MapPin size={22} aria-hidden="true" className="mt-0.5 flex-none text-kupari" />
              <span>
                <strong className="block text-yo">{place.sauna}</strong>
                {place.name}, {place.street}
                <br />
                {place.postalCode} {place.city}
              </span>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-yo" onClick={() => track('directions_click', { location: 'avantosauna' })}>
                <Navigation size={18} aria-hidden="true" />
                Reittiohje Google Mapsissa
                <span className="sr-only"> (avautuu uuteen välilehteen)</span>
              </a>
              <Link to="/yhteystiedot" className="btn btn-line">
                Kartta ja yhteystiedot
              </Link>
            </div>
            <p className="mt-6 text-harmaa">
              Kertamaksu {prices.kertakavija}&nbsp;€ (opiskelijat {prices.opiskelija}&nbsp;€) maksetaan saunalla käteisellä tai MobilePaylla.
            </p>
          </div>
          <div className="lg:col-span-6">
            <Photo
              name="sauna-avannon-takana"
              alt="Lumen peittämä ranta, avanto ja hirsisauna mäntyjen keskellä"
              sizes="(max-width: 63.99rem) calc(100vw - 2.5rem), 36rem"
              ratio="aspect-[4/3]"
            />
          </div>
        </div>
      </section>
    </>
  )
}
