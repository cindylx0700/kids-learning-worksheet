import { seededRandom } from '../../core/random'

export type CountingMode = 'count-write' | 'count-circle' | 'picture-add'
export type CountingIcon = 'apple' | 'star' | 'heart' | 'fish' | 'flower' | 'car'
export type CountingTheme = 'mixed' | CountingIcon
export type CountingArrangement = 'grid' | 'scattered'

export interface CountingSettings {
  mode: CountingMode
  min: number
  max: number
  count: number
  theme: CountingTheme
  arrangement: CountingArrangement
}

export interface CountingItemPos {
  x: number
  y: number
}

export interface CountingQuestion {
  kind: 'counting'
  mode: CountingMode
  icon: CountingIcon
  leftCount: number
  rightCount?: number
  answer: number
  choices?: number[]
  leftPositions: CountingItemPos[]
  rightPositions?: CountingItemPos[]
}

export const defaultCounting: CountingSettings = {
  mode: 'count-write',
  min: 1,
  max: 10,
  count: 6,
  theme: 'mixed',
  arrangement: 'grid',
}

export const countingIcons: CountingIcon[] = ['apple', 'star', 'heart', 'fish', 'flower', 'car']

/**
 * Generates guaranteed non-overlapping normalized positions in [0..100] x [0..100]
 * using either a neat centered grid or jittered grid cells.
 */
function buildPositions(total: number, arrangement: CountingArrangement, random: () => number): CountingItemPos[] {
  const cols = total <= 3 ? total : total <= 8 ? 4 : 5
  const rows = Math.ceil(total / cols)
  const cellW = 100 / cols
  const cellH = 100 / rows
  const positions: CountingItemPos[] = []
  for (let i = 0; i < total; i++) {
    const col = i % cols
    const row = Math.floor(i / cols)
    const itemsInRow = row === rows - 1 ? total - row * cols : cols
    const rowOffset = arrangement === 'grid' ? ((cols - itemsInRow) * cellW) / 2 : 0
    const jitterX = arrangement === 'scattered' ? (random() - 0.5) * cellW * 0.36 : 0
    const jitterY = arrangement === 'scattered' ? (random() - 0.5) * cellH * 0.36 : 0
    positions.push({
      x: Math.min(90, Math.max(10, rowOffset + (col + 0.5) * cellW + jitterX)),
      y: Math.min(88, Math.max(12, (row + 0.5) * cellH + jitterY)),
    })
  }
  return positions
}

export function generateCounting(settings: CountingSettings, seed: number) {
  const { mode, min, max, count, theme, arrangement } = settings
  const error = (message: string) => ({ questions: [] as CountingQuestion[], error: message })

  if (![min, max].every(v => Number.isInteger(v) && v >= 1 && v <= 20)) {
    return error('Enter whole numbers from 1 to 20.')
  }
  if (max < min) {
    return error('Choose a maximum greater than or equal to minimum.')
  }
  if (!Number.isInteger(count) || count < 1 || count > 12) {
    return error('Enter between 1 and 12 questions.')
  }
  if (mode === 'picture-add' && max > 10) {
    return error('Picture addition supports up to 10 items per group (sum up to 20).')
  }

  const random = seededRandom(seed)
  const pickInRange = () => min + Math.floor(random() * (max - min + 1))

  const questions: CountingQuestion[] = Array.from({ length: count }, (_, index) => {
    const icon: CountingIcon = theme === 'mixed'
      ? countingIcons[(index + Math.floor(random() * countingIcons.length)) % countingIcons.length]
      : theme

    if (mode === 'picture-add') {
      const leftCount = pickInRange()
      const rightCount = pickInRange()
      return {
        kind: 'counting',
        mode,
        icon,
        leftCount,
        rightCount,
        answer: leftCount + rightCount,
        leftPositions: buildPositions(leftCount, arrangement, random),
        rightPositions: buildPositions(rightCount, arrangement, random),
      }
    }

    const answer = pickInRange()
    let choices: number[] | undefined
    if (mode === 'count-circle') {
      const choiceSet = new Set<number>([answer])
      const low = Math.max(1, answer - 3)
      const high = Math.min(20, answer + 3)
      let guard = 0
      while (choiceSet.size < 3 && guard < 30) {
        guard++
        choiceSet.add(low + Math.floor(random() * (high - low + 1)))
      }
      choices = [...choiceSet].sort((a, b) => a - b)
    }

    return {
      kind: 'counting',
      mode,
      icon,
      leftCount: answer,
      answer,
      choices,
      leftPositions: buildPositions(answer, arrangement, random),
    }
  })

  return { questions, error: '' }
}
