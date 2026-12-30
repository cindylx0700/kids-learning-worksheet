import { seededRandom } from '../../core/random'

export type FractionMode = 'identify' | 'compare' | 'arithmetic'
export type FractionShape = 'mixed' | 'pie' | 'bar'
export type FractionDenomRule = 'same' | 'unlike'

export interface FractionsSettings {
  mode: FractionMode
  maxDenom: number
  count: number
  shape: FractionShape
  showVisuals: boolean
  denomRule: FractionDenomRule
}

export interface FractionValue {
  n: number
  d: number
}

export interface FractionQuestion {
  kind: 'fractions'
  mode: FractionMode
  // identify
  value?: FractionValue
  shape?: 'pie' | 'bar'
  // compare
  left?: FractionValue
  right?: FractionValue
  compareAnswer?: '<' | '>' | '='
  showVisuals?: boolean
  // arithmetic
  op?: '+' | '−'
  answerFrac?: FractionValue
}

export const defaultFractions: FractionsSettings = {
  mode: 'identify',
  maxDenom: 8,
  count: 8,
  shape: 'mixed',
  showVisuals: true,
  denomRule: 'same',
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a)
  let y = Math.abs(b)
  while (y !== 0) {
    const t = x % y
    x = y
    y = t
  }
  return x || 1
}

function simplify(n: number, d: number): FractionValue {
  if (n === 0) return { n: 0, d: 1 }
  const g = gcd(n, d)
  return { n: n / g, d: d / g }
}

function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length)]
}

export function generateFractions(settings: FractionsSettings, seed: number) {
  const { mode, maxDenom, count, shape, showVisuals, denomRule } = settings
  const error = (message: string) => ({ questions: [] as FractionQuestion[], error: message })

  if (!Number.isInteger(maxDenom) || maxDenom < 2 || maxDenom > 12) {
    return error('Choose a maximum denominator between 2 and 12.')
  }
  if (!Number.isInteger(count) || count < 2 || count > 24) {
    return error('Choose between 2 and 24 questions.')
  }

  const random = seededRandom(seed)
  const denoms = Array.from({ length: maxDenom - 1 }, (_, i) => i + 2)
  const questions: FractionQuestion[] = []
  const seen = new Set<string>()

  for (let attempt = 0; attempt < count * 40 && questions.length < count; attempt++) {
    if (mode === 'identify') {
      const d = pick(denoms, random)
      const n = 1 + Math.floor(random() * (d - 1))
      const chosenShape: 'pie' | 'bar' = shape === 'mixed' ? (random() < 0.5 ? 'pie' : 'bar') : shape
      const key = `${n}/${d}/${chosenShape}`
      if (seen.has(key) && attempt < count * 20) continue
      seen.add(key)
      questions.push({ kind: 'fractions', mode, value: { n, d }, shape: chosenShape })
    } else if (mode === 'compare') {
      const d1 = pick(denoms, random)
      const n1 = 1 + Math.floor(random() * (d1 - 1))
      const d2 = random() < 0.35 ? d1 : pick(denoms, random)
      const n2 = 1 + Math.floor(random() * (d2 - 1))
      if (d1 === d2 && n1 === n2) continue
      const key = `${n1}/${d1}:${n2}/${d2}`
      if (seen.has(key)) continue
      seen.add(key)
      const lhs = n1 * d2
      const rhs = n2 * d1
      const compareAnswer: '<' | '>' | '=' = lhs < rhs ? '<' : lhs > rhs ? '>' : '='
      questions.push({
        kind: 'fractions',
        mode,
        left: { n: n1, d: d1 },
        right: { n: n2, d: d2 },
        compareAnswer,
        showVisuals,
      })
    } else {
      // arithmetic
      const op: '+' | '−' = random() < 0.5 ? '+' : '−'
      const d1 = pick(denoms, random)
      const d2 = denomRule === 'same' ? d1 : pick(denoms, random)
      if (denomRule === 'unlike' && d1 === d2) continue
      const n1 = 1 + Math.floor(random() * (d1 - 1))
      const n2 = 1 + Math.floor(random() * (d2 - 1))
      const num = op === '+' ? n1 * d2 + n2 * d1 : n1 * d2 - n2 * d1
      const den = d1 * d2
      if (num <= 0 || num > den) continue // keep proper/unit results in (0, 1]
      const key = `${n1}/${d1}${op}${n2}/${d2}`
      if (seen.has(key)) continue
      seen.add(key)
      const answerFrac = denomRule === 'same' ? { n: op === '+' ? n1 + n2 : n1 - n2, d: d1 } : simplify(num, den)
      questions.push({
        kind: 'fractions',
        mode,
        left: { n: n1, d: d1 },
        right: { n: n2, d: d2 },
        op,
        answerFrac,
      })
    }
  }

  if (questions.length === 0) {
    return error('Could not generate fraction questions for these settings. Try a larger denominator.')
  }

  return { questions, error: '' }
}
