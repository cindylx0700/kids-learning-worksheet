import { seededRandom } from '../../core/random'

export type CompareMode = 'symbols' | 'order-asc' | 'order-desc'

export interface CompareSettings {
  mode: CompareMode
  min: number
  max: number
  count: number
  allowEqual: boolean
}

export interface CompareQuestion {
  kind: 'compare'
  mode: CompareMode
  left?: number
  right?: number
  symbol?: '>' | '<' | '='
  values?: number[]
  sorted?: number[]
}

export const defaultCompare: CompareSettings = {
  mode: 'symbols',
  min: 0,
  max: 10,
  count: 16,
  allowEqual: true,
}

export function generateCompare(settings: CompareSettings, seed: number) {
  const { mode, min, max, count, allowEqual } = settings
  const error = (message: string) => ({ questions: [] as CompareQuestion[], error: message })

  if (![min, max].every(v => Number.isInteger(v) && v >= 0 && v <= 100)) {
    return error('Enter whole numbers from 0 to 100.')
  }
  if (max <= min) {
    return error('Choose a maximum greater than minimum.')
  }
  if (!Number.isInteger(count) || count < 1 || count > 32) {
    return error('Enter between 1 and 32 questions.')
  }

  const random = seededRandom(seed)
  const range = max - min + 1

  if (mode === 'symbols') {
    const questions: CompareQuestion[] = Array.from({ length: count }, () => {
      const makeEqual = allowEqual && random() < 0.18
      const left = min + Math.floor(random() * range)
      let right = makeEqual ? left : min + Math.floor(random() * range)
      if (!allowEqual && right === left) {
        right = left === max ? left - 1 : left + 1
      }
      const symbol: '>' | '<' | '=' = left > right ? '>' : left < right ? '<' : '='
      return { kind: 'compare', mode, left, right, symbol }
    })
    return { questions, error: '' }
  }

  // Ordering modes require 4 strictly distinct numbers per question
  if (range < 4) {
    return error('Ordering requires at least 4 distinct numbers in the range (e.g. 0 to 3 or wider).')
  }

  const allValues = Array.from({ length: range }, (_, i) => min + i)
  const questions: CompareQuestion[] = Array.from({ length: count }, () => {
    const pool = [...allValues]
    const picked: number[] = []
    for (let i = 0; i < 4; i++) {
      const idx = Math.floor(random() * pool.length)
      picked.push(pool[idx])
      pool.splice(idx, 1)
    }
    const sorted = [...picked].sort((a, b) => mode === 'order-asc' ? a - b : b - a)
    // Ensure displayed values are not already in the exact sorted order
    if (picked.every((v, i) => v === sorted[i])) {
      ;[picked[0], picked[1]] = [picked[1], picked[0]]
    }
    return { kind: 'compare', mode, values: picked, sorted }
  })

  return { questions, error: '' }
}
