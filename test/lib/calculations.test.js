// test/lib/calculations.test.js
import { describe, it, expect } from 'vitest'
import {
  average, trailingAverage, rateOfLossPerWeek, lossStatus, weekAdherence, totalLost,
} from '../../src/lib/calculations.js'

describe('calculations', () => {
  it('average returns null for an empty array', () => {
    expect(average([])).toBeNull()
    expect(average([100, 102, 98])).toBe(100)
  })

  it('trailingAverage averages the field over the trailing window ending at dateStr', () => {
    const logs = {
      '2026-08-19': { weight: 120 },
      '2026-08-20': { weight: 119.5 },
      '2026-08-21': { weight: 119.8 },
      '2026-08-25': { weight: 118.0 },
    }
    // window of 7 days ending 2026-08-25 covers 08-19..08-25 -> 4 entries present
    expect(trailingAverage(logs, '2026-08-25', 'weight', 7)).toBeCloseTo((120 + 119.5 + 119.8 + 118.0) / 4, 5)
  })

  it('trailingAverage returns null when no entries fall in the window', () => {
    expect(trailingAverage({}, '2026-08-25', 'weight', 7)).toBeNull()
  })

  it('rateOfLossPerWeek is negative when the trailing 7-day average dropped over the last week', () => {
    const logs = {}
    // 14 days of steadily dropping weight ending today, ~0.7kg/week loss
    for (let i = 0; i < 14; i += 1) {
      const d = new Date(2026, 7, 25 - i)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
      logs[key] = { weight: 120 - (13 - i) * 0.1 }
    }
    const rate = rateOfLossPerWeek(logs, '2026-08-25')
    expect(rate).toBeLessThan(0)
    expect(rate).toBeCloseTo(-0.7, 1)
  })

  it('lossStatus classifies rates against the 0.5-0.8kg/week target range', () => {
    expect(lossStatus(-0.65, 21)).toBe('onTarget')
    expect(lossStatus(-1.2, 21)).toBe('fast')
    expect(lossStatus(-0.1, 21)).toBe('slow')
    expect(lossStatus(-0.65, 10)).toBe('insufficient')
    expect(lossStatus(null, 21)).toBe('insufficient')
  })

  it('weekAdherence counts days meeting each target', () => {
    const logs = {
      '2026-08-24': { calories: 2180, protein: 155, fiber: 32 },
      '2026-08-25': { calories: 2700, protein: 120, fiber: 20 },
    }
    const targets = { calories: 2200, protein: 150, fiberMin: 30, fiberMax: 40 }
    const result = weekAdherence(logs, ['2026-08-24', '2026-08-25'], targets)
    expect(result).toEqual({ nutritionDays: 1, proteinDays: 1, fiberDays: 1 })
  })

  it('totalLost is startWeight minus currentAvg', () => {
    expect(totalLost(120, 116.5)).toBeCloseTo(3.5, 5)
  })
})
