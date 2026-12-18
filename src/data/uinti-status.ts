/**
 * Live swim status ("Avanto auki nyt", "Seuraava uinti-ilta torstaina …") – Master Prompt §7
 * "Live open status". Always computed in Finnish time (Europe/Helsinki), whatever the visitor's
 * own time zone, from the same data as the visible schedule (./uinti.ts).
 * Pure functions: unit-tested in uinti-status.test.ts, rendered only in the browser.
 */
import { eveningEnd, eveningStart, formatTime, noSwimDates, season, slots, swimDays, type Weekday } from './uinti'

export interface HelsinkiMoment {
  /** ISO date in Finland, e.g. 2026-12-18. */
  iso: string
  weekday: Weekday
  /** Minutes after midnight, Finnish time. */
  minutes: number
}

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Helsinki',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

/** The moment as a Finnish wall-clock date and time. */
export function helsinkiMoment(date: Date): HelsinkiMoment {
  const parts = Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]))
  const iso = `${parts.year}-${parts.month}-${parts.day}`
  return { iso, weekday: weekdayOf(iso), minutes: Number(parts.hour) * 60 + Number(parts.minute) }
}

function weekdayOf(iso: string): Weekday {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() as Weekday
}

function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10)
}

const inSeason = (iso: string) => iso >= season.start && iso <= season.end

/** A swim evening is held on this date (season, weekday and announced exceptions). */
export function isSwimDay(iso: string): boolean {
  return inSeason(iso) && swimDays.includes(weekdayOf(iso)) && !(iso in noSwimDates)
}

const essive = ['sunnuntaina', 'maanantaina', 'tiistaina', 'keskiviikkona', 'torstaina', 'perjantaina', 'lauantaina'] as const

/** "tänään", "huomenna", "torstaina" or – a week or more ahead – "sunnuntaina 11.10.". */
export function dayLabel(fromIso: string, iso: string): string {
  const diff = Math.round((Date.parse(iso) - Date.parse(fromIso)) / 86_400_000)
  if (diff === 0) return 'tänään'
  if (diff === 1) return 'huomenna'
  const name = essive[weekdayOf(iso)]
  if (diff < 7) return name
  const [, m, d] = iso.split('-').map(Number)
  return `${name} ${d}.${m}.`
}

export type SwimStatusKind = 'members' | 'open' | 'today' | 'next' | 'offseason'

export interface SwimStatus {
  kind: SwimStatusKind
  /** True while swimming is going on (members' or open turn). */
  live: boolean
  headline: string
  detail: string
}

const range = (from: number, to: number) => `${formatTime(from)}–${formatTime(to)}`
const evening = range(eveningStart, eveningEnd)
const [memberSlot, openSlot] = slots

/** The next swim evening on or after `iso` (inclusive), within the current season. */
export function nextSwimDay(iso: string): string | null {
  for (let i = 0; i < 400; i++) {
    const day = addDays(iso, i)
    if (day > season.end) return null
    if (isSwimDay(day)) return day
  }
  return null
}

export function swimStatus(now: Date): SwimStatus {
  const { iso, minutes } = helsinkiMoment(now)

  if (isSwimDay(iso) && minutes < eveningEnd) {
    if (minutes < eveningStart) {
      return {
        kind: 'today',
        live: false,
        headline: `Tänään uinti-ilta klo ${evening}`,
        detail: `Jäsenet klo ${range(memberSlot.from, memberSlot.to)}, kaikki kävijät klo ${range(openSlot.from, openSlot.to)}.`,
      }
    }
    if (minutes < openSlot.from) {
      return {
        kind: 'members',
        live: true,
        headline: `Nyt jäsenvuoro – avoin vuoro alkaa klo ${formatTime(openSlot.from)}`,
        detail: `Kertakävijät ja opiskelijat ovat tervetulleita klo ${range(openSlot.from, openSlot.to)}.`,
      }
    }
    return {
      kind: 'open',
      live: true,
      headline: `Avanto auki nyt – tervetuloa klo ${formatTime(openSlot.to)} asti`,
      detail: 'Kaikille avoin vuoro on käynnissä Kolmikannan vanhalla saunalla.',
    }
  }

  const from = addDays(iso, 1)
  const next = nextSwimDay(isSwimDay(iso) ? from : iso)
  if (!next) {
    return {
      kind: 'offseason',
      live: false,
      headline: 'Uintikausi on tauolla',
      detail: 'Uusi kausi alkaa lokakuussa. Aloituspäivä ilmoitetaan Facebook-ryhmässä.',
    }
  }
  // An announced exception between now and the next evening explains the gap ("Jouluaattona …").
  const skipped = Object.keys(noSwimDates).find((day) => day >= iso && day < next)
  const note = skipped ? noSwimDates[skipped] : undefined
  const when = dayLabel(iso, next)
  return {
    kind: 'next',
    live: false,
    headline: `Seuraava uinti-ilta ${when} klo ${evening}`,
    detail: note ? `${note}.` : `Jäsenet klo ${range(memberSlot.from, memberSlot.to)}, kaikki kävijät klo ${range(openSlot.from, openSlot.to)}.`,
  }
}
