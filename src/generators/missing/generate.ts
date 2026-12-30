import { seededRandom } from '../../core/random'

export interface MissingSettings {
  start: number
  end: number
  step: number
  missingPercent: number
  keepEndpoints: boolean
  cellsPerPage: number
}

export interface MissingNumberCell {
  value: number
  hidden: boolean
}

export const defaultMissing: MissingSettings = {
  start: 50,
  end: 100,
  step: 1,
  missingPercent: 35,
  keepEndpoints: true,
  cellsPerPage: 0,
}

export function generateMissingNumbers(settings: MissingSettings, seed: number) {
  const { start, end, step, missingPercent, keepEndpoints } = settings
  const error = (message: string) => ({ questions: [] as MissingNumberCell[], blankCount: 0, error: message })
  if (![start, end].every(value => Number.isInteger(value) && value >= -1000 && value <= 1000)) {
    return error('Enter whole-number endpoints from −1000 to 1000.')
  }
  if (!Number.isInteger(step) || step < 1 || step > 1000) return error('Enter a positive whole-number step from 1 to 1000.')
  if (start === end || Math.abs(end - start) % step !== 0) return error('Choose different endpoints that align with the step, so the sequence includes both endpoints.')
  if (!Number.isInteger(missingPercent) || missingPercent < 1 || missingPercent > 95) return error('Choose a missing-number percentage from 1 to 95.')

  const count = Math.abs(end - start) / step + 1
  if (count > 500) return error('This sequence exceeds 500 numbers. Shorten the range or increase the step.')
  const blankCount = Math.round(count * missingPercent / 100)
  const available = count - 2
  if (blankCount < 1 || blankCount > available) return error('The missing percentage cannot leave enough clues. Change the percentage, range, or endpoint setting.')

  const direction = end > start ? 1 : -1
  const questions = Array.from({ length: count }, (_, index) => ({ value: start + index * step * direction, hidden: false }))
  const eligible = questions.slice(keepEndpoints ? 1 : 0, keepEndpoints ? -1 : undefined)
  const random = seededRandom(seed)
  for (let index = eligible.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1))
    ;[eligible[index], eligible[other]] = [eligible[other], eligible[index]]
  }
  for (const cell of eligible.slice(0, blankCount)) cell.hidden = true
  return { questions, blankCount, error: '' }
}
