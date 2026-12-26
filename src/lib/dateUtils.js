// src/lib/dateUtils.js
import { SCHEDULE } from './defaults.js'

function parseLocalDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function formatLocalDate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function todayStr() {
  return formatLocalDate(new Date())
}

export function daysAgoStr(n, fromStr = todayStr()) {
  const date = parseLocalDate(fromStr)
  date.setDate(date.getDate() - n)
  return formatLocalDate(date)
}

export function dayIndex(dateStr) {
  return parseLocalDate(dateStr).getDay()
}

export function scheduleForDate(dateStr) {
  return SCHEDULE[dayIndex(dateStr)]
}

export function startOfWeekStr(dateStr) {
  const idx = dayIndex(dateStr) // 0=Sun..6=Sat
  const offsetFromMonday = idx === 0 ? 6 : idx - 1
  return daysAgoStr(offsetFromMonday, dateStr)
}

export function sortedDateKeys(obj) {
  return Object.keys(obj).sort()
}
