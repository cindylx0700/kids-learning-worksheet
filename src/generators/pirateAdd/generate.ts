import { seededRandom } from '../../core/random'

export type PirateMode = 'add' | 'convert'
export type PirateRegroup = 'any' | 'with' | 'without'

export interface PirateAddSettings {
  mode: PirateMode
  regroup: PirateRegroup
  includeHundreds: boolean
  count: number
}

export interface PirateAddQuestion {
  kind: 'pirate-add'
  mode: PirateMode
  includeHundreds: boolean
  leftValue: number
  rightValue?: number
  answerValue: number
  leftSymbols: string
  rightSymbols?: string
  answerSymbols: string
}

export const defaultPirateAdd: PirateAddSettings = {
  mode: 'add',
  regroup: 'with',
  includeHundreds: false,
  count: 8,
}

export function toPirateSymbols(value: number, includeHundreds: boolean): string {
  const hundreds = includeHundreds ? Math.floor(value / 100) : 0
  const rem = includeHundreds ? value % 100 : value
  const tens = Math.floor(rem / 10)
  const ones = rem % 10
  return `${'□'.repeat(hundreds)}${'X'.repeat(tens)}${'•'.repeat(ones)}`
}

export function generatePirateAdd(settings: PirateAddSettings, seed: number) {
  const { mode, regroup, includeHundreds, count } = settings
  const error = (message: string) => ({ questions: [] as PirateAddQuestion[], error: message })

  if (!Number.isInteger(count) || count < 2 || count > 16) {
    return error('Choose between 2 and 16 questions.')
  }

  const random = seededRandom(seed)
  const questions: PirateAddQuestion[] = []
  const seen = new Set<string>()

  if (mode === 'convert') {
    const maxVal = includeHundreds ? 299 : 99
    for (let attempt = 0; attempt < count * 30 && questions.length < count; attempt++) {
      const val = 11 + Math.floor(random() * (maxVal - 10))
      if (seen.has(String(val))) continue
      seen.add(String(val))
      questions.push({
        kind: 'pirate-add',
        mode,
        includeHundreds,
        leftValue: val,
        answerValue: val,
        leftSymbols: toPirateSymbols(val, includeHundreds),
        answerSymbols: String(val),
      })
    }
  } else {
    const maxSum = includeHundreds ? 199 : 99
    for (let attempt = 0; attempt < count * 50 && questions.length < count; attempt++) {
      const a = 4 + Math.floor(random() * (includeHundreds ? 85 : 55))
      const b = 4 + Math.floor(random() * (includeHundreds ? 85 : 45))
      const sum = a + b
      if (sum > maxSum) continue
      const carries = (a % 10) + (b % 10) >= 10
      if (regroup === 'with' && !carries) continue
      if (regroup === 'without' && carries) continue
      // Keep symbol strings tidy (<= 6 tens per operand)
      if (!includeHundreds && (Math.floor(a / 10) > 6 || Math.floor(b / 10) > 6)) continue
      const key = `${a}+${b}`
      if (seen.has(key)) continue
      seen.add(key)
      questions.push({
        kind: 'pirate-add',
        mode,
        includeHundreds,
        leftValue: a,
        rightValue: b,
        answerValue: sum,
        leftSymbols: toPirateSymbols(a, includeHundreds),
        rightSymbols: toPirateSymbols(b, includeHundreds),
        answerSymbols: toPirateSymbols(sum, includeHundreds),
      })
    }
  }

  if (questions.length === 0) {
    return error('Could not generate symbol place-value questions for these settings.')
  }

  return { questions, error: '' }
}
