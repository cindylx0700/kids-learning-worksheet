import { seededRandom } from '../../core/random'

export type WordProblemLang = 'zh' | 'en'
export type WordProblemType = 'two-step' | 'one-step' | 'mixed'
export type WordProblemRange = 20 | 100

export interface WordProblemsSettings {
  lang: WordProblemLang
  problemType: WordProblemType
  maxSum: WordProblemRange
  count: number
}

export interface WordProblemQuestion {
  kind: 'word-problems'
  lang: WordProblemLang
  prompt: string
  operands: number[] // length 2 or 3
  ops: Array<'+' | '−'> // length 1 or 2
  answer: number
  unit: string
  answerSentenceBefore: string
  answerSentenceAfter: string
}

export const defaultWordProblems: WordProblemsSettings = {
  lang: 'zh',
  problemType: 'two-step',
  maxSum: 20,
  count: 4,
}

function randInt(min: number, max: number, random: () => number): number {
  return min + Math.floor(random() * (max - min + 1))
}

function makeZhTwoStep(idx: number, maxSum: number, random: () => number): WordProblemQuestion {
  const high = maxSum === 20 ? 8 : 35
  const low = maxSum === 20 ? 2 : 8
  const template = idx % 6

  if (template === 0) {
    const a = randInt(low, high, random)
    const b = randInt(low, high, random)
    const c = randInt(low, Math.max(low, Math.min(high, maxSum - a - b)), random)
    return {
      kind: 'word-problems', lang: 'zh',
      prompt: `小鸡在草地上捉了 ${a} 条虫子，在大树下捉了 ${b} 条，在河边又捉了 ${c} 条，小鸡一共捉了多少条虫子？`,
      operands: [a, b, c], ops: ['+', '+'], answer: a + b + c, unit: '条',
      answerSentenceBefore: '答：小鸡一共捉了', answerSentenceAfter: '条虫子。',
    }
  }
  if (template === 1) {
    const a = randInt(low + 2, high + 3, random)
    const b = randInt(low, high, random)
    const c = randInt(low, Math.min(high, a + b - 1), random)
    return {
      kind: 'word-problems', lang: 'zh',
      prompt: `树上原来有 ${a} 只小鸟，又飞来了 ${b} 只，后来飞走了 ${c} 只，现在树上有多少只小鸟？`,
      operands: [a, b, c], ops: ['+', '−'], answer: a + b - c, unit: '只',
      answerSentenceBefore: '答：现在树上有', answerSentenceAfter: '只小鸟。',
    }
  }
  if (template === 2) {
    const a = randInt(low, high, random)
    const b = randInt(low, high, random)
    const c = randInt(low, Math.max(low, Math.min(high, maxSum - a - b)), random)
    return {
      kind: 'word-problems', lang: 'zh',
      prompt: `小明搭积木用了 ${a} 块，小红用了 ${b} 块，小刚用了 ${c} 块，他们三人一共用了多少块积木？`,
      operands: [a, b, c], ops: ['+', '+'], answer: a + b + c, unit: '块',
      answerSentenceBefore: '答：他们一共用了', answerSentenceAfter: '块积木。',
    }
  }
  if (template === 3) {
    const total = randInt(maxSum === 20 ? 12 : 45, maxSum, random)
    const b = randInt(low, Math.floor(total / 2) - 1, random)
    const c = randInt(low, Math.floor(total / 2) - 1, random)
    return {
      kind: 'word-problems', lang: 'zh',
      prompt: `篮子里一共有 ${total} 个苹果，上午吃了 ${b} 个，下午又吃了 ${c} 个，篮子里还剩多少个苹果？`,
      operands: [total, b, c], ops: ['−', '−'], answer: total - b - c, unit: '个',
      answerSentenceBefore: '答：篮子里还剩', answerSentenceAfter: '个苹果。',
    }
  }
  if (template === 4) {
    const a = randInt(low, high, random)
    const b = randInt(low, high, random)
    const c = randInt(low, Math.max(low, Math.min(high, maxSum - a - b)), random)
    return {
      kind: 'word-problems', lang: 'zh',
      prompt: `东东有 ${a} 辆小汽车、${b} 个小皮球和 ${c} 个积木人，东东一共有多少个玩具？`,
      operands: [a, b, c], ops: ['+', '+'], answer: a + b + c, unit: '个',
      answerSentenceBefore: '答：东东一共有', answerSentenceAfter: '个玩具。',
    }
  }
  const a = randInt(low + 3, high + 4, random)
  const b = randInt(low, a - 1, random)
  const c = randInt(low, Math.max(low, Math.min(high, maxSum - (a - b))), random)
  return {
    kind: 'word-problems', lang: 'zh',
    prompt: `公交车上原来有 ${a} 位乘客，到站下去了 ${b} 位，又上来了 ${c} 位，现在车上有多少位乘客？`,
    operands: [a, b, c], ops: ['−', '+'], answer: a - b + c, unit: '位',
    answerSentenceBefore: '答：现在车上有', answerSentenceAfter: '位乘客。',
  }
}

function makeZhOneStep(idx: number, maxSum: number, random: () => number): WordProblemQuestion {
  const isAdd = idx % 2 === 0
  if (isAdd) {
    const a = randInt(3, Math.floor(maxSum * 0.55), random)
    const b = randInt(2, Math.max(2, maxSum - a), random)
    return {
      kind: 'word-problems', lang: 'zh',
      prompt: `小红有 ${a} 支铅笔，妈妈又给她买了 ${b} 支，小红现在一共有多少支铅笔？`,
      operands: [a, b], ops: ['+'], answer: a + b, unit: '支',
      answerSentenceBefore: '答：小红现在一共有', answerSentenceAfter: '支铅笔。',
    }
  }
  const a = randInt(maxSum === 20 ? 10 : 30, maxSum, random)
  const b = randInt(2, a - 2, random)
  return {
    kind: 'word-problems', lang: 'zh',
    prompt: `书架上原来有 ${a} 本故事书，借走了 ${b} 本，书架上还剩多少本故事书？`,
    operands: [a, b], ops: ['−'], answer: a - b, unit: '本',
    answerSentenceBefore: '答：书架上还剩', answerSentenceAfter: '本故事书。',
  }
}

function makeEnTwoStep(idx: number, maxSum: number, random: () => number): WordProblemQuestion {
  const high = maxSum === 20 ? 8 : 35
  const low = maxSum === 20 ? 2 : 8
  const template = idx % 5

  if (template === 0) {
    const a = randInt(low, high, random)
    const b = randInt(low, high, random)
    const c = randInt(low, Math.max(low, Math.min(high, maxSum - a - b)), random)
    return {
      kind: 'word-problems', lang: 'en',
      prompt: `Mia collected ${a} shells on the beach, ${b} near the rocks, and ${c} by the jetty. How many shells did she collect altogether?`,
      operands: [a, b, c], ops: ['+', '+'], answer: a + b + c, unit: 'shells',
      answerSentenceBefore: 'Answer: Mia collected', answerSentenceAfter: 'shells.',
    }
  }
  if (template === 1) {
    const a = randInt(low + 2, high + 3, random)
    const b = randInt(low, high, random)
    const c = randInt(low, Math.min(high, a + b - 1), random)
    return {
      kind: 'word-problems', lang: 'en',
      prompt: `There were ${a} kookaburras in a gum tree. ${b} more flew in, and then ${c} flew away. How many kookaburras are in the tree now?`,
      operands: [a, b, c], ops: ['+', '−'], answer: a + b - c, unit: 'kookaburras',
      answerSentenceBefore: 'Answer: There are', answerSentenceAfter: 'kookaburras now.',
    }
  }
  if (template === 2) {
    const total = randInt(maxSum === 20 ? 12 : 45, maxSum, random)
    const b = randInt(low, Math.floor(total / 2) - 1, random)
    const c = randInt(low, Math.floor(total / 2) - 1, random)
    return {
      kind: 'word-problems', lang: 'en',
      prompt: `Liam had ${total} stickers. He gave ${b} to his sister and ${c} to his friend. How many stickers does Liam have left?`,
      operands: [total, b, c], ops: ['−', '−'], answer: total - b - c, unit: 'stickers',
      answerSentenceBefore: 'Answer: Liam has', answerSentenceAfter: 'stickers left.',
    }
  }
  if (template === 3) {
    const a = randInt(low, high, random)
    const b = randInt(low, high, random)
    const c = randInt(low, Math.max(low, Math.min(high, maxSum - a - b)), random)
    return {
      kind: 'word-problems', lang: 'en',
      prompt: `Noah built a tower with ${a} red blocks, ${b} blue blocks, and ${c} yellow blocks. How many blocks did he use in total?`,
      operands: [a, b, c], ops: ['+', '+'], answer: a + b + c, unit: 'blocks',
      answerSentenceBefore: 'Answer: Noah used', answerSentenceAfter: 'blocks.',
    }
  }
  const a = randInt(low + 3, high + 4, random)
  const b = randInt(low, a - 1, random)
  const c = randInt(low, Math.max(low, Math.min(high, maxSum - (a - b))), random)
  return {
    kind: 'word-problems', lang: 'en',
    prompt: `A school bus had ${a} students. At the first stop, ${b} students got off and ${c} students got on. How many students are on the bus now?`,
    operands: [a, b, c], ops: ['−', '+'], answer: a - b + c, unit: 'students',
    answerSentenceBefore: 'Answer: There are', answerSentenceAfter: 'students on the bus.',
  }
}

function makeEnOneStep(idx: number, maxSum: number, random: () => number): WordProblemQuestion {
  const isAdd = idx % 2 === 0
  if (isAdd) {
    const a = randInt(3, Math.floor(maxSum * 0.55), random)
    const b = randInt(2, Math.max(2, maxSum - a), random)
    return {
      kind: 'word-problems', lang: 'en',
      prompt: `Chloe baked ${a} muffins in the morning and ${b} more in the afternoon. How many muffins did she bake altogether?`,
      operands: [a, b], ops: ['+'], answer: a + b, unit: 'muffins',
      answerSentenceBefore: 'Answer: Chloe baked', answerSentenceAfter: 'muffins.',
    }
  }
  const a = randInt(maxSum === 20 ? 10 : 30, maxSum, random)
  const b = randInt(2, a - 2, random)
  return {
    kind: 'word-problems', lang: 'en',
    prompt: `There were ${a} books on the library shelf. Students borrowed ${b} books. How many books are left on the shelf?`,
    operands: [a, b], ops: ['−'], answer: a - b, unit: 'books',
    answerSentenceBefore: 'Answer: There are', answerSentenceAfter: 'books left.',
  }
}

export function generateWordProblems(settings: WordProblemsSettings, seed: number) {
  const { lang, problemType, maxSum, count } = settings
  const error = (message: string) => ({ questions: [] as WordProblemQuestion[], error: message })

  if (!Number.isInteger(count) || count < 1 || count > 10) {
    return error('Choose between 1 and 10 word problems.')
  }

  const random = seededRandom(seed)
  const offset = Math.floor(random() * 12)
  const questions: WordProblemQuestion[] = []

  for (let i = 0; i < count; i++) {
    const useTwoStep = problemType === 'two-step' || (problemType === 'mixed' && i % 2 === 0)
    if (lang === 'zh') {
      questions.push(useTwoStep ? makeZhTwoStep(offset + i, maxSum, random) : makeZhOneStep(offset + i, maxSum, random))
    } else {
      questions.push(useTwoStep ? makeEnTwoStep(offset + i, maxSum, random) : makeEnOneStep(offset + i, maxSum, random))
    }
  }

  return { questions, error: '' }
}
