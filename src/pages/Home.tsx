import { useEffect, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { Flame, Lightbulb, ShieldCheck, Waves } from 'lucide-react'
import { track } from '../core/analytics'
import { endIntro, hasIntro } from '../core/intro'
import { fallbackSrcFor, imageEntry, ResponsiveImage, srcSetFor } from '../core/media/ResponsiveImage'
import { ExternalLink } from '../core/media/links'
import { StepLine } from '../components/Brand'
import { LiveStatusCard, LiveStatusChip } from '../components/LiveStatus'
import { Arrow, Photo, SectionHead } from '../components/ui'
import { WeekSchedule } from '../components/WeekSchedule'
import { directionsUrl, facebookGroup, prices } from '../data/uinti'

/** Hero photo: wide night shot on desktop, a portrait crop of the same photo on phones. */
function HeroPicture() {
  const wide = imageEntry('hero-laituri-yo')!
  return (
    <picture className="absolute inset-0 -z-20">
      <source media="(max-width: 47.99rem)" type="image/webp" srcSet={srcSetFor('hero-laituri-yo-puhelin')} sizes="140vw" />
      <source type="image/webp" srcSet={srcSetFor('hero-laituri-yo')} sizes="(max-width: 79.99rem) 150vw, 100vw" />
      <img
        src={fallbackSrcFor('hero-laituri-yo')}
        alt="Kolmikannan avantolaituri valaistuna marraskuun illassa, koivut ja tumma järvi taustalla"
        width={wide.width}
        height={wide.height}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="h-full w-full object-cover object-[50%_45%]"
      />
    </picture>
  )
}

const thumbs = [
  { name: 'avantoportaat-jaassa', alt: 'Jäiset portaat laskeutuvat avantoon', label: 'Avanto', to: '/avantosauna' },
  { name: 'kiuas-ja-puut', alt: 'Puulämmitteinen kiuas ja halkopinot saunassa', label: 'Puusauna', to: '/avantosauna' },
  { name: 'saunarakennus-talvella', alt: 'Kolmikannan vanha hirsisauna lumisena talvipäivänä', label: 'Vanha sauna', to: '/avantosauna' },
] as const

function Hero() {
  // The signature moment is pure CSS (html.intro); end it when it has played so a later
  // in-page re-render never replays it.
  useEffect(() => {
    if (!hasIntro()) return
    const t = setTimeout(endIntro, 1600)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      aria-labelledby="hero-title"
      data-hero=""
      className="relative isolate flex min-h-[calc(100svh-4.5rem-3.75rem)] flex-col overflow-hidden bg-yo text-white md:min-h-[min(calc(100svh-4.5rem),56rem)] [--lamp-x:42%] [--lamp-y:34%] md:[--lamp-x:44%] md:[--lamp-y:36%]"
    >
      <HeroPicture />
      {/* Scrims: night blue from the text side and from the bottom (thumbnails). */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(11_22_40/0.97)_0%,rgb(11_22_40/0.88)_38%,rgb(11_22_40/0.15)_68%,rgb(11_22_40/0.35)_100%)] md:bg-[linear-gradient(to_right,rgb(11_22_40/0.94)_0%,rgb(11_22_40/0.8)_34%,rgb(11_22_40/0.1)_62%),linear-gradient(to_top,rgb(11_22_40/0.85)_0%,transparent_32%)]" />
      <div aria-hidden="true" className="hero-glow -z-10" />
      <div aria-hidden="true" className="hero-night -z-10" />

      <div className="wrap flex flex-1 flex-col justify-end pt-6 pb-4 md:justify-center md:pt-14 md:pb-40 lg:pb-14">
        <div className="max-w-[37rem]">
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-hehku">
            <StepLine draw width={56} className="flex-none" />
            Kolmikanta · Outokumpu
          </p>
          <h1 id="hero-title" className="mt-4 text-[clamp(2rem,1.1rem+4.2vw,min(4.6rem,9.5svh))] text-white">
            Avantouintia ja puusaunan löylyjä Kolmikannassa
          </h1>
          <p className="mt-3 text-base text-white/90 sm:mt-4 sm:text-xl">
            Avanto auki ja vanha hirsisauna lämpimänä tiistaisin, torstaisin ja sunnuntaisin. Kokeilemaan pääset ilman ilmoittautumista –
            kertamaksu {prices.kertakavija}&nbsp;€, opiskelijoille {prices.opiskelija}&nbsp;€.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3">
            <Link to="/kokeile-avantoa" className="btn btn-hehku max-sm:min-h-11 max-sm:px-4 max-sm:text-[0.95rem]" onClick={() => track('cta_click', { location: 'hero', label: 'tule_kokeilemaan' })}>
              Tule kokeilemaan
              <Arrow />
            </Link>
            <Link to="/jaseneksi" className="btn btn-line-light max-sm:min-h-11 max-sm:px-4 max-sm:text-[0.95rem]" onClick={() => track('cta_click', { location: 'hero', label: 'jaseneksi' })}>
              Liity jäseneksi
            </Link>
          </div>
          <LiveStatusChip className="mt-4 text-[0.9rem] sm:mt-5 sm:text-[0.95rem]" />
        </div>
      </div>

      {/* Full-bleed hybrid: three more views of the place over the photo's lower edge. */}
      <div className="wrap relative pb-4 md:absolute md:inset-x-0 md:bottom-0 md:pb-8">
        <ul className="grid grid-cols-3 gap-2 md:ml-auto md:max-w-[34rem] md:gap-3 lg:max-w-[23rem] xl:max-w-[31rem]">
          {thumbs.map((t) => (
            <li key={t.name}>
              <Link
                to={t.to}
                className="group block overflow-hidden rounded-lg ring-1 ring-white/25 transition hover:ring-2 hover:ring-hehku"
                onClick={() => track('cta_click', { location: 'hero_strip', label: t.label })}
              >
                <span className="relative block aspect-[16/10] md:aspect-[5/4]">
                  <ResponsiveImage name={t.name} alt={t.alt} sizes="(max-width: 47.99rem) 31vw, 11rem" fill imgClassName="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </span>
                <span className="block bg-yo/90 px-2 py-1 text-[0.78rem] font-semibold text-white md:px-2.5 md:py-1.5 md:text-sm">{t.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Evenings() {
  return (
    <section aria-labelledby="illat-title" className="on-light py-20 md:py-28">
      <div className="wrap grid gap-12 xl:grid-cols-12 xl:gap-16">
        <div className="xl:col-span-5">
          <SectionHead
            id="illat-title"
            eyebrow="Kolme iltaa viikossa"
            title="Ensin jäsenet, sitten kaikki"
            lead="Uinti-illat alkavat kello 17. Jäsenet saunovat ja uivat ensin, ja kello 19 vuoro aukeaa kaikille: kertakävijöille, opiskelijoille ja paikkakunnalla vieraileville."
          />
          <LiveStatusCard className="mt-8 rounded-xl border border-jaa bg-white p-5" />
          <p className="mt-5 text-harmaa">
            Kausi kestää lokakuusta huhtikuun loppuun. Poikkeuksista kerrotaan{' '}
            <ExternalLink href={facebookGroup.url} className="link">
              yhdistyksen Facebook-ryhmässä
            </ExternalLink>
            .
          </p>
        </div>
        <div className="xl:col-span-7">
          <WeekSchedule />
        </div>
      </div>
    </section>
  )
}

function Prices() {
  const rows = [
    { who: 'Kertakävijä', price: `${prices.kertakavija}\u00a0€`, unit: 'kerta', note: 'Avoin vuoro klo 19–21' },
    { who: 'Opiskelija', price: `${prices.opiskelija}\u00a0€`, unit: 'kerta', note: 'Avoin vuoro klo 19–21' },
    { who: 'Jäsen', price: `${prices.jasenmaksu}\u00a0€`, unit: 'vuosi', note: `+ ${prices.jasenenUinti}\u00a0€ uinti · oma vuoro klo 17–19` },
  ]
  return (
    <section aria-labelledby="hinnat-title" className="on-dark relative overflow-hidden bg-yo py-20 text-white md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgb(43_76_153/0.55),transparent_65%)]" />
      <div className="wrap relative">
        <SectionHead
          id="hinnat-title"
          tone="dark"
          eyebrow="Hinnat kaudella 2026–2027"
          title="Löylyt ja avanto muutamalla eurolla"
          lead={`Maksut vahvistettiin yhdistyksen kokouksessa ${prices.confirmed}. Kertamaksun voi maksaa saunalla käteisellä lippaaseen tai MobilePaylla.`}
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {rows.map((r, i) => (
            <li key={r.who} className={`relative rounded-2xl border p-7 ${i === 2 ? 'border-hehku/60 bg-yo-3' : 'border-white/15 bg-yo-2'}`}>
              <p className="eyebrow text-sini-vaalea">{r.who}</p>
              <p className="mt-3 font-display text-6xl leading-none font-semibold text-white">
                {r.price}
                <span className="ml-2 font-sans text-lg font-semibold text-white/75">/ {r.unit}</span>
              </p>
              <p className="mt-4 text-white/85">{r.note}</p>
              {i === 2 && <p className="mt-2 text-sm text-hehku-2">Saunan lämmitysvuorosta hyvitetään {prices.lammityshyvitys} uintia.</p>}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/kokeile-avantoa" className="btn btn-hehku">
            Lue ensikertalaisen ohjeet
            <Arrow />
          </Link>
          <Link to="/jaseneksi#laskuri" className="btn btn-line-light">
            Laske, kannattaako jäsenyys
          </Link>
        </div>
      </div>
    </section>
  )
}

function Place() {
  const features = [
    { icon: Flame, title: 'Puulämmitteinen kiuas', text: 'Vanhan hirsisaunan kiuas lämmitetään puilla – talkoovoimin.' },
    { icon: Waves, title: 'Avanto pysyy auki', text: 'Pumppu pitää avannon sulana pakkasillakin, ja portaat vievät veteen.' },
    { icon: Lightbulb, title: 'Valaistu laituri', text: 'Polku ja laituri ovat valaistuja pimeinäkin iltoina.' },
    { icon: ShieldCheck, title: 'Omat pukuhuoneet', text: 'Naisilla ja miehillä on omat pukuhuoneet, saunassa ollaan uima-asussa.' },
  ]
  return (
    <section aria-labelledby="paikka-title" className="on-light py-20 md:py-28">
      <div className="wrap grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="grid grid-cols-6 gap-3 lg:col-span-7">
          <Photo
            className="col-span-6"
            name="saunarakennus-talvella"
            alt="Kolmikannan vanha hirsisauna, pelastusrengas seinällä ja lunta pihalla"
            sizes="(max-width: 63.99rem) calc(100vw - 2.5rem), 42rem"
            ratio="aspect-[16/10]"
          />
          <Photo className="col-span-3" name="pukuhuone" alt="Saunan pukuhuone penkkeineen ja naulakoineen" sizes="(max-width: 63.99rem) 46vw, 21rem" ratio="aspect-[4/3]" />
          <Photo className="col-span-3" name="avanto-pumpun-pyorre" alt="Avannon tumma vesi ja jääreunat pumpun pitämänä sulana" sizes="(max-width: 63.99rem) 46vw, 21rem" ratio="aspect-[4/3]" />
        </div>
        <div className="lg:col-span-5 lg:pt-6">
          <SectionHead
            id="paikka-title"
            eyebrow="Kolmikannan vanha sauna"
            title="Hirsisauna ja oma avanto järven rannalla"
            lead="Avantosauna on Kolmikannan leirikeskuksessa, noin kuuden kilometrin päässä Outokummun keskustasta. Saunalta on lyhyt valaistu polku laiturille ja avantoon."
          />
          <ul className="mt-8 space-y-5">
            {features.map((f) => (
              <li key={f.title} className="flex gap-4">
                <span className="mt-0.5 grid h-10 w-10 flex-none place-items-center rounded-lg bg-yo text-hehku">
                  <f.icon size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold text-yo">{f.title}</span>
                  <span className="text-harmaa">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link to="/avantosauna" className="btn btn-yo mt-9">
            Tutustu avantosaunaan
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  )
}

function FirstTime() {
  const steps = [
    { t: 'Tule klo 19 Kolmikantaan', d: 'Tiistaina, torstaina tai sunnuntaina. Ilmoittautumista ei tarvita.' },
    { t: 'Maksa kertamaksu', d: `${prices.kertakavija}\u00a0€, opiskelijat ${prices.opiskelija}\u00a0€ – käteisellä lippaaseen tai MobilePaylla.` },
    { t: 'Lämmittele löylyissä', d: 'Sekasaunassa ollaan uima-asussa. Ota pyyhe mukaan.' },
    { t: 'Portaita avantoon', d: 'Rauhassa ja aina niin, että paikalla on muitakin. Yksin ei avantoon mennä.' },
  ]
  return (
    <section aria-labelledby="eka-title" className="on-light border-t border-jaa bg-lumi-2 py-20 md:py-28">
      <div className="wrap">
        <SectionHead id="eka-title" eyebrow="Ensimmäistä kertaa?" title="Neljä askelta avantoon" />
        {/* The steps descend like the avanto stairs – the brand motif as layout. */}
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {steps.map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-jaa bg-white p-6 lg:[margin-top:calc(var(--i)*2.25rem)]" style={{ '--i': i } as CSSProperties}>
              <span className="font-display text-5xl leading-none font-semibold text-kupari">{i + 1}</span>
              <h3 className="mt-4 text-xl text-yo">{s.t}</h3>
              <p className="mt-2 text-harmaa">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link to="/kokeile-avantoa#ensikertalaiselle" className="btn btn-yo">
            Ensikertalaisen opas
            <Arrow />
          </Link>
          <Link to="/kokeile-avantoa#kysymykset" className="link">
            Usein kysytyt kysymykset
          </Link>
        </div>
      </div>
    </section>
  )
}

function Community() {
  return (
    <section aria-labelledby="talkoot-title" className="on-dark relative overflow-hidden bg-hirsi py-20 text-white md:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHead
            id="talkoot-title"
            tone="dark"
            eyebrow="Talkoovoimin"
            title="Joka illan löylyt ovat jonkun jäsenen lämmittämät"
            lead={`Yhdistyksen jäsenet lämmittävät saunan vuorotellen ja merkitsevät vuoronsa pesuhuoneen kalenteriin. Jokaisesta lämmitysvuorosta hyvitetään ${prices.lammityshyvitys} uintia – ja sauna pysyy auki kaikille.`}
          />
          <blockquote className="mt-10 border-l-4 border-hehku pl-5">
            <p className="font-display text-2xl text-white sm:text-3xl">”Avanto on talvisin aikamoinen henkireikä.”</p>
            <p className="mt-3 text-white/75">– Marko K., avantouimari, yhdistyksen Facebook-ryhmässä lokakuussa 2026</p>
          </blockquote>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/jaseneksi" className="btn btn-hehku">
              Liity jäseneksi
              <Arrow />
            </Link>
            <Link to="/yhdistys" className="btn btn-line-light">
              Tutustu yhdistykseen
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-3 lg:col-span-6">
          <Photo className="col-span-3" name="kiuas-ja-puut" alt="Kiuas ja pinotut halot saunan nurkassa" sizes="(max-width: 63.99rem) 58vw, 21rem" ratio="aspect-[3/4]" focus="40% 50%" />
          <div className="col-span-2 grid gap-3 self-end">
            <Photo name="kauden-paattajaismakkarat" alt="Makkarat paistumassa grillissä kauden päättäjäisissä" sizes="(max-width: 63.99rem) 38vw, 14rem" ratio="aspect-square" />
            <p className="text-sm text-white/75">Kausi päätetään perinteisesti makkaranpaistoon.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section aria-labelledby="lopuksi-title" className="relative isolate overflow-hidden bg-yo py-24 text-white md:py-32">
      <div className="absolute inset-0 -z-20">
        <ResponsiveImage name="avanto-iltahamarissa" alt="" sizes="100vw" fill imgClassName="h-full w-full object-cover object-[50%_60%]" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(11_22_40/0.93),rgb(11_22_40/0.72)_55%,rgb(11_22_40/0.4))]" />
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="eyebrow text-hehku">Avantosauna – hyvän mielen paikka</p>
          <h2 id="lopuksi-title" className="mt-4 text-[clamp(2.2rem,1.3rem+3.6vw,4rem)] text-white">
            Nähdään avannolla.
          </h2>
          <p className="mt-5 text-lg text-white/90">
            Ensimmäinen kerta on helpoin, kun tulee kaikille avoimelle vuorolle kello 19. Ota pyyhe ja uima-asu – löylyt ovat valmiina.
          </p>
          <LiveStatusChip className="mt-6" />
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-hehku"
              onClick={() => track('directions_click', { location: 'home_closing' })}
            >
              Reittiohje Kolmikantaan
              <span className="sr-only"> (avautuu uuteen välilehteen)</span>
              <Arrow />
            </a>
            <Link to="/yhteystiedot" className="btn btn-line-light">
              Kysy lisää
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Evenings />
      <Prices />
      <Place />
      <FirstTime />
      <Community />
      <Closing />
    </>
  )
}
