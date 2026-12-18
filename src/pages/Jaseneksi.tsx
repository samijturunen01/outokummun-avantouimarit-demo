import { Clock3, Flame, PiggyBank, Vote } from 'lucide-react'
import { SectionLink } from '../core/routing/links'
import { MemberCalculator } from '../components/MemberCalculator'
import { Arrow, Band, SectionHead } from '../components/ui'
import { YhteydenottoForm } from '../components/YhteydenottoForm'
import { prices } from '../data/uinti'

const benefits = [
  { icon: Clock3, title: 'Oma vuoro klo 17–19', text: 'Jäsenet saunovat ja uivat ensin, ennen kuin vuoro aukeaa kaikille kello 19.' },
  { icon: PiggyBank, title: `Uinti ${prices.jasenenUinti}\u00a0€ kerralta`, text: `Jäsenmaksu on ${prices.jasenmaksu}\u00a0€ vuodessa, ja jokainen uinti maksaa ${prices.jasenenUinti}\u00a0€. Uinnit laskutetaan keväällä.` },
  { icon: Flame, title: `Lämmitysvuorosta ${prices.lammityshyvitys} uintia`, text: 'Kun lämmität saunan, sinulle hyvitetään kymmenen uintikertaa – ja sauna pysyy kaikille auki.' },
  { icon: Vote, title: 'Äänesi kuuluu', text: 'Sääntömääräisessä vuosikokouksessa saunalla päätetään yhdessä maksuista ja toiminnasta.' },
]

export function JaseneksiPage() {
  return (
    <>
      <Band
        image="band-kiuas"
        phoneImage="band-kiuas-puhelin"
        alt="Puulämmitteinen kiuas, halkopinot ja auringonvalo saunan seinällä"
        focus={{ desktop: '50% 55%', phone: '45% 55%' }}
        eyebrow={`Jäsenmaksu ${prices.jasenmaksu}\u00a0€ / vuosi`}
        title="Liity jäseneksi – avanto on silloin vähän sinunkin"
        lead={`Oma vuoro kello 17–19, uinti ${prices.jasenenUinti}\u00a0€ kerralta ja hyvitys jokaisesta lämmitysvuorosta.`}
        actions={
          <>
            <SectionLink to="/jaseneksi#liity" className="btn btn-hehku">
              Ilmoittaudu jäseneksi
              <Arrow />
            </SectionLink>
            <SectionLink to="/jaseneksi#laskuri" className="btn btn-line-light">
              Laske hinta
            </SectionLink>
          </>
        }
      />

      <section aria-labelledby="edut-title" className="on-light py-16 md:py-24">
        <div className="wrap">
          <SectionHead
            id="edut-title"
            eyebrow="Mitä jäsenyys tuo"
            title="Säännöllinen avantouimari saa jäsenenä enemmän"
            lead="Kun käyt avannolla viikoittain, jäsenyys on edullisin tapa uida – ja samalla olet mukana pitämässä Kolmikannan avantosaunaa käynnissä."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {benefits.map((b) => (
              <li key={b.title} className="rounded-2xl border border-jaa bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-yo text-hehku">
                  <b.icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl text-yo">{b.title}</h3>
                <p className="mt-2 text-harmaa">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="laskuri" className="on-light border-t border-jaa bg-lumi-2 py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHead
              id="laskuri"
              eyebrow="Jäsenyyslaskuri"
              title="Kannattaako jäsenyys?"
              lead={`Kertakävijänä maksat ${prices.kertakavija}\u00a0€ kerralta. Jäsenenä maksat ${prices.jasenmaksu}\u00a0€ vuodessa ja ${prices.jasenenUinti}\u00a0€ kerralta. Siirrä liukusäädintä ja katso, kumpi on edullisempi.`}
            />
          </div>
          <div className="lg:col-span-8">
            <MemberCalculator />
          </div>
        </div>
      </section>

      <section aria-labelledby="liity" className="on-light py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHead id="liity" eyebrow="Näin liityt" title="Kolme askelta jäseneksi" />
            <ol className="mt-8 space-y-6">
              {[
                ['Ilmoita tietosi', 'Lähetä nimesi, postiosoitteesi ja puhelinnumerosi lomakkeella. Yhdistys tarvitsee ne laskutusta varten.'],
                ['Merkitse uintisi listaan', 'Kirjoita nimesi saunalla olevaan uintilistaan aina, kun uit.'],
                ['Maksa keväällä', `Jäsenmaksu ja uinnit (${prices.jasenenUinti}\u00a0€ / kerta) laskutetaan kauden lopulla. Lämmitysvuoroista saadut uinnit hyvitetään.`],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-yo font-display text-lg font-semibold text-hehku">{i + 1}</span>
                  <span>
                    <span className="block text-lg font-bold text-yo">{t}</span>
                    <span className="text-harmaa">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-jaa bg-lumi-2/60 p-5 sm:p-8">
              <h3 className="text-2xl text-yo">Jäsenilmoitus</h3>
              <p className="mt-2 mb-6 text-harmaa">Täytä tiedot, niin yhdistys lisää sinut jäsenrekisteriin.</p>
              <YhteydenottoForm topic="jasenyys" submitLabel="Lähetä jäsenilmoitus" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
