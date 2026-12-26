// test/lib/leveling.test.js
import { describe, it, expect } from 'vitest'
import {
  tierForLevel, checkExercisePR, recordExerciseSet, recordSessionComplete,
} from '../../src/lib/leveling.js'

describe('leveling', () => {
  it('tierForLevel returns wood at 0, stone at 10, bronze at 20, crown at 90+', () => {
    expect(tierForLevel(0)).toEqual({ material: 'wood', detail: 'plain' })
    expect(tierForLevel(5)).toEqual({ material: 'wood', detail: 'leaves' })
    expect(tierForLevel(10)).toEqual({ material: 'stone', detail: 'plain' })
    expect(tierForLevel(20)).toEqual({ material: 'bronze', detail: 'plain' })
    expect(tierForLevel(25)).toEqual({ material: 'bronze', detail: 'shield' })
    expect(tierForLevel(95)).toEqual({ material: 'crown', detail: 'plain' })
    expect(tierForLevel(120)).toEqual({ material: 'crown', detail: 'plain' })
  })

  it('checkExercisePR is true with no prior best, and true only when weight or reps improve', () => {
    expect(checkExercisePR(null, 60, 8)).toBe(true)
    expect(checkExercisePR({ weight: 60, reps: 8 }, 62.5, 8)).toBe(true)
    expect(checkExercisePR({ weight: 60, reps: 8 }, 60, 9)).toBe(true)
    expect(checkExercisePR({ weight: 60, reps: 8 }, 60, 8)).toBe(false)
    expect(checkExercisePR({ weight: 60, reps: 8 }, 55, 10)).toBe(false)
  })

  it('recordExerciseSet establishes a baseline without leveling up on the first-ever set', () => {
    const { levels, leveledUp } = recordExerciseSet({}, 'Incline Press', 60, 8)
    expect(leveledUp).toBe(false)
    expect(levels['Incline Press']).toEqual({ level: 0, bestSet: { weight: 60, reps: 8 } })
  })

  it('recordExerciseSet levels up and updates bestSet on a genuine PR', () => {
    const initial = { 'Incline Press': { level: 0, bestSet: { weight: 60, reps: 8 } } }
    const { levels, leveledUp } = recordExerciseSet(initial, 'Incline Press', 62.5, 8)
    expect(leveledUp).toBe(true)
    expect(levels['Incline Press']).toEqual({ level: 1, bestSet: { weight: 62.5, reps: 8 } })
  })

  it('recordExerciseSet does not level up or change bestSet on a non-PR', () => {
    const initial = { 'Incline Press': { level: 1, bestSet: { weight: 62.5, reps: 8 } } }
    const { levels, leveledUp } = recordExerciseSet(initial, 'Incline Press', 60, 8)
    expect(leveledUp).toBe(false)
    expect(levels['Incline Press']).toEqual({ level: 1, bestSet: { weight: 62.5, reps: 8 } })
  })

  it('recordSessionComplete levels up global level every 4 completed sessions', () => {
    let state = { level: 0, completedSessions: 0 }
    let result
    for (let i = 0; i < 4; i += 1) {
      result = recordSessionComplete(state)
      state = result.globalLevel
    }
    expect(state).toEqual({ level: 1, completedSessions: 4 })
    expect(result.leveledUp).toBe(true)
  })
})
