import { seededRandom } from '../../core/random'

export type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division'
export type Regrouping = 'any' | 'without' | 'with'

export interface ArithmeticSettings {
  operandMin: number
  operandMax: number
  answerMin: number
  answerMax: number
  count: number
  allowZero: boolean
  allowNegative: boolean
  allowRepeats: boolean
  equivalentPairs: boolean
  regrouping: Regrouping
}

export interface ArithmeticQuestion {
  operation: Operation
  left: number
  right: number
  answer: number
}

export const defaultArithmetic: ArithmeticSettings = {
  operandMin: 0, operandMax: 10, answerMin: 0, answerMax: 10,
  count: 12, allowZero: true, allowNegative: false, allowRepeats: false,
  equivalentPairs: true, regrouping: 'any',
}

export const defaultMultiplication: ArithmeticSettings = {
  operandMin: 1, operandMax: 12, answerMin: 0, answerMax: 144,
  count: 16, allowZero: false, allowNegative: false, allowRepeats: false,
  equivalentPairs: true, regrouping: 'any',
}

export const defaultDivision: ArithmeticSettings = {
  operandMin: 1, operandMax: 12, answerMin: 1, answerMax: 12,
  count: 16, allowZero: false, allowNegative: false, allowRepeats: false,
  equivalentPairs: false, regrouping: 'any',
}

export const operations: Record<Operation, { label: string; symbol: string; regrouping: string }> = {
  addition: { label: 'Addition', symbol: '+', regrouping: 'carrying' },
  subtraction: { label: 'Subtraction', symbol: '−', regrouping: 'borrowing' },
  multiplication: { label: 'Multiplication', symbol: '×', regrouping: '' },
  division: { label: 'Division', symbol: '÷', regrouping: '' },
}

function requiresRegrouping(left: number, right: number, operation: Operation) {
  while (left > 0 || right > 0) {
    const leftDigit = left % 10
    const rightDigit = right % 10
    if (operation === 'addition' ? leftDigit + rightDigit >= 10 : leftDigit < rightDigit) return true
    left = Math.floor(left / 10)
    right = Math.floor(right / 10)
  }
  return false
}

export function generateArithmetic(operation: Operation, settings: ArithmeticSettings, seed: number) {
  const { operandMin, operandMax, answerMin, answerMax, count } = settings
  const error = (message: string, available = 0) => ({ questions: [] as ArithmeticQuestion[], error: message, available })
  const isAddSub = operation === 'addition' || operation === 'subtraction'
  const minimum = isAddSub && settings.allowNegative ? -100 : 0
  const maxOperandLimit = 100
  const maxAnswerLimit = operation === 'multiplication' ? 1000 : 100
  if (![operandMin, operandMax].every(value => Number.isInteger(value) && value >= minimum && value <= maxOperandLimit)) {
    return error(`Enter whole numbers from ${minimum} to ${maxOperandLimit} for the operand range.`)
  }
  if (![answerMin, answerMax].every(value => Number.isInteger(value) && value >= minimum && value <= maxAnswerLimit)) {
    return error(`Enter whole numbers from ${minimum} to ${maxAnswerLimit} for the answer range.`)
  }
  if (operandMin > operandMax || answerMin > answerMax) return error('The minimum must be less than or equal to the maximum.')
  if (!Number.isInteger(count) || count < 1 || count > 200) return error('Choose between 1 and 200 questions.')
  if (isAddSub && settings.regrouping !== 'any' && (operandMin < 0 || answerMin < 0)) {
    return error('Carrying and borrowing settings require non-negative operand and answer ranges.')
  }

  const equivalentPairs = (operation === 'addition' || operation === 'multiplication') && settings.equivalentPairs
  const pool: ArithmeticQuestion[] = []
  if (operation === 'division') {
    for (let divisor = operandMin; divisor <= operandMax; divisor++) {
      if (divisor === 0) continue
      for (let quotient = answerMin; quotient <= answerMax; quotient++) {
        if (!settings.allowZero && quotient === 0) continue
        const dividend = divisor * quotient
        pool.push({ operation, left: dividend, right: divisor, answer: quotient })
      }
    }
  } else {
    for (let left = operandMin; left <= operandMax; left++) {
      for (let right = operandMin; right <= operandMax; right++) {
        if (!settings.allowZero && (left === 0 || right === 0)) continue
        if (equivalentPairs && left > right) continue
        const answer = operation === 'addition' ? left + right : operation === 'subtraction' ? left - right : left * right
        if (answer < answerMin || answer > answerMax) continue
        if (isAddSub && settings.regrouping !== 'any' && requiresRegrouping(left, right, operation) !== (settings.regrouping === 'with')) continue
        pool.push({ operation, left, right, answer })
      }
    }
  }
  if (!pool.length) return error('No questions match these ranges and rules. Adjust the settings.')
  if (!settings.allowRepeats && count > pool.length) return error(`Only ${pool.length} unique questions match. Reduce the count, allow repeats, or change the ranges.`, pool.length)

  const random = seededRandom(seed)
  for (let index = pool.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1))
    ;[pool[index], pool[other]] = [pool[other], pool[index]]
  }
  const questions = Array.from({ length: count }, (_, index) => {
    const question = pool[index % pool.length]
    if (equivalentPairs && random() < 0.5) return { ...question, left: question.right, right: question.left }
    return question
  })
  return { questions, error: '', available: pool.length }
}

export function formatEquation(question: ArithmeticQuestion) {
  const { left, right, operation } = question
  const rightOperand = right < 0 ? `(${right})` : String(right)
  return `${left} ${operations[operation].symbol} ${rightOperand} =`.replaceAll('-', '−')
}
