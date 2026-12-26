// test/lib/defaults.test.js
import { describe, it, expect } from 'vitest'
import { DEFAULT_TARGETS, DEFAULT_SETTINGS, SCHEDULE } from '../../src/lib/defaults.js'

describe('defaults', () => {
  it('has the spec starting targets', () => {
    expect(DEFAULT_TARGETS).toEqual({
      calories: 2200, protein: 150, fat: 70, carbs: 240, fiberMin: 30, fiberMax: 40,
    })
  })

  it('has 10 upper and 6 lower exercise templates', () => {
    expect(DEFAULT_SETTINGS.exerciseTemplates.upper).toHaveLength(10)
    expect(DEFAULT_SETTINGS.exerciseTemplates.lower).toHaveLength(6)
    expect(DEFAULT_SETTINGS.exerciseTemplates.upper[0]).toEqual({ name: 'Incline Press', sets: 2 })
  })

  it('maps Mon/Thu to upper, Tue/Fri to lower, others to walking', () => {
    expect(SCHEDULE).toEqual({
      0: 'walking', 1: 'upper', 2: 'lower', 3: 'walking',
      4: 'upper', 5: 'lower', 6: 'walking',
    })
  })
})
