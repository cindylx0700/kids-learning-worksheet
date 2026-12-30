import { seededRandom } from '../../core/random'

export type MoneyMode = 'count' | 'change'
export type MoneyLevel = 'coins-small' | 'coins-all' | 'notes-coins'
export type AudDenom = 5 | 10 | 20 | 50 | 100 | 200 | 500 | 1000 | 2000 | 5000

export interface MoneySettings {
  mode: MoneyMode
  level: MoneyLevel
  count: number
}

export interface MoneyQuestion {
  kind: 'money'
  mode: MoneyMode
  // count mode
  denoms?: AudDenom[]
  totalCents: number
  // change mode
  itemName?: string
  priceCents?: number
  paidDenom?: AudDenom
  changeCents?: number
}

export const defaultMoney: MoneySettings = {
  mode: 'count',
  level: 'coins-all',
  count: 8,
}

const SHOP_ITEMS = [
  'Apple', 'Pencil', 'Notebook', 'Sticker Pack', 'Toy Car',
  'Juice Box', 'Muffin', 'Ruler', 'Book', 'Ball',
  'Ice Cream', 'Sandwich', 'Crayons', 'Eraser',
]

export function formatAud(cents: number): string {
  if (cents < 100) return `${cents}c`
  const dollars = Math.floor(cents / 100)
  const rem = cents % 100
  return `$${dollars}.${String(rem).padStart(2, '0')}`
}

export function formatAudDollarValue(cents: number): string {
  const dollars = Math.floor(cents / 100)
  const rem = cents % 100
  return `${dollars}.${String(rem).padStart(2, '0')}`
}

function poolForLevel(level: MoneyLevel): AudDenom[] {
  if (level === 'coins-small') return [5, 10, 20, 50, 100]
  if (level === 'coins-all') return [5, 10, 20, 50, 100, 200]
  return [10, 20, 50, 100, 200, 500, 1000, 2000]
}

export function generateMoney(settings: MoneySettings, seed: number) {
  const { mode, level, count } = settings
  const error = (message: string) => ({ questions: [] as MoneyQuestion[], error: message })

  if (!Number.isInteger(count) || count < 2 || count > 12) {
    return error('Choose between 2 and 12 questions.')
  }

  const random = seededRandom(seed)
  const pool = poolForLevel(level)
  const questions: MoneyQuestion[] = []
  const seen = new Set<string>()

  if (mode === 'count') {
    for (let attempt = 0; attempt < count * 30 && questions.length < count; attempt++) {
      const pieceCount = 3 + Math.floor(random() * 4) // 3 to 6 pieces
      const denoms: AudDenom[] = []
      for (let i = 0; i < pieceCount; i++) {
        denoms.push(pool[Math.floor(random() * pool.length)])
      }
      // Sort descending so notes & larger coins come first (standard counting order)
      denoms.sort((a, b) => b - a)
      const totalCents = denoms.reduce((sum, d) => sum + d, 0)
      if (level === 'coins-small' && totalCents > 200) continue
      const key = denoms.join(',')
      if (seen.has(key)) continue
      seen.add(key)
      questions.push({ kind: 'money', mode, denoms, totalCents })
    }
  } else {
    const paidOptions: AudDenom[] = level === 'coins-small'
      ? [100, 200]
      : level === 'coins-all'
        ? [200, 500]
        : [500, 1000, 2000, 5000]

    for (let attempt = 0; attempt < count * 30 && questions.length < count; attempt++) {
      const paidDenom = paidOptions[Math.floor(random() * paidOptions.length)]
      // Price in multiples of 5c (Australian cash rounding), between 15% and 85% of paidDenom
      const minSteps = Math.max(1, Math.floor((paidDenom * 0.15) / 5))
      const maxSteps = Math.max(minSteps + 1, Math.floor((paidDenom * 0.85) / 5))
      const priceCents = (minSteps + Math.floor(random() * (maxSteps - minSteps + 1))) * 5
      const changeCents = paidDenom - priceCents
      const key = `${paidDenom}-${priceCents}`
      if (seen.has(key)) continue
      seen.add(key)
      const itemName = SHOP_ITEMS[questions.length % SHOP_ITEMS.length]
      questions.push({
        kind: 'money',
        mode,
        itemName,
        priceCents,
        paidDenom,
        changeCents,
        totalCents: changeCents,
      })
    }
  }

  return { questions, error: '' }
}
