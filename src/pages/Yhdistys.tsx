import { Link } from 'react-router'
import { Check } from 'lucide-react'
import { ExternalLink } from '../core/media/links'
import { StepLine } from '../components/Brand'
import { Arrow, Band, Photo, SectionHead } from '../components/ui'
import { facebookGroup, prices } from '../data/uinti'

/** Only dated, verified moments (docs/CONTENT_SOURCES.md) – the founding year is not known. */
const timeline = [
  { year: '2013', text: 'Outokumpulaisten avantouimareiden Facebook-ryhmä perustetaan. Siitä tulee yhdistyksen ilmoitustaulu.' },
  { year: '2016', text: 'Paikallislehden ilmoitus: Outokummun avantouimarit aloittavat uintikauden Kolmikannan saunalla – uintipäivät tiistai, torstai ja sunnuntai.' },
  { year: '2018', text: 'Sääntömääräinen vuosikokous pidetään 28.10. Kolmikannan saunalla – syksyinen kokous saunalla on yhä yhdistyksen tapa.' },
  { year: '2023', text: 'Kausi päätetään makkaranpaistoon – perinne, joka jatkuu.' },
  { year: '2026', text: `Vuosikokous vahvistaa maksut 11.10.: jäsenmaksu ${prices.jasenmaksu}\u00a0€, kertamaksu ${prices.kertakavija}\u00a0€ ja opiskelijoille ${prices.opiskelija}\u00a0€.` },
]

const rules = [
  'Yksin ei mennä avantoon.',
  'Sekasaunassa ollaan uima-asussa.',
  'Toisten arvostelu, mollaaminen sekä politiikka- ja uskontokiistat jätetään saunan ulkopuolelle.',
  'Yhteinen sauna kuuluu kaikille – noudatetaan yhteisiä pelisääntöjä, ei omia.',
]

const checklist = [
  'Merkitse lämmitysvuorosi pesuhuoneen kalenteriin.',
  'Lämmittäjä laittaa pukuhuoneiden patterit lämpiämään, viimeiset lähtijät säätävät ne 7 asteeseen.',
  'Saunan päädyn katkaisijaa ei saa kääntää 0-asentoon – muuten avannon pumppu jäätyy.',
  'Kuistin avantoon päin olevan ulkovalon saa sammutettua irrottamalla pistokkeen.',
  'Pylväiden valot sammuvat ajastimella kello 22.',
  'Viimeinen lähtijä palauttaa avaimen Hotelli Kummun respaan tai kahvioon viimeistään seuraavana päivänä kello 18.',
  'Sytykkeitä saa tuoda – niitä on usein vähänlaisesti.',
]

export function YhdistysPage() {
  return (
    <>
      <Band
        image="band-kevatilta"
        phoneImage="band-kevatilta-puhelin"
        alt="Kolmikannan laituri ja tyyni järvi kevätillan valossa, koivuja rannalla"
        focus={{ desktop: '50% 55%', phone: '55% 55%' }}
        eyebrow="Outokummun Avantouimarit ry"
        title="Yhdistys, joka pitää avannon auki"
        lead="Talkoovoimin lämpiävä sauna, yhteiset pelisäännöt ja vuosikokous saunalla joka lokakuu."
        actions={
          <Link to="/jaseneksi" className="btn btn-hehku">
            Liity jäseneksi
            <Arrow />
          </Link>
        }
      />

      <section aria-labelledby="toiminta-title" className="on-light py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHead
              id="toiminta-title"
              eyebrow="Mitä teemme"
              title="Avanto auki, sauna lämpimänä"
              lead="Outokummun Avantouimarit ry ylläpitää avantoa Kolmikannan leirikeskuksessa ja huolehtii, että vanha puusauna lämpiää kolmena iltana viikossa koko kauden."
            />
            <p className="mt-6 text-lg text-harmaa">
              Saunan lämmittävät jäsenet vuorotellen. Yhteisistä käytännöistä, kuten avainten palautuksesta, sovitaan yhdessä, ja yhteyttä pidetään leirikeskuksen yrittäjään.
              Tiedotus kulkee{' '}
              <ExternalLink href={facebookGroup.url} className="link">
                Facebook-ryhmässä
              </ExternalLink>
              , jossa on yli 300 avantouimaria.
            </p>
          </div>
          <div className="lg:col-span-7">
            <h3 className="eyebrow text-kupari">Vuosien varrelta</h3>
            <ol className="relative mt-6 border-l-2 border-jaa">
              {timeline.map((t) => (
                <li key={t.year} className="relative pb-8 pl-8 last:pb-0">
                  <span aria-hidden="true" className="absolute top-1.5 -left-[9px] h-4 w-4 rounded-full border-[3px] border-lumi bg-sini" />
                  <p className="font-display text-3xl leading-none font-semibold text-yo">{t.year}</p>
                  <p className="mt-2 max-w-xl text-harmaa">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="pelisaannot" className="on-dark bg-yo py-16 text-white md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHead id="pelisaannot" tone="dark" eyebrow="Pelisäännöt" title="Avantosauna – hyvän mielen paikka" />
            <blockquote className="mt-8 border-l-4 border-hehku pl-5 text-lg text-white/90">
              <p>
                ”Avantouinti ja sauna ovat monelle paikka rentoutua, palautua, tavata ihmisiä ja hakea hyvää oloa arjen keskelle. … Tehdään yhdessä saunasta
                paikka, jonne jokaisen on mukava tulla!”
              </p>
              <p className="mt-3 text-base text-white/70">– Marko K. yhdistyksen Facebook-ryhmässä 15.11.2026</p>
            </blockquote>
          </div>
          <div className="lg:col-span-6">
            <ul className="steps-list space-y-4 text-lg">
              {rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <StepLine className="mt-10 text-hehku" width={180} />
          </div>
        </div>
      </section>

      <section aria-labelledby="muistilista" className="on-light py-16 md:py-24">
        <div className="wrap grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHead
              id="muistilista"
              eyebrow="Jäsenille"
              title="Lämmittäjän ja viimeisen lähtijän muistilista"
              lead={`Lämmitysvuoro on pieni työ, josta on hyötyä kaikille – ja siitä hyvitetään ${prices.lammityshyvitys} uintia. Nämä ohjeet on sovittu yhdessä.`}
            />
            <ul className="mt-8 divide-y divide-jaa rounded-2xl border border-jaa bg-white">
              {checklist.map((c) => (
                <li key={c} className="flex gap-4 p-4 sm:p-5">
                  <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-[#e3f5ec] text-[#11643d]">
                    <Check size={16} aria-hidden="true" />
                  </span>
                  <span className="text-yo">{c}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-harmaa">
              Ohjeet tarkentuvat kauden mittaan. Ajantasaisin tieto on aina{' '}
              <ExternalLink href={facebookGroup.url} className="link">
                Facebook-ryhmässä
              </ExternalLink>
              .
            </p>
          </div>
          <div className="grid gap-4 lg:col-span-5">
            <Photo
              name="tulipesan-hehku"
              alt="Kiukaan tulipesän hehku pimeässä saunassa"
              sizes="(max-width: 63.99rem) calc(100vw - 2.5rem), 30rem"
              ratio="aspect-[4/3]"
              caption="Kiuas lämpiää – sauna on valmis noin kahdessa tunnissa."
            />
            <div className="rounded-2xl bg-hirsi p-6 text-white">
              <p className="font-display text-2xl">Voisitko lämmittää saunan joskus?</p>
              <p className="mt-2 text-white/80">Ilmoittaudu lämmittäjäksi lomakkeella, niin yhdistys ottaa yhteyttä.</p>
              <Link to="/yhteystiedot?aihe=lammitys#lomake" className="btn btn-hehku mt-5">
                Ilmoittaudu lämmittäjäksi
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="kokous-title" className="on-light border-t border-jaa bg-lumi-2 py-16 md:py-20">
        <div className="wrap grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionHead
              id="kokous-title"
              eyebrow="Vuosikokous"
              title="Päätökset tehdään saunalla"
              lead="Yhdistyksen sääntömääräinen vuosikokous pidetään joka syksy lokakuussa Kolmikannan saunalla. Viimeksi kokous pidettiin 11.10.2026 kello 16.30, ja siinä vahvistettiin kauden maksut."
            />
          </div>
          <div className="md:col-span-5">
            <Photo
              name="kauden-paattajaismakkarat"
              alt="Makkarat paistumassa grillissä avantokauden päättäjäisissä"
              sizes="(max-width: 47.99rem) calc(100vw - 2.5rem), 28rem"
              ratio="aspect-[16/10]"
              caption="Kauden päättäjäiset huhtikuun lopussa."
            />
          </div>
        </div>
      </section>
    </>
  )
}
