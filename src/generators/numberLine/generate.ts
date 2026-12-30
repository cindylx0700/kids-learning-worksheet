import { seededRandom } from '../../core/random'

export type NumberLineMode = 'missing' | 'locate' | 'neighbors' | 'complete'
export type LabelDensity = 'all' | 'every2' | 'endpoints'

export interface NumberLineSettings {
  start: number
  end: number
  step: number
  count: number
  mode: NumberLineMode
  missingPercent: number
  keepEndpoints: boolean
  labelDensity: LabelDensity
  showArrows: boolean
  allowNegative: boolean
}

export interface NumberLineTick {
  value: number
  labelVisible: boolean
  blank: boolean
  isTarget?: boolean
  isAnchor?: boolean
}

export interface NumberLineQuestion {
  ticks: NumberLineTick[]
  mode: NumberLineMode
  targetValue?: number
  prompt?: string
  showArrows: boolean
}

export const defaultNumberLine: NumberLineSettings = {
  start: 0,
  end: 10,
  step: 1,
  count: 6,
  mode: 'missing',
  missingPercent: 40,
  keepEndpoints: true,
  labelDensity: 'all',
  showArrows: true,
  allowNegative: false,
}

export function formatSigned(value: number) {
  return String(value).replace('-', '−')
}

export function generateNumberLines(settings: NumberLineSettings, seed: number) {
  const { start, end, step, count, mode, missingPercent, keepEndpoints, labelDensity, showArrows, allowNegative } = settings
  const error = (message: string) => ({ questions: [] as NumberLineQuestion[], tickCount: 0, error: message })
  const minBound = allowNegative ? -100 : 0

  if (![start, end].every(value => Number.isInteger(value) && value >= minBound && value <= 100)) {
    return error(`Enter whole-number endpoints from ${formatSigned(minBound)} to 100.`)
  }
  if (!Number.isInteger(step) || step < 1 || step > 50) {
    return error('Enter a positive whole-number step from 1 to 50.')
  }
  if (end <= start || (end - start) % step !== 0) {
    return error('Choose an end greater than start that aligns with the step.')
  }
  if (!Number.isInteger(count) || count < 1 || count > 20) {
    return error('Enter between 1 and 20 number lines.')
  }

  const tickCount = (end - start) / step + 1
  if (tickCount < 3) {
    return error('A number line needs at least 3 ticks. Widen the range or reduce the step.')
  }
  if (tickCount > 21) {
    return error('This number line has more than 21 ticks. Shorten the range or increase the step.')
  }

  const values = Array.from({ length: tickCount }, (_, index) => start + index * step)
  const random = seededRandom(seed)

  if (mode === 'missing') {
    if (!Number.isInteger(missingPercent) || missingPercent < 10 || missingPercent > 90) {
      return error('Choose a missing-number percentage from 10 to 90.')
    }
    const blankCount = Math.round(tickCount * missingPercent / 100)
    const maxBlanks = tickCount - (keepEndpoints ? 2 : 1)
    if (blankCount < 1 || blankCount > maxBlanks) {
      return error('The missing percentage cannot leave enough clues for this range.')
    }
    const eligibleIndices = Array.from({ length: tickCount }, (_, index) => index)
      .filter(index => !keepEndpoints || (index > 0 && index < tickCount - 1))

    const questions: NumberLineQuestion[] = Array.from({ length: count }, () => {
      const pool = [...eligibleIndices]
      for (let index = pool.length - 1; index > 0; index--) {
        const other = Math.floor(random() * (index + 1))
        ;[pool[index], pool[other]] = [pool[other], pool[index]]
      }
      const hidden = new Set(pool.slice(0, blankCount))
      const ticks: NumberLineTick[] = values.map((value, index) => ({
        value,
        labelVisible: !hidden.has(index),
        blank: hidden.has(index),
      }))
      return { ticks, mode, showArrows }
    })
    return { questions, tickCount, error: '' }
  }

  const isVisibleByDensity = (index: number) => {
    if (labelDensity === 'all') return true
    if (labelDensity === 'endpoints') return index === 0 || index === tickCount - 1
    return index === 0 || index === tickCount - 1 || index % 2 === 0
  }

  if (mode === 'complete') {
    const questions: NumberLineQuestion[] = Array.from({ length: count }, () => ({
      ticks: values.map((value, index) => ({
        value,
        labelVisible: isVisibleByDensity(index),
        blank: false,
      })),
      mode,
      showArrows,
    }))
    return { questions, tickCount, error: '' }
  }

  if (mode === 'locate') {
    const interior = Array.from({ length: tickCount - 2 }, (_, index) => index + 1)
    let bag: number[] = []
    const nextTargetIndex = () => {
      if (bag.length === 0) {
        bag = [...interior]
        for (let index = bag.length - 1; index > 0; index--) {
          const other = Math.floor(random() * (index + 1))
          ;[bag[index], bag[other]] = [bag[other], bag[index]]
        }
      }
      return bag.pop()!
    }

    const questions: NumberLineQuestion[] = Array.from({ length: count }, () => {
      const targetIndex = nextTargetIndex()
      const targetValue = values[targetIndex]
      const ticks: NumberLineTick[] = values.map((value, index) => ({
        value,
        labelVisible: index === targetIndex ? false : isVisibleByDensity(index),
        blank: false,
        isTarget: index === targetIndex,
      }))
      return {
        ticks,
        mode,
        targetValue,
        prompt: `Mark ${formatSigned(targetValue)}`,
        showArrows,
      }
    })
    return { questions, tickCount, error: '' }
  }

  // mode === 'neighbors'
  const interior = Array.from({ length: tickCount - 2 }, (_, index) => index + 1)
  let bag: number[] = []
  const nextAnchorIndex = () => {
    if (bag.length === 0) {
      bag = [...interior]
      for (let index = bag.length - 1; index > 0; index--) {
        const other = Math.floor(random() * (index + 1))
        ;[bag[index], bag[other]] = [bag[other], bag[index]]
      }
    }
    return bag.pop()!
  }

  const questions: NumberLineQuestion[] = Array.from({ length: count }, () => {
    const anchorIndex = nextAnchorIndex()
    const ticks: NumberLineTick[] = values.map((value, index) => {
      const isNeighbor = index === anchorIndex - 1 || index === anchorIndex + 1
      const isAnchor = index === anchorIndex
      return {
        value,
        labelVisible: isAnchor || (!isNeighbor && (index === 0 || index === tickCount - 1)),
        blank: isNeighbor,
        isAnchor,
      }
    })
    return { ticks, mode, showArrows }
  })
  return { questions, tickCount, error: '' }
}
