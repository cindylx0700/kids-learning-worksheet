import { seededRandom } from '../../core/random'

export type SymmetryMode = 'reflect-grid' | 'rotate-dots'
export type MirrorAxis = 'mixed' | 'vertical' | 'horizontal'
export type GridDim = 4 | 6

export interface SymmetrySettings {
  mode: SymmetryMode
  axis: MirrorAxis
  gridSize: GridDim
  count: number
}

export interface SymmetryQuestion {
  kind: 'symmetry'
  mode: SymmetryMode
  // reflect-grid
  gridSize?: GridDim
  axis?: 'vertical' | 'horizontal'
  givenCells?: Array<[number, number]>
  answerCells?: Array<[number, number]>
  // rotate-dots (5x5 dot grid: coords 0..4)
  shapeName?: string
  rotationDeg?: 90 | 180 | 270
  originalPoly?: Array<[number, number]>
  rotatedPoly?: Array<[number, number]>
}

export const defaultSymmetry: SymmetrySettings = {
  mode: 'reflect-grid',
  axis: 'mixed',
  gridSize: 4,
  count: 6,
}

// 10 original asymmetric shapes on a 5x5 dot grid (coordinates 0..4)
const DOT_SHAPES: Array<{ name: string; points: Array<[number, number]> }> = [
  { name: 'Arrow', points: [[0, 2], [2, 0], [2, 1], [4, 1], [4, 3], [2, 3], [2, 4]] },
  { name: 'Chomp', points: [[1, 0], [3, 0], [4, 1], [2, 2], [4, 3], [3, 4], [1, 4], [0, 3], [0, 1]] },
  { name: 'Letter N', points: [[0, 4], [0, 0], [1, 0], [3, 3], [3, 0], [4, 0], [4, 4], [3, 4], [1, 1], [1, 4]] },
  { name: 'Letter F', points: [[1, 4], [1, 0], [4, 0], [4, 1], [2, 1], [2, 2], [3, 2], [3, 3], [2, 3], [2, 4]] },
  { name: 'Flag', points: [[1, 4], [1, 0], [4, 1], [2, 2], [2, 4]] },
  { name: 'L-Shape', points: [[1, 0], [2, 0], [2, 3], [4, 3], [4, 4], [1, 4]] },
  { name: 'House', points: [[0, 2], [2, 0], [4, 2], [3, 2], [3, 4], [1, 4], [1, 2]] },
  { name: 'Sailboat', points: [[0, 3], [4, 3], [3, 4], [1, 4], [0, 3], [2, 3], [2, 0], [4, 2], [2, 2]] },
  { name: 'T-Block', points: [[0, 0], [4, 0], [4, 1], [3, 1], [3, 4], [1, 4], [1, 1], [0, 1]] },
  { name: 'Stairs', points: [[0, 4], [0, 2], [1, 2], [1, 1], [2, 1], [2, 0], [4, 0], [4, 4]] },
]

function rotatePoint([x, y]: [number, number], deg: 90 | 180 | 270): [number, number] {
  if (deg === 90) return [4 - y, x] // 90° clockwise
  if (deg === 180) return [4 - x, 4 - y]
  return [y, 4 - x] // 270° CW = 90° counter-clockwise
}

export function generateSymmetry(settings: SymmetrySettings, seed: number) {
  const { mode, axis, gridSize, count } = settings
  const error = (message: string) => ({ questions: [] as SymmetryQuestion[], error: message })

  const maxCount = mode === 'reflect-grid' ? 12 : 6
  if (!Number.isInteger(count) || count < 1 || count > maxCount) {
    return error(`Choose between 1 and ${maxCount} puzzles.`)
  }

  const random = seededRandom(seed)
  const questions: SymmetryQuestion[] = []

  if (mode === 'reflect-grid') {
    const half = gridSize / 2
    const targetShaded = gridSize === 4 ? 4 : 7
    for (let q = 0; q < count; q++) {
      const chosenAxis: 'vertical' | 'horizontal' = axis === 'mixed' ? (random() < 0.5 ? 'vertical' : 'horizontal') : axis
      const side = random() < 0.5 ? 0 : 1 // 0 = left/top, 1 = right/bottom
      const candidates: Array<[number, number]> = []
      for (let r = 0; r < gridSize; r++) {
        for (let c = 0; c < gridSize; c++) {
          const inHalf = chosenAxis === 'vertical'
            ? (side === 0 ? c < half : c >= half)
            : (side === 0 ? r < half : r >= half)
          if (inHalf) candidates.push([r, c])
        }
      }
      // Shuffle candidates
      for (let i = candidates.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1))
        ;[candidates[i], candidates[j]] = [candidates[j], candidates[i]]
      }
      const givenCells = candidates.slice(0, targetShaded)
      const answerCells: Array<[number, number]> = givenCells.map(([r, c]) =>
        chosenAxis === 'vertical' ? [r, gridSize - 1 - c] : [gridSize - 1 - r, c],
      )
      questions.push({
        kind: 'symmetry',
        mode,
        gridSize,
        axis: chosenAxis,
        givenCells,
        answerCells,
      })
    }
  } else {
    const shuffledShapes = [...DOT_SHAPES]
    for (let i = shuffledShapes.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[shuffledShapes[i], shuffledShapes[j]] = [shuffledShapes[j], shuffledShapes[i]]
    }
    const degs: Array<90 | 180 | 270> = [90, 270, 180]
    for (let q = 0; q < count; q++) {
      const shape = shuffledShapes[q % shuffledShapes.length]
      const rotationDeg = degs[Math.floor(random() * degs.length)]
      const rotatedPoly = shape.points.map(pt => rotatePoint(pt, rotationDeg))
      questions.push({
        kind: 'symmetry',
        mode,
        shapeName: shape.name,
        rotationDeg,
        originalPoly: shape.points,
        rotatedPoly,
      })
    }
  }

  return { questions, error: '' }
}
