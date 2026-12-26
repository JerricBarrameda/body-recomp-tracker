// test/lib/dateUtils.test.js
import { describe, it, expect } from 'vitest'
import {
  daysAgoStr, dayIndex, scheduleForDate, startOfWeekStr, sortedDateKeys,
} from '../../src/lib/dateUtils.js'

describe('dateUtils', () => {
  it('daysAgoStr subtracts days from a given date', () => {
    expect(daysAgoStr(7, '2026-08-25')).toBe('2026-08-18')
  })

  it('dayIndex returns 0 for Sunday, 2 for Tuesday', () => {
    expect(dayIndex('2026-08-23')).toBe(0) // a Sunday
    expect(dayIndex('2026-08-25')).toBe(2) // a Tuesday
  })

  it('scheduleForDate maps Tuesday to lower and Monday to upper', () => {
    expect(scheduleForDate('2026-08-24')).toBe('upper') // Monday
    expect(scheduleForDate('2026-08-25')).toBe('lower') // Tuesday
  })

  it('startOfWeekStr returns the Monday of the given date\'s week', () => {
    expect(startOfWeekStr('2026-08-25')).toBe('2026-08-24') // Tuesday -> Monday
    expect(startOfWeekStr('2026-08-23')).toBe('2026-08-17') // Sunday -> previous Monday
  })

  it('sortedDateKeys returns ascending date-string keys', () => {
    const obj = { '2026-08-25': {}, '2026-08-20': {}, '2026-08-22': {} }
    expect(sortedDateKeys(obj)).toEqual(['2026-08-20', '2026-08-22', '2026-08-25'])
  })
})
