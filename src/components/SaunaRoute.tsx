/**
 * "Saunalta avantoon" – a tab-style walk through the place (Master Prompt §9 rules):
 *  - every panel sits in the same grid cell, so the area keeps the height of the tallest one and
 *    selecting a tab never moves the page below (tests/site/sauna-route.spec.ts);
 *  - unselected panels are visibility:hidden + inert;
 *  - not a service list, so hovering a tab only shows the hover style (no preview);
 *  - keyboard: arrow keys, Home and End move between tabs (automatic activation).
 */
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'

interface Stop {
  key: string
  tab: string
  title: string
  text: string
  image: ImageName
  alt: string
}

const stops: Stop[] = [
  {
    key: 'pukuhuone',
    tab: 'Pukuhuone',
    title: 'Omat pukuhuoneet naisille ja miehille',
    text: 'Ilta alkaa lämpimästä pukuhuoneesta. Saunan lämmittäjä laittaa pukuhuoneiden patterit lämpiämään, ja viimeiset lähtijät laskevat ne takaisin seitsemään asteeseen.',
    image: 'pukuhuone',
    alt: 'Hirsiseinäinen pukuhuone, penkit ja naulakot',
  },
  {
    key: 'sauna',
    tab: 'Sauna',
    title: 'Puulämmitteinen kiuas',
    text: 'Vanhan hirsisaunan kiuas lämmitetään puilla, ja halot ovat pinossa kiukaan vieressä. Sauna on sekasauna, joten löylyissä ollaan uima-asussa.',
    image: 'kiuas-ja-puut',
    alt: 'Musta puukiuas, halkopinot ja lauteiden reuna',
  },
  {
    key: 'pesuhuone',
    tab: 'Pesuhuone',
    title: 'Pesuhuone ja lämmityskalenteri',
    text: 'Pesuhuoneessa on vadit ja ämpärit peseytymiseen. Seinällä on kalenteri, johon jäsenet merkitsevät saunan lämmitysvuoronsa.',
    image: 'pesuhuone',
    alt: 'Saunan pesuhuone, värikkäitä pesuvateja ja ämpäreitä hyllyllä',
  },
  {
    key: 'polku',
    tab: 'Polku',
    title: 'Valaistu polku laiturille',
    text: 'Saunalta on muutaman askeleen matka kaiteelliselle laiturille. Pylväiden valot palavat illan uimareille ja sammuvat ajastimella kello 22.',
    image: 'polku-saunalta-avannolle',
    alt: 'Lumen reunustama polku saunalta laiturille, kaide ja pelastusrengas',
  },
  {
    key: 'avanto',
    tab: 'Avanto',
    title: 'Pumpulla sulana pidetty avanto',
    text: 'Pumppu pitää avannon auki pakkasillakin, ja portaat vievät veteen. Laiturilla on pelastusrengas – ja yksin ei avantoon mennä.',
    image: 'avanto-ja-pelastusrengas',
    alt: 'Avanto lumisen laiturin päässä, pelastusrengas kaiteessa ja sauna taustalla',
  },
]

export function SaunaRoute() {
  const [active, setActive] = useState(0)
  const id = useId()
  const tabs = useRef<Array<HTMLButtonElement | null>>([])

  const select = (i: number, focus = false) => {
    const next = (i + stops.length) % stops.length
    setActive(next)
    if (focus) tabs.current[next]?.focus()
  }

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: stops.length - 1 }
    if (e.key in map) {
      e.preventDefault()
      select(map[e.key], true)
    }
  }

  return (
    <div data-sauna-route="">
      <div role="tablist" aria-label="Saunalta avantoon" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
        {stops.map((s, i) => {
          const on = i === active
          return (
            <button
              key={s.key}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              type="button"
              id={`${id}-tab-${s.key}`}
              aria-selected={on}
              aria-controls={`${id}-panel-${s.key}`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`flex flex-none items-center gap-2.5 rounded-full border px-4 py-2.5 text-[0.95rem] font-bold transition-colors ${
                on ? 'border-yo bg-yo text-white' : 'border-jaa bg-white text-yo hover:border-sini hover:text-sini'
              }`}
            >
              <span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${on ? 'bg-hehku text-yo' : 'bg-lumi-2 text-harmaa'}`}>{i + 1}</span>
              {s.tab}
            </button>
          )
        })}
      </div>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)]" data-sauna-route-panels="">
        {stops.map((s, i) => {
          const on = i === active
          return (
            <div
              key={s.key}
              role="tabpanel"
              id={`${id}-panel-${s.key}`}
              aria-labelledby={`${id}-tab-${s.key}`}
              inert={!on}
              className={`grid gap-6 [grid-area:1/1] md:grid-cols-12 md:items-center md:gap-10 ${on ? 'visible' : 'invisible'}`}
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-yo-2 md:col-span-7">
                <ResponsiveImage name={s.image} alt={s.alt} sizes="(max-width: 47.99rem) calc(100vw - 2.5rem), (max-width: 79.99rem) 56vw, 42rem" fill imgClassName="h-full w-full object-cover" />
              </div>
              <div className="md:col-span-5">
                <p className="eyebrow text-kupari">
                  {i + 1} / {stops.length}
                </p>
                <h3 className="mt-3 text-[clamp(1.6rem,1.2rem+1.4vw,2.3rem)] text-yo">{s.title}</h3>
                <p className="mt-4 text-lg text-harmaa">{s.text}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
