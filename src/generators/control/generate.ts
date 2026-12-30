import type { SudokuIcon } from '../sudoku/generate'

export type ControlMode = 'pen-trace' | 'scissor-cut'
export type ControlPattern = 'mixed' | 'straight' | 'wave' | 'zigzag' | 'bumps' | 'castle'
export type ControlStrokeStyle = 'dashed' | 'dotted' | 'gray'

export interface ControlSettings {
  mode: ControlMode
  pattern: ControlPattern
  rows: number
  strokeStyle: ControlStrokeStyle
}

export interface ControlRowQuestion {
  kind: 'control'
  mode: ControlMode
  pattern: Exclude<ControlPattern, 'mixed'>
  pathD: string
  strokeStyle: ControlStrokeStyle
  endIcon: SudokuIcon
}

export const defaultControl: ControlSettings = {
  mode: 'pen-trace',
  pattern: 'mixed',
  rows: 6,
  strokeStyle: 'dashed',
}

const ALL_PATTERNS: Array<Exclude<ControlPattern, 'mixed'>> = ['straight', 'wave', 'zigzag', 'bumps', 'castle']
const END_ICONS: SudokuIcon[] = ['star', 'apple', 'heart', 'fish', 'flower', 'car', 'sun', 'moon', 'cloud', 'leaf']

function buildPath(pattern: Exclude<ControlPattern, 'mixed'>): string {
  const startX = 68
  const endX = 918
  const midY = 50
  const span = endX - startX

  if (pattern === 'straight') {
    return `M ${startX} ${midY} L ${endX} ${midY}`
  }
  if (pattern === 'wave') {
    const cycles = 5
    const step = span / cycles
    let d = `M ${startX} ${midY}`
    for (let i = 0; i < cycles; i++) {
      const x0 = startX + i * step
      const xMid = x0 + step / 2
      const x1 = x0 + step
      d += ` Q ${x0 + step * 0.25} ${midY - 34} ${xMid} ${midY} Q ${x0 + step * 0.75} ${midY + 34} ${x1} ${midY}`
    }
    return d
  }
  if (pattern === 'zigzag') {
    const peaks = 10
    const step = span / peaks
    let d = `M ${startX} ${midY}`
    for (let i = 0; i < peaks; i++) {
      const xMid = startX + (i + 0.5) * step
      const x1 = startX + (i + 1) * step
      const yPeak = i % 2 === 0 ? midY - 30 : midY + 30
      d += ` L ${xMid.toFixed(1)} ${yPeak} L ${x1.toFixed(1)} ${midY}`
    }
    return d
  }
  if (pattern === 'bumps') {
    const arches = 8
    const step = span / arches
    let d = `M ${startX} ${midY + 20}`
    for (let i = 0; i < arches; i++) {
      const x0 = startX + i * step
      const x1 = x0 + step
      d += ` Q ${(x0 + x1) / 2} ${midY - 38} ${x1} ${midY + 20}`
    }
    return d
  }
  // castle (square-wave steps)
  const blocks = 6
  const step = span / blocks
  let d = `M ${startX} ${midY + 22}`
  for (let i = 0; i < blocks; i++) {
    const x0 = startX + i * step
    const xA = x0 + step * 0.25
    const xB = x0 + step * 0.75
    const x1 = x0 + step
    d += ` L ${xA.toFixed(1)} ${midY + 22} L ${xA.toFixed(1)} ${midY - 22} L ${xB.toFixed(1)} ${midY - 22} L ${xB.toFixed(1)} ${midY + 22} L ${x1.toFixed(1)} ${midY + 22}`
  }
  return d
}

export function generateControl(settings: ControlSettings) {
  const { mode, pattern, rows, strokeStyle } = settings
  const error = (message: string) => ({ questions: [] as ControlRowQuestion[], error: message })

  if (!Number.isInteger(rows) || rows < 3 || rows > 10) {
    return error('Choose between 3 and 10 practice lines.')
  }

  const questions: ControlRowQuestion[] = Array.from({ length: rows }, (_, index) => {
    const chosen = pattern === 'mixed' ? ALL_PATTERNS[index % ALL_PATTERNS.length] : pattern
    return {
      kind: 'control' as const,
      mode,
      pattern: chosen,
      pathD: buildPath(chosen),
      strokeStyle,
      endIcon: END_ICONS[index % END_ICONS.length],
    }
  })

  return { questions, error: '' }
}
