// src/lib/leveling.js

// Ascending by minLevel. Every 10 levels introduces a new material ("plain");
// the midpoint of each tier (+5) applies a "detail" refinement to that same material.
export const TIER_TABLE = [
  { minLevel: 0, material: 'wood', detail: 'plain' },
  { minLevel: 5, material: 'wood', detail: 'leaves' },
  { minLevel: 10, material: 'stone', detail: 'plain' },
  { minLevel: 15, material: 'stone', detail: 'faceted' },
  { minLevel: 20, material: 'bronze', detail: 'plain' },
  { minLevel: 25, material: 'bronze', detail: 'shield' },
  { minLevel: 30, material: 'silver', detail: 'plain' },
  { minLevel: 35, material: 'silver', detail: 'gem' },
  { minLevel: 40, material: 'gold', detail: 'plain' },
  { minLevel: 45, material: 'gold', detail: 'filigree' },
  { minLevel: 50, material: 'platinum', detail: 'plain' },
  { minLevel: 55, material: 'platinum', detail: 'crystal' },
  { minLevel: 60, material: 'diamond', detail: 'plain' },
  { minLevel: 65, material: 'diamond', detail: 'sparkle' },
  { minLevel: 70, material: 'emerald', detail: 'plain' },
  { minLevel: 75, material: 'emerald', detail: 'glow' },
  { minLevel: 80, material: 'obsidian', detail: 'plain' },
  { minLevel: 85, material: 'obsidian', detail: 'runes' },
  { minLevel: 90, material: 'crown', detail: 'plain' },
]

export function tierForLevel(level) {
  let current = TIER_TABLE[0]
  for (const tier of TIER_TABLE) {
    if (level >= tier.minLevel) current = tier
    else break
  }
  return { material: current.material, detail: current.detail }
}

export function checkExercisePR(bestSet, weight, reps) {
  if (!bestSet) return true
  if (weight > bestSet.weight) return true
  if (weight === bestSet.weight && reps > bestSet.reps) return true
  return false
}

export function recordExerciseSet(levels, exerciseName, weight, reps) {
  const existing = levels[exerciseName] ?? { level: 0, bestSet: null }
  const isFirstEver = existing.bestSet === null
  const isPR = checkExercisePR(existing.bestSet, weight, reps)

  if (!isPR) {
    return { levels, leveledUp: false }
  }

  const updated = {
    ...levels,
    [exerciseName]: {
      level: isFirstEver ? existing.level : existing.level + 1,
      bestSet: { weight, reps },
    },
  }
  return { levels: updated, leveledUp: !isFirstEver }
}

const SESSIONS_PER_LEVEL = 4

export function recordSessionComplete(globalLevel) {
  const completedSessions = globalLevel.completedSessions + 1
  const level = Math.floor(completedSessions / SESSIONS_PER_LEVEL)
  const leveledUp = level > globalLevel.level
  return { globalLevel: { level, completedSessions }, leveledUp }
}
