import { seededRandom } from '../../core/random'

export type SudokuSize = 4 | 6 | 9
export type SudokuSymbolMode = 'icons' | 'numbers'
export type SudokuDifficulty = 'easy' | 'medium' | 'hard'
export type SudokuIconTheme = 'basic-shapes' | 'shapes' | 'classic' | 'nature' | 'sky'
export type SudokuIcon =
  | 'apple' | 'star' | 'heart' | 'fish' | 'flower' | 'car'
  | 'circle' | 'triangle' | 'square' | 'diamond' | 'cross' | 'plus'
  | 'sun' | 'moon' | 'cloud' | 'leaf'

export const sudokuIconThemes: Record<SudokuIconTheme, { label: string; icons: SudokuIcon[] }> = {
  'basic-shapes': { label: 'Simple Shapes (○ △ □ × + ◇)', icons: ['circle', 'triangle', 'square', 'cross', 'plus', 'diamond'] },
  shapes: { label: 'Easy Symbols (○ ★ ♥ ◇ △ □)', icons: ['circle', 'star', 'heart', 'diamond', 'triangle', 'square'] },
  classic: { label: 'Classic (Apple, Star, Heart, Fish…)', icons: ['apple', 'star', 'heart', 'fish', 'flower', 'car'] },
  nature: { label: 'Nature (Sun, Moon, Cloud, Leaf…)', icons: ['sun', 'moon', 'cloud', 'leaf', 'flower', 'star'] },
  sky: { label: 'Adventure (Car, Fish, Sun, Moon…)', icons: ['car', 'fish', 'sun', 'moon', 'star', 'cloud'] },
}

export interface SudokuSettings {
  size: SudokuSize
  symbolMode: SudokuSymbolMode
  iconTheme: SudokuIconTheme
  difficulty: SudokuDifficulty
  count: number
  showCutPaste: boolean
}

export interface SudokuQuestion {
  kind: 'sudoku'
  size: SudokuSize
  boxRows: number
  boxCols: number
  symbolMode: SudokuSymbolMode
  puzzle: number[][]
  solution: number[][]
  icons: SudokuIcon[]
  cutTiles?: SudokuIcon[]
}

export const defaultSudoku: SudokuSettings = {
  size: 4,
  symbolMode: 'icons',
  iconTheme: 'basic-shapes',
  difficulty: 'easy',
  count: 2,
  showCutPaste: true,
}

function boxDims(size: SudokuSize): [number, number] {
  if (size === 4) return [2, 2]
  if (size === 6) return [2, 3]
  return [3, 3]
}

function isValid(board: number[][], size: number, boxRows: number, boxCols: number, r: number, c: number, val: number) {
  for (let i = 0; i < size; i++) {
    if (board[r][i] === val || board[i][c] === val) return false
  }
  const br = Math.floor(r / boxRows) * boxRows
  const bc = Math.floor(c / boxCols) * boxCols
  for (let dr = 0; dr < boxRows; dr++) {
    for (let dc = 0; dc < boxCols; dc++) {
      if (board[br + dr][bc + dc] === val) return false
    }
  }
  return true
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function fillBoard(board: number[][], size: number, boxRows: number, boxCols: number, random: () => number): boolean {
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (board[r][c] === 0) {
        const candidates = shuffled(Array.from({ length: size }, (_, i) => i + 1), random)
        for (const val of candidates) {
          if (isValid(board, size, boxRows, boxCols, r, c, val)) {
            board[r][c] = val
            if (fillBoard(board, size, boxRows, boxCols, random)) return true
            board[r][c] = 0
          }
        }
        return false
      }
    }
  }
  return true
}

function countSolutions(board: number[][], size: number, boxRows: number, boxCols: number, limit = 2): number {
  // MRV heuristic: pick empty cell with fewest valid candidates for fast 9x9 verification
  let bestR = -1
  let bestC = -1
  let bestCandidates: number[] = []
  let minLen = size + 1

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (board[r][c] === 0) {
        const cands: number[] = []
        for (let val = 1; val <= size; val++) {
          if (isValid(board, size, boxRows, boxCols, r, c, val)) cands.push(val)
        }
        if (cands.length === 0) return 0
        if (cands.length < minLen) {
          minLen = cands.length
          bestR = r
          bestC = c
          bestCandidates = cands
          if (minLen === 1) break
        }
      }
    }
    if (minLen === 1) break
  }

  if (bestR === -1) return 1

  let total = 0
  for (const val of bestCandidates) {
    board[bestR][bestC] = val
    total += countSolutions(board, size, boxRows, boxCols, limit - total)
    board[bestR][bestC] = 0
    if (total >= limit) return total
  }
  return total
}

function targetBlanks(size: SudokuSize, difficulty: SudokuDifficulty): number {
  if (size === 4) return difficulty === 'easy' ? 6 : difficulty === 'medium' ? 8 : 10
  if (size === 6) return difficulty === 'easy' ? 14 : difficulty === 'medium' ? 18 : 22
  return difficulty === 'easy' ? 36 : difficulty === 'medium' ? 44 : 50
}

export function generateSudoku(settings: SudokuSettings, seed: number) {
  const { size, symbolMode, iconTheme, difficulty, count, showCutPaste } = settings
  const error = (message: string) => ({ questions: [] as SudokuQuestion[], error: message })

  if (!Number.isInteger(count) || count < 1 || count > 4) {
    return error('Choose between 1 and 4 puzzles.')
  }

  const [boxRows, boxCols] = boxDims(size)
  const effectiveSymbolMode: SudokuSymbolMode = size === 9 ? 'numbers' : symbolMode
  const themeIcons = sudokuIconThemes[iconTheme]?.icons ?? sudokuIconThemes['basic-shapes'].icons
  const random = seededRandom(seed)
  const blanksGoal = targetBlanks(size, difficulty)

  const questions: SudokuQuestion[] = Array.from({ length: count }, () => {
    const solution = Array.from({ length: size }, () => Array(size).fill(0))
    fillBoard(solution, size, boxRows, boxCols, random)

    const puzzle = solution.map(row => [...row])
    const cells = shuffled(
      Array.from({ length: size * size }, (_, i) => [Math.floor(i / size), i % size] as [number, number]),
      random,
    )

    let removed = 0
    for (const [r, c] of cells) {
      if (removed >= blanksGoal) break
      const backup = puzzle[r][c]
      puzzle[r][c] = 0
      const checkBoard = puzzle.map(row => [...row])
      if (countSolutions(checkBoard, size, boxRows, boxCols, 2) === 1) {
        removed++
      } else {
        puzzle[r][c] = backup
      }
    }

    const activeIcons = themeIcons.slice(0, size)
    let cutTiles: SudokuIcon[] | undefined
    if (effectiveSymbolMode === 'icons' && showCutPaste) {
      const needed: SudokuIcon[] = []
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (puzzle[r][c] === 0) needed.push(activeIcons[solution[r][c] - 1])
        }
      }
      cutTiles = shuffled(needed, random)
    }

    return {
      kind: 'sudoku' as const,
      size,
      boxRows,
      boxCols,
      symbolMode: effectiveSymbolMode,
      puzzle,
      solution,
      icons: activeIcons,
      cutTiles,
    }
  })

  return { questions, error: '' }
}
