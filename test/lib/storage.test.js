import { describe, it, expect, beforeEach } from 'vitest'
import * as storage from '../../src/lib/storage.js'

describe('storage', () => {
  it('getSettings returns defaults on first read and persists changes', () => {
    const settings = storage.getSettings()
    expect(settings.targets.calories).toBe(2200)
    expect(settings.startDate).toMatch(/^\d{4}-\d{2}-\d{2}$/)

    storage.saveSettings({ ...settings, targets: { ...settings.targets, calories: 2500 } })
    expect(storage.getSettings().targets.calories).toBe(2500)
  })

  it('saveDailyLog merges into any existing entry for that date', () => {
    storage.saveDailyLog('2026-08-25', { weight: 118.2 })
    storage.saveDailyLog('2026-08-25', { calories: 2600 })
    expect(storage.getDailyLog('2026-08-25')).toEqual({ weight: 118.2, calories: 2600 })
  })

  it('getDailyLog returns null for a date with no entry', () => {
    expect(storage.getDailyLog('2026-01-01')).toBeNull()
  })

  it('getAllDailyLogs returns every stored day', () => {
    storage.saveDailyLog('2026-08-24', { weight: 118.5 })
    storage.saveDailyLog('2026-08-25', { weight: 118.2 })
    expect(Object.keys(storage.getAllDailyLogs()).sort()).toEqual(['2026-08-24', '2026-08-25'])
  })

  it('saveWorkoutSession/getWorkoutSession round-trip', () => {
    const session = { type: 'upper', exercises: [{ name: 'Incline Press', sets: [{ weight: 60, reps: 8, rir: 2 }], notes: '' }] }
    storage.saveWorkoutSession('2026-08-25', session)
    expect(storage.getWorkoutSession('2026-08-25')).toEqual(session)
    expect(storage.getWorkoutSession('2026-08-26')).toBeNull()
  })

  it('exercise levels default to an empty object and round-trip', () => {
    expect(storage.getExerciseLevels()).toEqual({})
    storage.saveExerciseLevels({ 'Incline Press': { level: 1, bestSet: { weight: 60, reps: 8 } } })
    expect(storage.getExerciseLevels()['Incline Press'].level).toBe(1)
  })

  it('global level defaults to level 0 with 0 completed sessions', () => {
    expect(storage.getGlobalLevel()).toEqual({ level: 0, completedSessions: 0 })
    storage.saveGlobalLevel({ level: 1, completedSessions: 4 })
    expect(storage.getGlobalLevel()).toEqual({ level: 1, completedSessions: 4 })
  })

  it('measurements round-trip per date and default to null', () => {
    expect(storage.getMeasurements('2026-08-25')).toBeNull()
    storage.saveMeasurements('2026-08-25', { waist: 95 })
    expect(storage.getMeasurements('2026-08-25')).toEqual({ waist: 95 })
    expect(storage.getAllMeasurements()).toEqual({ '2026-08-25': { waist: 95 } })
  })
})
