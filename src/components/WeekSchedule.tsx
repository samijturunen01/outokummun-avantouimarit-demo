/**
 * The week at a glance: which evenings, and who swims when. Read from the same data as the live
 * status (src/data/uinti.ts), so the two can never disagree.
 */
import { slots, swimDays, weekdayNames, weekdayShort, formatTime, type Weekday } from '../data/uinti'

const week: Weekday[] = [1, 2, 3, 4, 5, 6, 0]

function SlotBlock({ who, from, to, label, compact = false }: (typeof slots)[number] & { compact?: boolean }) {
  const members = who === 'jasenet'
  return (
    <div className={`min-w-0 rounded-lg ${compact ? 'px-1.5 py-2 text-center' : 'px-2.5 py-2 sm:px-3 sm:py-2.5'} ${members ? 'bg-sini text-white' : 'bg-hehku text-yo'}`}>
      <p className={`font-bold uppercase opacity-90 ${compact ? 'text-[0.62rem] tracking-[0.02em]' : 'text-[0.7rem] tracking-[0.03em] sm:text-[0.78rem] sm:tracking-wide'}`}>{members ? 'Jäsenet' : 'Kaikki'}</p>
      <p className={`nowrap font-display leading-tight font-semibold ${compact ? 'text-base' : 'text-lg'}`}>
        {formatTime(from)}–{formatTime(to)}
      </p>
      <span className="sr-only">{label}</span>
    </div>
  )
}

export function WeekSchedule() {
  return (
    <div className="rounded-2xl border border-jaa bg-white p-4 sm:p-6" data-week-schedule="">
      <h3 className="sr-only">Uinti-illat viikonpäivittäin</h3>
      {/* Phones: only the three evenings. */}
      <ul className="grid gap-3 md:hidden">
        {swimDays
          .slice()
          .sort((a, b) => (a || 7) - (b || 7))
          .map((d) => (
            <li key={d} className="grid grid-cols-[5rem_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[6.5rem_minmax(0,1fr)_minmax(0,1fr)]">
              <p className="font-display text-base font-semibold text-yo capitalize sm:text-lg">{weekdayNames[d]}</p>
              {slots.map((s) => (
                <SlotBlock key={s.who} {...s} />
              ))}
            </li>
          ))}
      </ul>
      {/* Wider screens: the whole week, so the rhythm is obvious. */}
      <ol className="hidden grid-cols-7 gap-2 md:grid" aria-label="Viikko maanantaista sunnuntaihin">
        {week.map((d) => {
          const on = swimDays.includes(d)
          return (
            <li key={d} className={`flex min-h-[13rem] min-w-0 flex-col gap-2 rounded-xl p-1.5 ${on ? 'bg-lumi-2' : 'bg-lumi'}`}>
              <p className={`text-center text-sm font-bold tracking-wider uppercase ${on ? 'text-yo' : 'text-harmaa'}`}>
                <abbr title={weekdayNames[d]} className="no-underline">
                  {weekdayShort[d]}
                </abbr>
              </p>
              {on ? (
                slots.map((s) => <SlotBlock key={s.who} {...s} compact />)
              ) : (
                <p className="mt-auto mb-auto text-center text-sm text-harmaa">
                  <span aria-hidden="true">–</span>
                  <span className="sr-only">ei uintia</span>
                </p>
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-harmaa">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm bg-sini" aria-hidden="true" /> Jäsenvuoro
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm bg-hehku" aria-hidden="true" /> Kaikille avoin vuoro (kertakävijät ja opiskelijat)
        </span>
      </p>
    </div>
  )
}
