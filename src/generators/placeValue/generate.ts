import { seededRandom } from '../../core/random'

export type PlaceValueMode = 'blocks' | 'expand' | 'compose'
export type PlaceValueDigits = 2 | 3 | 4

export interface PlaceValueSettings {
  mode: PlaceValueMode
  digits: PlaceValueDigits
  count: number
}

export interface PlaceValueQuestion {
  kind: 'place'
  mode: PlaceValueMode
  value: number
  parts: number[] // e.g. [300, 40, 5]
  hundreds: number
  tens: number
  ones: number
}

export const defaultPlaceValue: PlaceValueSettings = {
  mode: 'blocks',
  digits: 3,
  count: 6,
}

export function generatePlaceValue(settings: PlaceValueSettings, seed: number) {
  const { mode, digits, count } = settings
  const error = (message: string) => ({ questions: [] as PlaceValueQuestion[], error: message })

  if (!Number.isInteger(count) || count < 2 || count > 20) {
    return error('Choose between 2 and 20 questions.')
  }

  const effectiveDigits: PlaceValueDigits = mode === 'blocks' && digits === 4 ? 3 : digits
  const minVal = effectiveDigits === 2 ? 11 : effectiveDigits === 3 ? 101 : 1001
  const maxVal = mode === 'blocks' && effectiveDigits === 3 ? 499 : effectiveDigits === 2 ? 99 : effectiveDigits === 3 ? 999 : 9999

  const random = seededRandom(seed)
  const seen = new Set<number>()
  const questions: PlaceValueQuestion[] = []

  for (let attempt = 0; attempt < count * 30 && questions.length < count; attempt++) {
    const val = minVal + Math.floor(random() * (maxVal - minVal + 1))
    if (seen.has(val)) continue
    seen.add(val)

    const thousands = Math.floor(val / 1000)
    const hundreds = Math.floor((val % 1000) / 100)
    const tens = Math.floor((val % 100) / 10)
    const ones = val % 10

    const parts: number[] = []
    if (effectiveDigits >= 4) parts.push(thousands * 1000)
    if (effectiveDigits >= 3) parts.push(hundreds * 100)
    parts.push(tens * 10)
    parts.push(ones)

    questions.push({
      kind: 'place',
      mode,
      value: val,
      parts,
      hundreds,
      tens,
      ones,
    })
  }

  return { questions, error: '' }
}
