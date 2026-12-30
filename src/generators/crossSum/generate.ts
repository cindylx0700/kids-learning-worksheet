import { seededRandom } from '../../core/random'

export type CrossSumDigits = 3 | 4 | 5
export type CrossSumDifficulty = 'easy' | 'medium' | 'hard'
export type CrossSumMaxSum = 0 | 50 | 80 | 100 | 150 | 200

export interface CrossSumSettings {
  digitMax: CrossSumDigits
  difficulty: CrossSumDifficulty
  maxSum: CrossSumMaxSum
  count: number
}

export interface CrossSumQuestion {
  kind: 'cross-sum'
  digitMax: CrossSumDigits
  gridSize: number
  /** 0 = shaded block, 1..digitMax = solution digit */
  solution: number[][]
  /** Pre-filled starter digits on the worksheet (0 = blank for student) */
  givens: number[][]
  rowSums: Array<number | null>
  colSums: Array<number | null>
}

export const defaultCrossSum: CrossSumSettings = {
  digitMax: 4,
  difficulty: 'easy',
  maxSum: 0,
  count: 4,
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function generateLatinSquare(size: number, random: () => number): number[][] {
  const board = Array.from({ length: size }, () => Array(size).fill(-1))
  const fill = (idx: number): boolean => {
    if (idx === size * size) return true
    const r = Math.floor(idx / size)
    const c = idx % size
    for (const val of shuffled(Array.from({ length: size }, (_, i) => i), random)) {
      let ok = true
      for (let k = 0; k < size; k++) {
        if (board[r][k] === val || board[k][c] === val) { ok = false; break }
      }
      if (ok) {
        board[r][c] = val
        if (fill(idx + 1)) return true
        board[r][c] = -1
      }
    }
    return false
  }
  fill(0)
  return board
}

function analyzeLine(line: number[]): { sum: number; terms: number } {
  let total = 0
  let current = 0
  let terms = 0
  for (const cell of line) {
    if (cell === 0) {
      if (current > 0) {
        total += current
        terms++
        current = 0
      }
    } else {
      current = current * 10 + cell
    }
  }
  if (current > 0) {
    total += current
    terms++
  }
  return { sum: total, terms }
}

function buildCrossSum(
  digitMax: CrossSumDigits,
  difficulty: CrossSumDifficulty,
  maxSum: CrossSumMaxSum,
  random: () => number,
): CrossSumQuestion | null {
  const blocksPerLine = digitMax >= 4 ? 2 : 1
  const gridSize = digitMax + blocksPerLine

  for (let attempt = 0; attempt < 60; attempt++) {
    const raw = generateLatinSquare(gridSize, random)
    const solution = raw.map(row => row.map(v => (v < blocksPerLine ? 0 : v - blocksPerLine + 1)))

    const rowInfo = solution.map(row => analyzeLine(row))
    const colInfo = Array.from({ length: gridSize }, (_, c) =>
      analyzeLine(solution.map(row => row[c])),
    )

    const validRowIdx = rowInfo.map((info, i) => (info.terms >= 2 && (maxSum === 0 || info.sum <= maxSum) ? i : -1)).filter(i => i >= 0)
    const validColIdx = colInfo.map((info, i) => (info.terms >= 2 && (maxSum === 0 || info.sum <= maxSum) ? i : -1)).filter(i => i >= 0)

    if (validRowIdx.length < 2 || validColIdx.length < 2) continue

    const hideRate = difficulty === 'easy' ? 0 : difficulty === 'medium' ? 0.25 : 0.42
    const rowSums: Array<number | null> = rowInfo.map((info, i) =>
      validRowIdx.includes(i) && random() >= hideRate ? info.sum : null,
    )
    const colSums: Array<number | null> = colInfo.map((info, i) =>
      validColIdx.includes(i) && random() >= hideRate ? info.sum : null,
    )

    const ensureClues = (arr: Array<number | null>, validIdx: number[], infos: Array<{ sum: number; terms: number }>) => {
      if (arr.filter(v => v !== null).length >= 2) return
      for (const i of validIdx) {
        if (arr[i] === null) {
          arr[i] = infos[i].sum
          if (arr.filter(v => v !== null).length >= 2) break
        }
      }
    }
    ensureClues(rowSums, validRowIdx, rowInfo)
    ensureClues(colSums, validColIdx, colInfo)

    // In Easy mode, pre-fill 2 starter digits to give kids a friendly foothold
    const givens = Array.from({ length: gridSize }, () => Array(gridSize).fill(0))
    if (difficulty === 'easy') {
      const whiteCells: Array<[number, number]> = []
      for (let r = 0; r < gridSize; r++) {
        for (let c = 0; c < gridSize; c++) {
          if (solution[r][c] > 0) whiteCells.push([r, c])
        }
      }
      const picked = shuffled(whiteCells, random).slice(0, 2)
      for (const [r, c] of picked) givens[r][c] = solution[r][c]
    }

    return { kind: 'cross-sum', digitMax, gridSize, solution, givens, rowSums, colSums }
  }

  return null
}

export function generateCrossSum(settings: CrossSumSettings, seed: number) {
  const { digitMax, difficulty, maxSum, count } = settings
  const error = (message: string) => ({ questions: [] as CrossSumQuestion[], error: message })

  if (!Number.isInteger(count) || count < 1 || count > 4) {
    return error('Choose between 1 and 4 puzzles.')
  }

  const random = seededRandom(seed)
  const questions: CrossSumQuestion[] = []
  for (let i = 0; i < count; i++) {
    const q = buildCrossSum(digitMax, difficulty, maxSum, random)
    if (!q) {
      return error(`Could not generate a grid with sums within ${maxSum} for Use 1–${digitMax}. Try a larger max sum or smaller digit range.`)
    }
    questions.push(q)
  }
  return { questions, error: '' }
}
