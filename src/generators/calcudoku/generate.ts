import { seededRandom } from '../../core/random'

export type CalcudokuSize = 4 | 5 | 6
export type CalcudokuOps = 'add' | 'add-sub' | 'super'
export type CalcudokuDifficulty = 'easy' | 'medium' | 'hard'

export interface CalcudokuSettings {
  size: CalcudokuSize
  ops: CalcudokuOps
  difficulty: CalcudokuDifficulty
  count: number
}

export interface CalcudokuCage {
  id: number
  cells: Array<[number, number]>
  clue: string
  anchor: [number, number]
}

export interface CalcudokuQuestion {
  kind: 'calcudoku'
  size: CalcudokuSize
  solution: number[][]
  cageIds: number[][]
  cages: CalcudokuCage[]
}

export const defaultCalcudoku: CalcudokuSettings = {
  size: 4,
  ops: 'add',
  difficulty: 'easy',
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
  const board = Array.from({ length: size }, () => Array(size).fill(0))
  const fill = (idx: number): boolean => {
    if (idx === size * size) return true
    const r = Math.floor(idx / size)
    const c = idx % size
    for (const val of shuffled(Array.from({ length: size }, (_, i) => i + 1), random)) {
      let ok = true
      for (let k = 0; k < size; k++) {
        if (board[r][k] === val || board[k][c] === val) { ok = false; break }
      }
      if (ok) {
        board[r][c] = val
        if (fill(idx + 1)) return true
        board[r][c] = 0
      }
    }
    return false
  }
  fill(0)
  return board
}

function buildCalcudoku(size: CalcudokuSize, ops: CalcudokuOps, difficulty: CalcudokuDifficulty, random: () => number): CalcudokuQuestion {
  const solution = generateLatinSquare(size, random)
  const cageIds = Array.from({ length: size }, () => Array(size).fill(-1))
  const cages: CalcudokuCage[] = []
  let nextId = 0

  const maxCageSize = difficulty === 'easy' ? 2 : difficulty === 'medium' ? 3 : 4
  const singleChance = difficulty === 'easy' ? 0.25 : difficulty === 'medium' ? 0.1 : 0.04

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (cageIds[r][c] !== -1) continue
      const id = nextId++
      let targetLen = 2
      if (random() < singleChance) {
        targetLen = 1
      } else if (maxCageSize >= 4 && random() < 0.35) {
        targetLen = 4
      } else if (maxCageSize >= 3 && random() < 0.5) {
        targetLen = 3
      }
      const cells: Array<[number, number]> = [[r, c]]
      cageIds[r][c] = id

      while (cells.length < targetLen) {
        const frontier: Array<[number, number]> = []
        for (const [cr, cc] of cells) {
          for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
            const nr = cr + dr
            const nc = cc + dc
            if (nr >= 0 && nr < size && nc >= 0 && nc < size && cageIds[nr][nc] === -1) {
              frontier.push([nr, nc])
            }
          }
        }
        if (frontier.length === 0) break
        const [nr, nc] = frontier[Math.floor(random() * frontier.length)]
        cageIds[nr][nc] = id
        cells.push([nr, nc])
      }

      const sorted = [...cells].sort((a, b) => a[0] - b[0] || a[1] - b[1])
      const anchor = sorted[0]
      const vals = cells.map(([cr, cc]) => solution[cr][cc])

      let clue: string
      if (vals.length === 1) {
        clue = String(vals[0])
      } else if (vals.length === 2) {
        const [a, b] = vals[0] >= vals[1] ? [vals[0], vals[1]] : [vals[1], vals[0]]
        const choices: string[] = [`${a + b}+`]
        if (ops === 'add-sub' || ops === 'super') {
          choices.push(`${a - b}−`)
        }
        if (ops === 'super') {
          choices.push(`${a * b}×`)
          if (b > 0 && a % b === 0) choices.push(`${a / b}÷`)
        }
        clue = choices[Math.floor(random() * choices.length)]
      } else {
        const sum = vals.reduce((acc, v) => acc + v, 0)
        const prod = vals.reduce((acc, v) => acc * v, 1)
        clue = ops === 'super' && random() < 0.45 ? `${prod}×` : `${sum}+`
      }

      cages.push({ id, cells, clue, anchor })
    }
  }

  return { kind: 'calcudoku', size, solution, cageIds, cages }
}

export function generateCalcudoku(settings: CalcudokuSettings, seed: number) {
  const { size, ops, difficulty, count } = settings
  const error = (message: string) => ({ questions: [] as CalcudokuQuestion[], error: message })

  if (!Number.isInteger(count) || count < 1 || count > 4) {
    return error('Choose between 1 and 4 puzzles.')
  }

  const random = seededRandom(seed)
  const questions: CalcudokuQuestion[] = Array.from({ length: count }, () => buildCalcudoku(size, ops, difficulty, random))
  return { questions, error: '' }
}
