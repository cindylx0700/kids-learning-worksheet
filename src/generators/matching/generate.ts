import { seededRandom } from '../../core/random'
import type { SudokuIcon } from '../sudoku/generate'

export type MatchingMode = 'case' | 'picture-word' | 'count-number' | 'equation-answer'

export interface MatchingSettings {
  mode: MatchingMode
  count: number
}

export interface MatchingSideItem {
  id: number
  text?: string
  icon?: SudokuIcon
  iconCount?: number
}

export interface MatchingQuestion {
  kind: 'matching'
  mode: MatchingMode
  left: MatchingSideItem[]
  right: MatchingSideItem[]
}

export const defaultMatching: MatchingSettings = {
  mode: 'case',
  count: 6,
}

const PICTURE_WORDS: Array<{ icon: SudokuIcon; word: string }> = [
  { icon: 'apple', word: 'apple' },
  { icon: 'star', word: 'star' },
  { icon: 'heart', word: 'heart' },
  { icon: 'fish', word: 'fish' },
  { icon: 'flower', word: 'flower' },
  { icon: 'car', word: 'car' },
  { icon: 'sun', word: 'sun' },
  { icon: 'moon', word: 'moon' },
  { icon: 'cloud', word: 'cloud' },
  { icon: 'leaf', word: 'leaf' },
]

function shuffled<T>(items: T[], random: () => number): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function derangeRight(right: MatchingSideItem[], left: MatchingSideItem[], random: () => number): MatchingSideItem[] {
  let attempt = shuffled(right, random)
  if (right.length <= 1) return attempt
  for (let tries = 0; tries < 10; tries++) {
    if (attempt.every((item, idx) => item.id !== left[idx].id)) return attempt
    attempt = shuffled(right, random)
  }
  return attempt
}

export function generateMatching(settings: MatchingSettings, seed: number) {
  const { mode, count } = settings
  const error = (message: string) => ({ questions: [] as MatchingQuestion[], error: message })

  if (!Number.isInteger(count) || count < 4 || count > 10) {
    return error('Choose between 4 and 10 matching pairs.')
  }

  const random = seededRandom(seed)
  let left: MatchingSideItem[]
  let right: MatchingSideItem[]

  if (mode === 'case') {
    const letters = shuffled(Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)), random).slice(0, count)
    left = letters.map((ch, id) => ({ id, text: ch }))
    right = letters.map((ch, id) => ({ id, text: ch.toLowerCase() }))
  } else if (mode === 'picture-word') {
    const picked = shuffled(PICTURE_WORDS, random).slice(0, count)
    left = picked.map((item, id) => ({ id, icon: item.icon, iconCount: 1 }))
    right = picked.map((item, id) => ({ id, text: item.word }))
  } else if (mode === 'count-number') {
    const nums = shuffled([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], random).slice(0, count)
    const icons = shuffled(PICTURE_WORDS.map(p => p.icon), random)
    left = nums.map((n, id) => ({ id, icon: icons[id % icons.length], iconCount: n }))
    right = nums.map((n, id) => ({ id, text: String(n) }))
  } else {
    // equation-answer: strictly unique answers so every pair is 1-to-1 unambiguous
    const answers = shuffled([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], random).slice(0, count)
    left = answers.map((ans, id) => {
      const a = 1 + Math.floor(random() * (ans - 1))
      const b = ans - a
      return { id, text: `${a} + ${b}` }
    })
    right = answers.map((ans, id) => ({ id, text: String(ans) }))
  }

  return {
    questions: [{
      kind: 'matching' as const,
      mode,
      left,
      right: derangeRight(right, left, random),
    }],
    error: '',
  }
}
