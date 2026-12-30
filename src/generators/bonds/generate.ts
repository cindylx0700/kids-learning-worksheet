import { seededRandom } from '../../core/random'

export type BondsMode = 'number-bonds' | 'ten-frames'
export type BondsMissing = 'part' | 'whole' | 'mixed'

export interface BondsSettings {
  mode: BondsMode
  target: number
  fixedTarget: boolean
  missing: BondsMissing
  allowZero: boolean
  count: number
}

export interface BondsQuestion {
  kind: 'bonds'
  mode: BondsMode
  whole: number
  partA: number
  partB: number
  hidden: 'whole' | 'partA' | 'partB'
}

export const defaultBonds: BondsSettings = {
  mode: 'number-bonds',
  target: 10,
  fixedTarget: true,
  missing: 'part',
  allowZero: false,
  count: 8,
}

export function generateBonds(settings: BondsSettings, seed: number) {
  const { mode, target, fixedTarget, missing, allowZero, count } = settings
  const error = (message: string) => ({ questions: [] as BondsQuestion[], error: message })

  const effectiveTarget = mode === 'ten-frames' ? 10 : target
  if (!Number.isInteger(effectiveTarget) || effectiveTarget < 2 || effectiveTarget > 20) {
    return error('Choose a target whole number from 2 to 20.')
  }
  if (!Number.isInteger(count) || count < 1 || count > 16) {
    return error('Enter between 1 and 16 questions.')
  }

  const random = seededRandom(seed)
  const minPart = allowZero ? 0 : 1

  const questions: BondsQuestion[] = Array.from({ length: count }, () => {
    const whole = (mode === 'ten-frames' || fixedTarget)
      ? effectiveTarget
      : Math.max(2, minPart * 2) + Math.floor(random() * (effectiveTarget - Math.max(2, minPart * 2) + 1))

    const maxPart = whole - minPart
    const partA = minPart + Math.floor(random() * (maxPart - minPart + 1))
    const partB = whole - partA

    let hidden: BondsQuestion['hidden']
    if (mode === 'ten-frames') {
      hidden = 'partB'
    } else if (missing === 'whole') {
      hidden = 'whole'
    } else if (missing === 'part') {
      hidden = random() < 0.5 ? 'partA' : 'partB'
    } else {
      const r = random()
      hidden = r < 0.34 ? 'whole' : r < 0.67 ? 'partA' : 'partB'
    }

    return { kind: 'bonds', mode, whole, partA, partB, hidden }
  })

  return { questions, error: '' }
}
