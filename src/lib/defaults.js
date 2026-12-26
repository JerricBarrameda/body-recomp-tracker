export const DEFAULT_TARGETS = {
  calories: 2200,
  protein: 150,
  fat: 70,
  carbs: 240,
  fiberMin: 30,
  fiberMax: 40,
}

const UPPER_NAMES = [
  'Incline Press', 'Machine Pec Deck', 'Lateral Raise', 'Weighted Pull-Ups', 'Row',
  'T-Bar Row', 'Shrugs', 'Tricep Pushdown', 'Hammer Curls', 'Preacher Curls',
]

const LOWER_NAMES = [
  'Leg Press', 'Barbell Romanian Deadlift', 'Hip Thrust',
  'Leg Extension', 'Seated/Lying Leg Curl', 'Standing Cable Crunch',
]

export const DEFAULT_SETTINGS = {
  targets: DEFAULT_TARGETS,
  startWeight: 80,
  height: 170,
  age: 30,
  startDate: null, // set to today's date string the first time settings are created
  exerciseTemplates: {
    upper: UPPER_NAMES.map((name) => ({ name, sets: 2 })),
    lower: LOWER_NAMES.map((name) => ({ name, sets: 2 })),
  },
}

// keyed by Date.getDay(): 0=Sunday .. 6=Saturday
export const SCHEDULE = {
  0: 'walking',
  1: 'upper',
  2: 'lower',
  3: 'walking',
  4: 'upper',
  5: 'lower',
  6: 'walking',
}
