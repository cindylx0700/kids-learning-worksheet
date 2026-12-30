import { seededRandom } from '../../core/random'

export type MazeSize = 8 | 10 | 14 | 18

export interface MazeSettings {
  size: MazeSize
  count: 1 | 2
}

export interface MazeCell {
  top: boolean
  right: boolean
  bottom: boolean
  left: boolean
}

export interface MazeQuestion {
  kind: 'maze'
  size: MazeSize
  cells: MazeCell[][]
  solution: Array<[number, number]>
}

export const defaultMaze: MazeSettings = {
  size: 10,
  count: 1,
}

function buildMaze(size: MazeSize, random: () => number): MazeQuestion {
  const cells: MazeCell[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ({ top: true, right: true, bottom: true, left: true })),
  )
  const visited: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false))

  // Iterative randomized DFS (perfect spanning-tree maze)
  const stack: Array<[number, number]> = [[0, 0]]
  visited[0][0] = true

  while (stack.length > 0) {
    const [r, c] = stack[stack.length - 1]
    const neighbors: Array<{ nr: number; nc: number; dir: 'top' | 'right' | 'bottom' | 'left'; opp: 'top' | 'right' | 'bottom' | 'left' }> = []
    if (r > 0 && !visited[r - 1][c]) neighbors.push({ nr: r - 1, nc: c, dir: 'top', opp: 'bottom' })
    if (c < size - 1 && !visited[r][c + 1]) neighbors.push({ nr: r, nc: c + 1, dir: 'right', opp: 'left' })
    if (r < size - 1 && !visited[r + 1][c]) neighbors.push({ nr: r + 1, nc: c, dir: 'bottom', opp: 'top' })
    if (c > 0 && !visited[r][c - 1]) neighbors.push({ nr: r, nc: c - 1, dir: 'left', opp: 'right' })

    if (neighbors.length === 0) {
      stack.pop()
      continue
    }
    const pick = neighbors[Math.floor(random() * neighbors.length)]
    cells[r][c][pick.dir] = false
    cells[pick.nr][pick.nc][pick.opp] = false
    visited[pick.nr][pick.nc] = true
    stack.push([pick.nr, pick.nc])
  }

  // Open entrance (top-left) and exit (bottom-right)
  cells[0][0].left = false
  cells[size - 1][size - 1].right = false

  // BFS to verify and extract the exact solution path
  const parent = new Map<string, string | null>()
  const queue: Array<[number, number]> = [[0, 0]]
  parent.set('0,0', null)

  while (queue.length > 0) {
    const [r, c] = queue.shift()!
    if (r === size - 1 && c === size - 1) break
    const cell = cells[r][c]
    const moves: Array<[number, number, boolean]> = [
      [r - 1, c, !cell.top],
      [r, c + 1, !cell.right],
      [r + 1, c, !cell.bottom],
      [r, c - 1, !cell.left],
    ]
    for (const [nr, nc, open] of moves) {
      if (!open || nr < 0 || nr >= size || nc < 0 || nc >= size) continue
      const key = `${nr},${nc}`
      if (!parent.has(key)) {
        parent.set(key, `${r},${c}`)
        queue.push([nr, nc])
      }
    }
  }

  const solution: Array<[number, number]> = []
  let curr: string | null | undefined = `${size - 1},${size - 1}`
  while (curr) {
    const [r, c] = curr.split(',').map(Number)
    solution.push([r, c])
    curr = parent.get(curr)
  }
  solution.reverse()

  return { kind: 'maze', size, cells, solution }
}

export function generateMaze(settings: MazeSettings, seed: number) {
  const { size, count } = settings
  const random = seededRandom(seed)
  const questions: MazeQuestion[] = Array.from({ length: count }, () => buildMaze(size, random))
  return { questions, error: '' }
}
