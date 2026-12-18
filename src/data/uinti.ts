/**
 * Verified swimming schedule, prices and place facts – the single source for every page, the
 * live status and the tests. Sources and check dates: docs/CONTENT_SOURCES.md.
 *
 * Keep it pure data (no React): the live status logic and the unit tests import it.
 */

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = sunday (Date.getDay order)

export interface Slot {
  /** Minutes after midnight, Finnish time. */
  from: number
  to: number
  who: 'jasenet' | 'kaikki'
  label: string
}

/** Swim evenings: tiistai, torstai, sunnuntai (admins, Facebook group 2.10.2025, 14.2.2026, 24.9.2026). */
export const swimDays: readonly Weekday[] = [2, 4, 0]

/** 17–19 members, 19–21 students and other visitors (admins, 18.2.2025 and 14.2.2026). */
export const slots: readonly Slot[] = [
  { from: 17 * 60, to: 19 * 60, who: 'jasenet', label: 'Jäsenvuoro' },
  { from: 19 * 60, to: 21 * 60, who: 'kaikki', label: 'Kaikille avoin vuoro' },
]

export const eveningStart = slots[0].from
export const eveningEnd = slots[slots.length - 1].to

/**
 * The current season. The 2026–2027 season opened on sunday 11.10.2026 (admin post 24.9.2026).
 * The end date is not announced yet: the previous seasons ended on 30.4. (2024 and 2026), so the
 * status uses 30.4.2027 – confirm with the association (docs/CONTENT_SOURCES.md).
 */
export const season = {
  start: '2026-10-11',
  end: '2027-04-30',
  label: '2026–2027',
}

/** Announced evenings without swimming (ISO dates, Finnish calendar). */
export const noSwimDates: Readonly<Record<string, string>> = {
  // Admin post 24.9.2026: no swimming on the first tuesday of the season.
  '2026-10-13': 'Tiistaina 13.10. ei uintia',
  // Admin post 15.12.2026: the sauna is not heated on Christmas Eve; New Year as usual.
  '2026-12-24': 'Jouluaattona sauna ei lämpiä',
}

export const weekdayNames = ['sunnuntai', 'maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai'] as const
export const weekdayShort = ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'] as const

/** Fees confirmed at the association's meeting on 11.10.2026 (admin post the same evening). */
export const prices = {
  kertakavija: 4,
  opiskelija: 2,
  jasenmaksu: 50,
  jasenenUinti: 1,
  /** Swims credited to a member for one heating shift. */
  lammityshyvitys: 10,
  confirmed: '11.10.2026',
}

export const place = {
  name: 'Kolmikannan leirikeskus',
  sauna: 'Kolmikannan vanha sauna',
  street: 'Rikkarannantie 51',
  postalCode: '83500',
  city: 'Outokumpu',
  distance: 'noin 6 km Outokummun keskustasta',
  /** Google Maps place "Kolmikannan leirikeskus" (Rikkarannantie 51) – verified 18.12.2026. */
  lat: 62.74195,
  lng: 28.91998,
  mapsQuery: 'Kolmikannan leirikeskus, Rikkarannantie 51, 83500 Outokumpu',
}

export const facebookGroup = {
  url: 'https://www.facebook.com/groups/507866165962075',
  name: 'Outokummun avantouimarit',
  since: 2013,
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapsQuery)}`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.mapsQuery)}`
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(place.mapsQuery)}&z=14&output=embed`

/** 1020 → "17", 1050 → "17.30" (Finnish clock style). */
export const formatTime = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m ? `${h}.${String(m).padStart(2, '0')}` : String(h)
}
