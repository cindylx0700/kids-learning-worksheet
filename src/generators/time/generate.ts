import { seededRandom } from '../../core/random'

export type TimeMode = 'read' | 'draw'
export type TimePrecision = 'hour' | 'half' | 'quarter' | 'five' | 'one'
export type TimeAmPmMode = 'am-pm' | 'am-only' | 'pm-only' | 'none'

export interface TimeSettings {
  mode: TimeMode
  precision: TimePrecision
  amPm: TimeAmPmMode
  count: number
}

export interface TimeQuestion {
  kind: 'time'
  mode: TimeMode
  hour: number // 1..12
  minute: number // 0..59
  period?: 'AM' | 'PM'
}

export const defaultTime: TimeSettings = {
  mode: 'read',
  precision: 'hour',
  amPm: 'am-pm',
  count: 6,
}

function minutePool(precision: TimePrecision): number[] {
  if (precision === 'hour') return [0]
  if (precision === 'half') return [0, 30]
  if (precision === 'quarter') return [0, 15, 30, 45]
  if (precision === 'five') return Array.from({ length: 12 }, (_, i) => i * 5)
  return Array.from({ length: 60 }, (_, i) => i)
}

export function generateTime(settings: TimeSettings, seed: number) {
  const { mode, precision, amPm, count } = settings
  const error = (message: string) => ({ questions: [] as TimeQuestion[], error: message })

  if (!Number.isInteger(count) || count < 2 || count > 18) {
    return error('Choose between 2 and 18 clocks.')
  }

  const random = seededRandom(seed)
  const minutes = minutePool(precision)
  const allPairs: Array<{ hour: number; minute: number }> = []
  for (let hour = 1; hour <= 12; hour++) {
    for (const minute of minutes) {
      allPairs.push({ hour, minute })
    }
  }

  // Shuffle deterministically
  for (let i = allPairs.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[allPairs[i], allPairs[j]] = [allPairs[j], allPairs[i]]
  }

  const questions: TimeQuestion[] = Array.from({ length: count }, (_, i) => {
    const pair = allPairs[i % allPairs.length]
    const period: 'AM' | 'PM' | undefined = amPm === 'none'
      ? undefined
      : amPm === 'am-only'
        ? 'AM'
        : amPm === 'pm-only'
          ? 'PM'
          : (random() < 0.5 ? 'AM' : 'PM')
    return { kind: 'time', mode, hour: pair.hour, minute: pair.minute, period }
  })

  return { questions, error: '' }
}
