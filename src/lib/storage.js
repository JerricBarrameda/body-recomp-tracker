import { DEFAULT_SETTINGS } from './defaults.js'
import { todayStr } from './dateUtils.js'

export const STORAGE_KEYS = {
  settings: 'recomp.settings',
  dailyLogs: 'recomp.dailyLogs',
  workoutSessions: 'recomp.workoutSessions',
  exerciseLevels: 'recomp.exerciseLevels',
  globalLevel: 'recomp.globalLevel',
  measurements: 'recomp.measurements',
}

function readJSON(key, fallback) {
  const raw = localStorage.getItem(key)
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getSettings() {
  const existing = readJSON(STORAGE_KEYS.settings, null)
  if (existing) return existing
  const initial = { ...DEFAULT_SETTINGS, startDate: todayStr() }
  writeJSON(STORAGE_KEYS.settings, initial)
  return initial
}

export function saveSettings(settings) {
  writeJSON(STORAGE_KEYS.settings, settings)
}

export function getAllDailyLogs() {
  return readJSON(STORAGE_KEYS.dailyLogs, {})
}

export function getDailyLog(dateStr) {
  return getAllDailyLogs()[dateStr] ?? null
}

export function saveDailyLog(dateStr, partialEntry) {
  const all = getAllDailyLogs()
  all[dateStr] = { ...(all[dateStr] ?? {}), ...partialEntry }
  writeJSON(STORAGE_KEYS.dailyLogs, all)
}

export function getAllWorkoutSessions() {
  return readJSON(STORAGE_KEYS.workoutSessions, {})
}

export function getWorkoutSession(dateStr) {
  return getAllWorkoutSessions()[dateStr] ?? null
}

export function saveWorkoutSession(dateStr, session) {
  const all = getAllWorkoutSessions()
  all[dateStr] = session
  writeJSON(STORAGE_KEYS.workoutSessions, all)
}

export function getExerciseLevels() {
  return readJSON(STORAGE_KEYS.exerciseLevels, {})
}

export function saveExerciseLevels(levels) {
  writeJSON(STORAGE_KEYS.exerciseLevels, levels)
}

export function getGlobalLevel() {
  return readJSON(STORAGE_KEYS.globalLevel, { level: 0, completedSessions: 0 })
}

export function saveGlobalLevel(globalLevel) {
  writeJSON(STORAGE_KEYS.globalLevel, globalLevel)
}

export function getAllMeasurements() {
  return readJSON(STORAGE_KEYS.measurements, {})
}

export function getMeasurements(dateStr) {
  return getAllMeasurements()[dateStr] ?? null
}

export function saveMeasurements(dateStr, measurement) {
  const all = getAllMeasurements()
  all[dateStr] = measurement
  writeJSON(STORAGE_KEYS.measurements, all)
}
