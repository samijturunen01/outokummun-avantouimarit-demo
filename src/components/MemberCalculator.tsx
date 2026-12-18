/**
 * "Kannattaako jäsenyys?" – compares a season as a single-visit swimmer with a member, using the
 * fees confirmed on 11.10.2026 (src/data/uinti.ts). Pure arithmetic, no data leaves the page.
 */
import { useId, useState } from 'react'
import { prices } from '../data/uinti'

export function memberCost(visits: number, heatingShifts: number) {
  return prices.jasenmaksu + Math.max(0, visits - heatingShifts * prices.lammityshyvitys) * prices.jasenenUinti
}

export function visitorCost(visits: number, student: boolean) {
  return visits * (student ? prices.opiskelija : prices.kertakavija)
}

/** Fewest visits per season at which membership is cheaper, or null within 200 visits. */
export function breakEven(heatingShifts: number, student: boolean): number | null {
  for (let n = 1; n <= 200; n++) if (memberCost(n, heatingShifts) < visitorCost(n, student)) return n
  return null
}

export function MemberCalculator() {
  const id = useId()
  const [visits, setVisits] = useState(20)
  const [shifts, setShifts] = useState(0)
  const [student, setStudent] = useState(false)
  const member = memberCost(visits, shifts)
  const visitor = visitorCost(visits, student)
  const max = Math.max(member, visitor, 1)
  const even = breakEven(shifts, student)
  const cheaper = member < visitor ? 'member' : member > visitor ? 'visitor' : 'same'

  return (
    <div className="rounded-2xl border border-jaa bg-white p-5 sm:p-8" data-member-calculator="">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-7">
          <div>
            <label htmlFor={`${id}-visits`} className="field-label flex items-baseline justify-between text-yo">
              Uintikertoja kaudessa
              <output htmlFor={`${id}-visits`} className="font-display text-3xl font-semibold text-kupari">
                {visits}
              </output>
            </label>
            <input
              id={`${id}-visits`}
              type="range"
              min={1}
              max={90}
              value={visits}
              onChange={(e) => setVisits(Number(e.target.value))}
              className="mt-3 h-2 w-full accent-sini"
            />
            <p className="mt-1 flex justify-between text-xs text-harmaa" aria-hidden="true">
              <span>1</span>
              <span>Koko kausi kolmesti viikossa ≈ 85</span>
            </p>
          </div>
          <div>
            <label htmlFor={`${id}-shifts`} className="field-label flex items-baseline justify-between text-yo">
              Saunan lämmitysvuoroja
              <output htmlFor={`${id}-shifts`} className="font-display text-3xl font-semibold text-kupari">
                {shifts}
              </output>
            </label>
            <input
              id={`${id}-shifts`}
              type="range"
              min={0}
              max={8}
              value={shifts}
              onChange={(e) => setShifts(Number(e.target.value))}
              className="mt-3 h-2 w-full accent-sini"
            />
            <p className="mt-1 text-xs text-harmaa">Jäsenelle hyvitetään jokaisesta lämmitysvuorosta {prices.lammityshyvitys} uintia.</p>
          </div>
          <label className="flex cursor-pointer items-center gap-3 font-semibold text-yo">
            <input type="checkbox" checked={student} onChange={(e) => setStudent(e.target.checked)} className="h-5 w-5 accent-sini" />
            Vertaa opiskelijahintaan ({prices.opiskelija}&nbsp;€ / kerta)
          </label>
        </div>

        <div aria-live="polite">
          <dl className="space-y-5">
            {[
              { key: 'visitor', label: student ? 'Opiskelijana kertamaksuin' : 'Kertakävijänä', value: visitor, color: 'bg-hehku' },
              { key: 'member', label: 'Jäsenenä', value: member, color: 'bg-sini' },
            ].map((r) => (
              <div key={r.key}>
                <dt className="flex items-baseline justify-between font-semibold text-yo">
                  {r.label}
                  {cheaper === r.key && <span className="rounded-full bg-[#e3f5ec] px-2.5 py-0.5 text-xs font-bold text-[#11643d]">Edullisempi</span>}
                </dt>
                <dd className="mt-2">
                  <span className="block h-3 overflow-hidden rounded-full bg-lumi-2">
                    <span className={`block h-full rounded-full ${r.color} transition-[width] duration-500`} style={{ width: `${(r.value / max) * 100}%` }} />
                  </span>
                  <span className="mt-1.5 block font-display text-3xl font-semibold text-yo">{r.value}&nbsp;€</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 rounded-lg bg-lumi-2 p-4 text-yo">
            {even ? (
              <>
                Jäsenyys on edullisempi, kun uit kaudessa <strong>vähintään {even} kertaa</strong>
                {shifts > 0 ? ` ja lämmität saunan ${shifts} ${shifts === 1 ? 'kerran' : 'kertaa'}` : ''}.
              </>
            ) : (
              <>Opiskelijahinnalla kertamaksu on tällä määrällä edullisempi – jäsenyys tuo kuitenkin oman vuoron klo 17–19.</>
            )}
          </p>
        </div>
      </div>
      <p className="mt-6 text-sm text-harmaa">
        Laskuri on suuntaa-antava. Jäsenmaksu {prices.jasenmaksu}&nbsp;€ / vuosi ja jäsenen uinti {prices.jasenenUinti}&nbsp;€ / kerta, kertamaksu {prices.kertakavija}&nbsp;€ ja
        opiskelijoille {prices.opiskelija}&nbsp;€ (vahvistettu {prices.confirmed}).
      </p>
    </div>
  )
}
