import { describe, expect, it } from 'vitest'
import { dayLabel, helsinkiMoment, isSwimDay, swimStatus } from './uinti-status'

/** A Finnish wall-clock time → the absolute moment (winter UTC+2, summer UTC+3). */
const fi = (iso: string, hhmm: string, offset = '+02:00') => new Date(`${iso}T${hhmm}:00${offset}`)

describe('helsinkiMoment', () => {
  it('reads the Finnish date and time whatever the runtime time zone', () => {
    expect(helsinkiMoment(new Date('2026-12-20T15:00:00Z'))).toEqual({ iso: '2026-12-20', weekday: 0, minutes: 17 * 60 })
    // 23.30 UTC on saturday is already sunday in Finland
    expect(helsinkiMoment(new Date('2026-12-19T23:30:00Z')).iso).toBe('2026-12-20')
  })
  it('follows summer time', () => {
    expect(helsinkiMoment(new Date('2026-10-15T16:30:00Z')).minutes).toBe(19 * 60 + 30)
    expect(helsinkiMoment(new Date('2026-12-17T16:30:00Z')).minutes).toBe(18 * 60 + 30)
  })
})

describe('isSwimDay', () => {
  it('is true on tuesdays, thursdays and sundays of the season', () => {
    expect(isSwimDay('2026-12-20')).toBe(true) // su
    expect(isSwimDay('2026-12-22')).toBe(true) // ti
    expect(isSwimDay('2026-12-17')).toBe(true) // to
    expect(isSwimDay('2026-12-18')).toBe(false) // pe
  })
  it('respects the season and announced exceptions', () => {
    expect(isSwimDay('2026-10-11')).toBe(true) // first evening
    expect(isSwimDay('2026-10-08')).toBe(false) // before the season
    expect(isSwimDay('2026-10-13')).toBe(false) // announced: no swimming
    expect(isSwimDay('2026-12-24')).toBe(false) // christmas eve
    expect(isSwimDay('2027-05-02')).toBe(false) // after the season
  })
})

describe('dayLabel', () => {
  it('names the next day correctly', () => {
    expect(dayLabel('2026-12-20', '2026-12-20')).toBe('tänään')
    expect(dayLabel('2026-12-21', '2026-12-22')).toBe('huomenna')
    expect(dayLabel('2026-12-18', '2026-12-20')).toBe('sunnuntaina')
    expect(dayLabel('2026-09-01', '2026-10-11')).toBe('sunnuntaina 11.10.')
  })
})

describe('swimStatus', () => {
  it('before the evening on a swim day', () => {
    const s = swimStatus(fi('2026-12-20', '16:59'))
    expect(s.kind).toBe('today')
    expect(s.live).toBe(false)
    expect(s.headline).toBe('Tänään uinti-ilta klo 17–21')
  })
  it('exactly at opening the members’ turn starts', () => {
    expect(swimStatus(fi('2026-12-20', '17:00')).kind).toBe('members')
    expect(swimStatus(fi('2026-12-20', '18:59')).kind).toBe('members')
  })
  it('the open turn starts at 19 and ends at 21', () => {
    const open = swimStatus(fi('2026-12-20', '19:00'))
    expect(open.kind).toBe('open')
    expect(open.live).toBe(true)
    expect(open.headline).toBe('Avanto auki nyt – tervetuloa klo 21 asti')
    expect(swimStatus(fi('2026-12-20', '20:59')).kind).toBe('open')
  })
  it('exactly at closing time it points to the next evening', () => {
    const s = swimStatus(fi('2026-12-20', '21:00'))
    expect(s.kind).toBe('next')
    expect(s.headline).toBe('Seuraava uinti-ilta tiistaina klo 17–21')
  })
  it('on a day without swimming: tomorrow or a weekday', () => {
    expect(swimStatus(fi('2026-12-21', '12:00')).headline).toBe('Seuraava uinti-ilta huomenna klo 17–21')
    expect(swimStatus(fi('2026-12-18', '12:00')).headline).toBe('Seuraava uinti-ilta sunnuntaina klo 17–21')
    // weekend: saturday → sunday
    expect(swimStatus(fi('2026-12-19', '23:00')).headline).toBe('Seuraava uinti-ilta huomenna klo 17–21')
  })
  it('skips an announced exception and says why', () => {
    const s = swimStatus(fi('2026-12-22', '21:30'))
    expect(s.headline).toBe('Seuraava uinti-ilta sunnuntaina klo 17–21')
    expect(s.detail).toBe('Jouluaattona sauna ei lämpiä.')
  })
  it('works in summer time (EEST)', () => {
    expect(swimStatus(fi('2026-10-15', '19:30', '+03:00')).kind).toBe('open')
    expect(swimStatus(fi('2027-04-29', '17:30', '+03:00')).kind).toBe('members')
  })
  it('before the season names the opening day, after it says the season is on a break', () => {
    expect(swimStatus(fi('2026-09-01', '12:00', '+03:00')).headline).toBe('Seuraava uinti-ilta sunnuntaina 11.10. klo 17–21')
    const off = swimStatus(fi('2027-05-02', '12:00', '+03:00'))
    expect(off.kind).toBe('offseason')
    expect(off.headline).toBe('Uintikausi on tauolla')
  })
})
