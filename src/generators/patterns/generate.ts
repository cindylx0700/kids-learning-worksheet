import { seededRandom } from '../../core/random'
import type { SudokuIcon } from '../sudoku/generate'

export type PatternMode = 'shapes' | 'numbers'
export type PatternRule = 'mixed' | 'AB' | 'AAB' | 'ABB' | 'ABC' | 'AABB'

export interface PatternsSettings {
  mode: PatternMode
  rule: PatternRule
  count: number
  missingCount: 1 | 2
}

export interface PatternCell {
  icon?: SudokuIcon
  value?: number
  hidden: boolean
}

export interface PatternQuestion {
  kind: 'patterns'
  mode: PatternMode
  ruleLabel: string
  cells: PatternCell[]
}

export const defaultPatterns: PatternsSettings = {
  mode: 'shapes',
  rule: 'mixed',
  count: 8,
  missingCount: 1,
}

const PATTERN_ICONS: SudokuIcon[] = [
  'circle', 'triangle', 'square', 'diamond', 'star', 'heart',
  'apple', 'fish', 'flower', 'sun', 'moon', 'cloud', 'leaf', 'car',
]

const RULES: Array<Exclude<PatternRule, 'mixed'>> = ['AB', 'AAB', 'ABB', 'ABC', 'AABB']

const RULE_TEMPLATES: Record<Exclude<PatternRule, 'mixed'>, number[]> = {
  AB: [0, 1],
  AAB: [0, 0, 1],
  ABB: [0, 1, 1],
  ABC: [0, 1, 2],
  AABB: [0, 0, 1, 1],
}

export function generatePatterns(settings: PatternsSettings, seed: number) {
  const { mode, rule, count, missingCount } = settings
  const error = (message: string) => ({ questions: [] as PatternQuestion[], error: message })

  if (!Number.isInteger(count) || count < 1 || count > 20) {
    return error('Enter between 1 and 20 pattern rows.')
  }

  const random = seededRandom(seed)
  const seqLength = 8

  const questions: PatternQuestion[] = Array.from({ length: count }, (_, qIndex) => {
    if (mode === 'numbers') {
      const steps = [1, 2, 3, 5, 10, -1, -2]
      const step = steps[(qIndex + Math.floor(random() * steps.length)) % steps.length]
      const start = step > 0
        ? Math.floor(random() * Math.max(1, Math.min(20, 99 - step * seqLength)))
        : Math.abs(step) * seqLength + Math.floor(random() * 15)
      const cells: PatternCell[] = Array.from({ length: seqLength }, (_, i) => ({
        value: start + i * step,
        hidden: i >= seqLength - missingCount,
      }))
      return {
        kind: 'patterns' as const,
        mode,
        ruleLabel: step > 0 ? `+${step}` : `−${Math.abs(step)}`,
        cells,
      }
    }

    const chosenRule: Exclude<PatternRule, 'mixed'> = rule === 'mixed'
      ? RULES[(qIndex + Math.floor(random() * RULES.length)) % RULES.length]
      : rule
    const template = RULE_TEMPLATES[chosenRule]
    const distinctNeeded = Math.max(...template) + 1
    const pool = [...PATTERN_ICONS]
    const chosenIcons: SudokuIcon[] = []
    for (let i = 0; i < distinctNeeded; i++) {
      const idx = Math.floor(random() * pool.length)
      chosenIcons.push(pool[idx])
      pool.splice(idx, 1)
    }

    const cells: PatternCell[] = Array.from({ length: seqLength }, (_, i) => ({
      icon: chosenIcons[template[i % template.length]],
      hidden: i >= seqLength - missingCount,
    }))

    return {
      kind: 'patterns' as const,
      mode,
      ruleLabel: chosenRule,
      cells,
    }
  })

  return { questions, error: '' }
}
