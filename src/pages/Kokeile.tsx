import { Link } from 'react-router'
import { AlertTriangle, Plus } from 'lucide-react'
import { track } from '../core/analytics'
import { ExternalLink } from '../core/media/links'
import { SectionLink } from '../core/routing/links'
import { LiveStatusCard } from '../components/LiveStatus'
import { Arrow, Band, Photo, SectionHead } from '../components/ui'
import { WeekSchedule } from '../components/WeekSchedule'
import { faq } from '../data/faq'
import { directionsUrl, facebookGroup, place, prices, season } from '../data/uinti'

export function KokeilePage() {
  return (
    <>
      <Band
        image="band-sininen-hetki"
        phoneImage="band-sininen-hetki-puhelin"
        alt="Kolmikannan laituri sinisellä hetkellä, valo laiturin päässä ja koivut rannalla"
        focus={{ desktop: '50% 60%', phone: '45% 60%' }}
        eyebrow="Avoin vuoro ti, to ja su klo 19–21"
        title="Kokeile avantoa – ovi on auki kaikille"
        lead={`Ei ilmoittautumista. Kertamaksu ${prices.kertakavija}\u00a0€, opiskelijat ${prices.opiskelija}\u00a0€.`}
        actions={
          <>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-hehku" onClick={() => track('directions_click', { location: 'kokeile_band' })}>
              Reittiohje
              <span className="sr-only"> (avautuu uuteen välilehteen)</span>
              <Arrow />
            </a>
            <SectionLink to="/kokeile-avantoa#uintiajat" className="btn btn-line-light">
              Katso uintiajat
            </SectionLink>
          </>
        }
      />

      <nav aria-label="Tällä sivulla" className="border-b border-jaa bg-white">
        <ul className="wrap flex gap-x-6 gap-y-1 overflow-x-auto py-3 text-[0.95rem] font-semibold whitespace-nowrap">
          {[
            ['uintiajat', 'Uintiajat'],
            ['hinnat', 'Hinnat'],
            ['ensikertalaiselle', 'Ensikertalaiselle'],
            ['kysymykset', 'Kysymykset'],
          ].map(([id, label]) => (
            <li key={id}>
              <SectionLink to={`/kokeile-avantoa#${id}`} className="inline-block py-1.5 text-sini underline-offset-4 hover:underline">
                {label}
              </SectionLink>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="uintiajat" className="on-light py-16 md:py-24">
        <div className="wrap grid gap-12 xl:grid-cols-12 xl:gap-16">
          <div className="xl:col-span-5">
            <SectionHead
              id="uintiajat"
              eyebrow={`Kausi ${season.label}`}
              title="Uintiajat"
              lead="Tiistaisin, torstaisin ja sunnuntaisin lokakuusta huhtikuun loppuun. Kertakävijät ja opiskelijat ovat tervetulleita kaikille avoimelle vuorolle kello 19–21."
            />
            <LiveStatusCard className="mt-8 rounded-xl border border-jaa bg-white p-5" />
            <p className="mt-5 text-harmaa">
              Joskus saunalla on yksityinen varaus tai pyhäpäivän poikkeus. Niistä ilmoitetaan{' '}
              <ExternalLink href={facebookGroup.url} className="link">
                Outokummun avantouimarien Facebook-ryhmässä
              </ExternalLink>
              , joten kurkkaa sinne ennen lähtöä.
            </p>
          </div>
          <div className="xl:col-span-7">
            <WeekSchedule />
          </div>
        </div>
      </section>

      <section aria-labelledby="hinnat" className="on-dark bg-yo py-16 text-white md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              id="hinnat"
              tone="dark"
              eyebrow="Hinnat"
              title="Maksu saunalla, käteisellä tai MobilePaylla"
              lead={`Hinnat on vahvistettu yhdistyksen kokouksessa ${prices.confirmed}. Kertamaksu maksetaan saunalla lippaaseen tai MobilePaylla.`}
            />
          </div>
          <div className="lg:col-span-7">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Avantouinnin hinnat kaudella {season.label}</caption>
              <thead>
                <tr className="border-b border-white/20 text-sm text-sini-vaalea">
                  <th scope="col" className="py-3 pr-4 font-bold">
                    Kävijä
                  </th>
                  <th scope="col" className="py-3 pr-4 font-bold">
                    Hinta
                  </th>
                  <th scope="col" className="hidden py-3 font-bold sm:table-cell">
                    Vuoro
                  </th>
                </tr>
              </thead>
              <tbody className="text-lg">
                <tr className="border-b border-white/10">
                  <th scope="row" className="py-4 pr-4 font-semibold">
                    Kertakävijä
                  </th>
                  <td className="py-4 pr-4 font-display text-2xl font-semibold text-hehku">{prices.kertakavija}&nbsp;€ / kerta</td>
                  <td className="hidden py-4 text-white/80 sm:table-cell">klo 19–21</td>
                </tr>
                <tr className="border-b border-white/10">
                  <th scope="row" className="py-4 pr-4 font-semibold">
                    Opiskelija
                  </th>
                  <td className="py-4 pr-4 font-display text-2xl font-semibold text-hehku">{prices.opiskelija}&nbsp;€ / kerta</td>
                  <td className="hidden py-4 text-white/80 sm:table-cell">klo 19–21</td>
                </tr>
                <tr>
                  <th scope="row" className="py-4 pr-4 font-semibold">
                    Jäsen
                  </th>
                  <td className="py-4 pr-4">
                    <span className="font-display text-2xl font-semibold text-hehku">{prices.jasenmaksu}&nbsp;€ / vuosi</span>
                    <span className="block text-base text-white/80">+ {prices.jasenenUinti}&nbsp;€ / uinti</span>
                  </td>
                  <td className="hidden py-4 text-white/80 sm:table-cell">oma vuoro klo 17–19</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-6 text-white/80">
              Käytkö säännöllisesti?{' '}
              <Link to="/jaseneksi#laskuri" className="link-light">
                Laske, milloin jäsenyys tulee edullisemmaksi
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="ensikertalaiselle" className="on-light py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHead
              id="ensikertalaiselle"
              eyebrow="Ensikertalaiselle"
              title="Näin ensimmäinen ilta sujuu"
              lead="Avantouinti on helpompaa kuin miltä se kuulostaa. Tärkeintä on lämmitellä rauhassa ja mennä veteen yhdessä muiden kanssa."
            />
            <h3 className="mt-10 text-2xl text-yo">Ota mukaan</h3>
            <ul className="steps-list mt-4 space-y-3 text-lg">
              <li>Uima-asu – sekasaunassa ollaan uima-asussa</li>
              <li>Pyyhe ja vaihtovaatteet</li>
              <li>Juotavaa löylyjen väliin</li>
              <li>Avantotossut tai villasukat liukkaalle laiturille</li>
              <li>
                Kertamaksu: {prices.kertakavija}&nbsp;€ tai opiskelijana {prices.opiskelija}&nbsp;€, käteisellä tai MobilePaylla
              </li>
            </ul>
            <h3 className="mt-10 text-2xl text-yo">Ilta vaihe vaiheelta</h3>
            <ol className="mt-4 space-y-4 text-lg">
              {[
                ['Saavu klo 19 jälkeen', `${place.sauna} on ${place.name.replace('leirikeskus', 'leirikeskuksessa')}, ${place.distance}.`],
                ['Vaihda pukuhuoneessa', 'Naisilla ja miehillä on omat pukuhuoneet.'],
                ['Lämmittele löylyissä', 'Puulämmitteinen sauna on lämmitetty valmiiksi.'],
                ['Portaita avantoon', 'Mene veteen rauhallisesti portaita pitkin ja nouse ylös, kun keho sanoo. Toista niin monta kertaa kuin hyvältä tuntuu.'],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-yo font-display font-semibold text-hehku">{i + 1}</span>
                  <span>
                    <span className="block font-bold text-yo">{t}</span>
                    <span className="text-harmaa">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6">
            <Photo
              name="avantoportaat-huurre"
              alt="Huurteiset puuportaat laskeutuvat avannon sulaan veteen"
              sizes="(max-width: 63.99rem) calc(100vw - 2.5rem), 36rem"
              ratio="aspect-[4/3]"
            />
            <div className="mt-6 rounded-2xl border-2 border-pelastus/70 bg-white p-6" role="note" aria-labelledby="turva-title">
              <h3 id="turva-title" className="flex items-center gap-3 text-xl text-yo">
                <AlertTriangle size={22} aria-hidden="true" className="text-pelastus" />
                Yksin ei avantoon
              </h3>
              <p className="mt-3 text-harmaa">
                Yhteinen sääntömme: avantoon mennään vain, kun paikalla on muitakin. Jos sinulla on sydän- tai verenpainesairaus tai
                muu terveydellinen huoli, kysy ensin lääkäriltä, sopiiko avantouinti sinulle.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="kysymykset" className="on-light border-t border-jaa bg-lumi-2 py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="kysymykset" eyebrow="Kysymyksiä" title="Usein kysyttyä" lead="Nämä kysymykset tulevat Facebook-ryhmässä vastaan joka syksy." />
            <Link to="/yhteystiedot" className="btn btn-yo mt-8">
              Kysy jotain muuta
              <Arrow />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-jaa border-y border-jaa">
              {faq.map((f) => (
                <li key={f.question}>
                  <details className="group">
                    <summary className="flex list-none items-center justify-between gap-6 py-5 text-lg font-bold text-yo marker:hidden [&::-webkit-details-marker]:hidden">
                      {f.question}
                      <Plus size={22} aria-hidden="true" className="flex-none text-kupari transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="max-w-2xl pb-6 text-harmaa">{f.answer}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
