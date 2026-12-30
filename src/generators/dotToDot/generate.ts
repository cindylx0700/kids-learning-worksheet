import { seededRandom } from '../../core/random'
import { dotShapes } from './shapes'
import type { DotShapeDetail, DotShapeId } from './shapes'

export type DotShapeChoice = DotShapeId | 'random'
export type LetterCase = 'upper' | 'lower'

export interface DotNumberSettings {
  start: number
  end: number
  step: number
  shape: DotShapeChoice
  closed: boolean
  showGuide: boolean
  showDetails: boolean
  labelSize: number
}

export interface DotLetterSettings {
  startLetter: string
  endLetter: string
  letterCase: LetterCase
  shape: DotShapeChoice
  closed: boolean
  showGuide: boolean
  showDetails: boolean
  labelSize: number
}

export interface DotPoint {
  x: number
  y: number
  labelX: number
  labelY: number
  label: string
}

export interface DotToDotQuestion {
  kind: 'dot-to-dot'
  points: DotPoint[]
  closed: boolean
  showGuide: boolean
  showDetails: boolean
  labelSize: number
  details: DotShapeDetail[]
  shapeLabel: string
}

export const defaultDotNumber: DotNumberSettings = {
  start: 1,
  end: 45,
  step: 1,
  shape: 'random',
  closed: true,
  showGuide: false,
  showDetails: true,
  labelSize: 12,
}

export const defaultDotLetter: DotLetterSettings = {
  startLetter: 'A',
  endLetter: 'Z',
  letterCase: 'upper',
  shape: 'random',
  closed: true,
  showGuide: false,
  showDetails: true,
  labelSize: 14,
}

const allShapeIds = Object.keys(dotShapes) as DotShapeId[]

function smoothContour(points: Array<[number, number]>, closed: boolean, subdivisions = 5): Array<[number, number]> {
  const n = points.length
  if (n < 3) return points
  const result: Array<[number, number]> = []
  const get = (i: number) => points[(i + n) % n]
  const limit = closed ? n : n - 1

  for (let i = 0; i < limit; i++) {
    const p0 = closed ? get(i - 1) : points[Math.max(0, i - 1)]
    const p1 = get(i)
    const p2 = get(i + 1)
    const p3 = closed ? get(i + 2) : points[Math.min(n - 1, i + 2)]
    for (let s = 0; s < subdivisions; s++) {
      const t = s / subdivisions
      const t2 = t * t
      const t3 = t2 * t
      const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3)
      const y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
      result.push([x, y])
    }
  }
  if (!closed) result.push(points[n - 1])
  return result
}

/**
 * Curvature-weighted sampling: sharp corners, spikes, tentacles, and wing scallops
 * attract more dots while long flat stretches get fewer redundant dots.
 */
function sampleCurvatureWeighted(contour: Array<[number, number]>, count: number, closed: boolean, startFraction: number): Array<[number, number]> {
  const n = contour.length
  const vertices = closed ? [...contour, contour[0]] : contour
  const segCount = vertices.length - 1

  const turnAngle = (idx: number) => {
    const prev = contour[(idx - 1 + n) % n]
    const curr = contour[idx % n]
    const next = contour[(idx + 1) % n]
    const v1x = curr[0] - prev[0]
    const v1y = curr[1] - prev[1]
    const v2x = next[0] - curr[0]
    const v2y = next[1] - curr[1]
    const l1 = Math.hypot(v1x, v1y) || 1
    const l2 = Math.hypot(v2x, v2y) || 1
    const dot = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (l1 * l2)))
    return Math.acos(dot) // 0 for straight, PI for U-turn
  }

  const segments: Array<{ x1: number; y1: number; x2: number; y2: number; weight: number; startW: number }> = []
  let totalWeight = 0
  for (let i = 0; i < segCount; i++) {
    const [x1, y1] = vertices[i]
    const [x2, y2] = vertices[i + 1]
    const len = Math.hypot(x2 - x1, y2 - y1)
    const bend = (turnAngle(i) + turnAngle(i + 1)) * 0.5
    const weight = len + bend * 28
    segments.push({ x1, y1, x2, y2, weight, startW: totalWeight })
    totalWeight += weight
  }

  const divisor = closed ? count : Math.max(1, count - 1)
  const startOffset = closed ? startFraction * totalWeight : 0
  const sampled: Array<[number, number]> = []
  for (let i = 0; i < count; i++) {
    const target = ((i / divisor) * totalWeight + startOffset) % totalWeight
    let seg = segments[segments.length - 1]
    for (const candidate of segments) {
      if (target <= candidate.startW + candidate.weight) {
        seg = candidate
        break
      }
    }
    const t = seg.weight > 0 ? Math.min(1, Math.max(0, (target - seg.startW) / seg.weight)) : 0
    sampled.push([seg.x1 + (seg.x2 - seg.x1) * t, seg.y1 + (seg.y2 - seg.y1) * t])
  }
  return sampled
}

function buildDotQuestion(
  labels: string[],
  shapeChoice: DotShapeChoice,
  closed: boolean,
  showGuide: boolean,
  showDetails: boolean,
  labelSize: number,
  seed: number,
): DotToDotQuestion {
  const random = seededRandom(seed)
  const resolvedShapeId: DotShapeId = shapeChoice === 'random'
    ? allShapeIds[Math.floor(random() * allShapeIds.length)]
    : shapeChoice
  const shape = dotShapes[resolvedShapeId]
  const denseContour = shape.smooth ? smoothContour(shape.contour, shape.closed, 5) : shape.contour
  const startFraction = shape.closed ? random() : 0
  const rawPoints = sampleCurvatureWeighted(denseContour, labels.length, shape.closed, startFraction)

  const cx = rawPoints.reduce((sum, [x]) => sum + x, 0) / rawPoints.length
  const cy = rawPoints.reduce((sum, [, y]) => sum + y, 0) / rawPoints.length
  const offsetDist = Math.max(16, 13 + labelSize * 0.65)

  const points: DotPoint[] = rawPoints.map(([x, y], index) => {
    const prev = rawPoints[(index - 1 + rawPoints.length) % rawPoints.length]
    const next = rawPoints[(index + 1) % rawPoints.length]
    const tx = next[0] - prev[0]
    const ty = next[1] - prev[1]
    let nx = -ty
    let ny = tx
    const nLen = Math.hypot(nx, ny)
    if (nLen > 0.001) {
      nx /= nLen
      ny /= nLen
    } else {
      nx = x - cx
      ny = y - cy
      const cLen = Math.hypot(nx, ny) || 1
      nx /= cLen
      ny /= cLen
    }
    if (nx * (x - cx) + ny * (y - cy) < 0) {
      nx = -nx
      ny = -ny
    }
    return {
      x,
      y,
      labelX: Math.min(965, Math.max(35, x + nx * offsetDist)),
      labelY: Math.min(965, Math.max(35, y + ny * offsetDist)),
      label: labels[index],
    }
  })

  // Iterative label de-collision pass so dense puzzles (50-150 dots) remain legible
  const minLabelDist = labelSize * 1.9
  for (let iter = 0; iter < 10; iter++) {
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[j].labelX - points[i].labelX
        const dy = points[j].labelY - points[i].labelY
        const dist = Math.hypot(dx, dy)
        if (dist > 0.01 && dist < minLabelDist) {
          const push = (minLabelDist - dist) * 0.35
          const ux = dx / dist
          const uy = dy / dist
          points[i].labelX = Math.min(968, Math.max(32, points[i].labelX - ux * push))
          points[i].labelY = Math.min(968, Math.max(32, points[i].labelY - uy * push))
          points[j].labelX = Math.min(968, Math.max(32, points[j].labelX + ux * push))
          points[j].labelY = Math.min(968, Math.max(32, points[j].labelY + uy * push))
        }
      }
    }
  }

  return {
    kind: 'dot-to-dot',
    points,
    closed: closed && shape.closed,
    showGuide,
    showDetails,
    labelSize,
    details: shape.details,
    shapeLabel: shape.label,
  }
}

export function generateDotNumber(settings: DotNumberSettings, seed: number) {
  const { start, end, step, shape, closed, showGuide, showDetails, labelSize } = settings
  const error = (message: string) => ({ questions: [] as DotToDotQuestion[], pointCount: 0, shapeLabel: '', error: message })

  if (![start, end].every(value => Number.isInteger(value) && value >= 0 && value <= 500)) {
    return error('Enter whole-number endpoints from 0 to 500.')
  }
  if (!Number.isInteger(step) || step < 1 || step > 20) {
    return error('Enter a positive whole-number step from 1 to 20.')
  }
  if (end <= start || (end - start) % step !== 0) {
    return error('Choose an end greater than start that aligns with the step.')
  }
  if (!Number.isInteger(labelSize) || labelSize < 8 || labelSize > 24) {
    return error('Choose a label size from 8 to 24 pt.')
  }

  const pointCount = (end - start) / step + 1
  if (pointCount < 5 || pointCount > 150) {
    return error('Dot-to-dot supports between 5 and 150 dots. Adjust the range or step.')
  }

  const labels = Array.from({ length: pointCount }, (_, index) => String(start + index * step))
  const question = buildDotQuestion(labels, shape, closed, showGuide, showDetails, labelSize, seed)
  return { questions: [question], pointCount, shapeLabel: question.shapeLabel, error: '' }
}

export function generateDotLetter(settings: DotLetterSettings, seed: number) {
  const { startLetter, endLetter, letterCase, shape, closed, showGuide, showDetails, labelSize } = settings
  const error = (message: string) => ({ questions: [] as DotToDotQuestion[], pointCount: 0, shapeLabel: '', error: message })

  const startCode = startLetter.toUpperCase().charCodeAt(0)
  const endCode = endLetter.toUpperCase().charCodeAt(0)
  if (startLetter.length !== 1 || endLetter.length !== 1 || startCode < 65 || startCode > 90 || endCode < 65 || endCode > 90) {
    return error('Choose start and end letters from A to Z.')
  }
  if (endCode < startCode + 4) {
    return error('Choose a range of at least 5 consecutive letters.')
  }
  if (!Number.isInteger(labelSize) || labelSize < 8 || labelSize > 24) {
    return error('Choose a label size from 8 to 24 pt.')
  }

  const pointCount = endCode - startCode + 1
  const labels = Array.from({ length: pointCount }, (_, index) => {
    const ch = String.fromCharCode(startCode + index)
    return letterCase === 'lower' ? ch.toLowerCase() : ch
  })
  const question = buildDotQuestion(labels, shape, closed, showGuide, showDetails, labelSize, seed)
  return { questions: [question], pointCount, shapeLabel: question.shapeLabel, error: '' }
}
