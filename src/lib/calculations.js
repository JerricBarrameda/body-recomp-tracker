import { daysAgoStr } from './dateUtils.js'

export function average(nums) {
  if (nums.length === 0) return null
  return nums.reduce((sum, n) => sum + n, 0) / nums.length
}

export function trailingAverage(dailyLogs, dateStr, field, windowDays = 7) {
  const values = []
  for (let i = 0; i < windowDays; i += 1) {
    const day = daysAgoStr(i, dateStr)
    const value = dailyLogs[day]?.[field]
    if (typeof value === 'number') values.push(value)
  }
  return average(values)
}

// Compares the trailing-7-day average ending today against the trailing-7-day
// average ending 7 days ago, expressed as kg/week (negative = losing weight).
export function rateOfLossPerWeek(dailyLogs, dateStr) {
  const recentAvg = trailingAverage(dailyLogs, dateStr, 'weight', 7)
  const priorAvg = trailingAverage(dailyLogs, daysAgoStr(7, dateStr), 'weight', 7)
  if (recentAvg === null || priorAvg === null) return null
  return recentAvg - priorAvg
}

const ON_TARGET_MIN = -0.8
const ON_TARGET_MAX = -0.5
const MIN_DAYS_FOR_STATUS = 14

export function lossStatus(ratePerWeek, daysOfData) {
  if (ratePerWeek === null || daysOfData < MIN_DAYS_FOR_STATUS) return 'insufficient'
  if (ratePerWeek <= ON_TARGET_MIN) return 'fast'
  if (ratePerWeek <= ON_TARGET_MAX) return 'onTarget'
  return 'slow'
}

export function weekAdherence(dailyLogs, weekDates, targets) {
  let nutritionDays = 0
  let proteinDays = 0
  let fiberDays = 0
  weekDates.forEach((day) => {
    const entry = dailyLogs[day]
    if (!entry) return
    if (typeof entry.calories === 'number' && Math.abs(entry.calories - targets.calories) <= 150) nutritionDays += 1
    if (typeof entry.protein === 'number' && entry.protein >= targets.protein) proteinDays += 1
    if (typeof entry.fiber === 'number' && entry.fiber >= targets.fiberMin && entry.fiber <= targets.fiberMax + 10) fiberDays += 1
  })
  return { nutritionDays, proteinDays, fiberDays }
}

export function totalLost(startWeight, currentAvg) {
  return startWeight - currentAvg
}
