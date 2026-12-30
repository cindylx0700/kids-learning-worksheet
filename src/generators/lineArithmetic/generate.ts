import { seededRandom } from '../../core/random'

export type LineArithmeticOperation = 'addition' | 'subtraction' | 'mixed'
export type LineArithmeticTaskMode = 'draw-jumps' | 'find-end' | 'write-equation' | 'example'
export type JumpStyle = 'unit' | 'single'

export interface LineArithmeticSettings {
  operation: LineArithmeticOperation
  min: number
  max: number
  count: number
  taskMode: LineArithmeticTaskMode
  jumpStyle: JumpStyle
  showStartDot: boolean
  allowZero: boolean
  allowRepeats: boolean
  showArrows: boolean
}

export interface LineArithmeticQuestion {
  kind: 'line-arithmetic'
  operation: 'addition' | 'subtraction'
  left: number
  right: number
  answer: number
  ticks: number[]
  taskMode: LineArithmeticTaskMode
  jumpStyle: JumpStyle
  showStartDot: boolean
  showArrows: boolean
}

export const defaultLineArithmetic: LineArithmeticSettings = {
  operation: 'addition',
  min: 0,
  max: 10,
  count: 6,
  taskMode: 'draw-jumps',
  jumpStyle: 'unit',
  showStartDot: true,
  allowZero: false,
  allowRepeats: false,
  showArrows: true,
}

export function generateLineArithmetic(settings: LineArithmeticSettings, seed: number) {
  const { operation, min, max, count, taskMode, jumpStyle, showStartDot, allowZero, allowRepeats, showArrows } = settings
  const error = (message: string) => ({ questions: [] as LineArithmeticQuestion[], available: 0, tickCount: 0, error: message })

  if (![min, max].every(value => Number.isInteger(value) && value >= 0 && value <= 50)) {
    return error('Enter whole-number line endpoints from 0 to 50.')
  }
  if (max <= min) {
    return error('Choose an end value greater than the start value.')
  }
  const tickCount = max - min + 1
  if (tickCount < 3) {
    return error('A number line needs at least 3 ticks. Widen the range.')
  }
  if (tickCount > 21) {
    return error('This number line has more than 21 ticks. Shorten the range to 20 or fewer steps.')
  }
  if (!Number.isInteger(count) || count < 1 || count > 20) {
    return error('Enter between 1 and 20 questions.')
  }

  const ticks = Array.from({ length: tickCount }, (_, index) => min + index)
  const minJump = allowZero ? 0 : 1
  const pool: Array<{ operation: 'addition' | 'subtraction'; left: number; right: number; answer: number }> = []

  if (operation === 'addition' || operation === 'mixed') {
    for (let left = min; left <= max; left++) {
      for (let right = minJump; left + right <= max; right++) {
        pool.push({ operation: 'addition', left, right, answer: left + right })
      }
    }
  }
  if (operation === 'subtraction' || operation === 'mixed') {
    for (let left = min; left <= max; left++) {
      for (let right = minJump; left - right >= min; right++) {
        pool.push({ operation: 'subtraction', left, right, answer: left - right })
      }
    }
  }

  if (pool.length === 0) {
    return error('No valid equations fit on this number line. Widen the range or allow zero jumps.')
  }
  if (!allowRepeats && count > pool.length) {
    return error(`Only ${pool.length} unique equations fit on this number line. Reduce the count, widen the range, or allow repeats.`)
  }

  const random = seededRandom(seed)
  let selected: typeof pool
  if (allowRepeats) {
    selected = Array.from({ length: count }, () => pool[Math.floor(random() * pool.length)])
  } else {
    const shuffled = [...pool]
    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(random() * (index + 1))
      ;[shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]]
    }
    selected = shuffled.slice(0, count)
  }

  const questions: LineArithmeticQuestion[] = selected.map(item => ({
    kind: 'line-arithmetic',
    ...item,
    ticks,
    taskMode,
    jumpStyle,
    showStartDot,
    showArrows,
  }))

  return { questions, available: pool.length, tickCount, error: '' }
}
