import { seededRandom } from '../../core/random'

export type MeasurementMode = 'ruler' | 'area-perimeter'
export type MeasurementLang = 'en' | 'zh'

export interface MeasurementSettings {
  lang: MeasurementLang
  mode: MeasurementMode
  nonZeroStart: boolean
  halfCm: boolean
  count: number
}

export interface MeasurementQuestion {
  kind: 'measurement'
  lang: MeasurementLang
  mode: MeasurementMode
  // ruler
  startCm?: number
  endCm?: number
  lengthCm?: number
  objectLabel?: string
  // area-perimeter (grid of 6x6 cells)
  gridW?: number
  gridH?: number
  cells?: Array<[number, number]>
  area?: number
  perimeter?: number
}

export const defaultMeasurement: MeasurementSettings = {
  lang: 'en',
  mode: 'ruler',
  nonZeroStart: true,
  halfCm: false,
  count: 5,
}

const OBJECTS_EN = ['Pencil', 'Crayon', 'Ribbon', 'Stick', 'Bookmark', 'Key', 'Eraser']
const OBJECTS_ZH = ['铅笔', '蜡笔', '丝带', '木棒', '书签', '钥匙', '橡皮']

function computePerimeter(cells: Array<[number, number]>): number {
  const set = new Set(cells.map(([r, c]) => `${r},${c}`))
  let perim = 0
  for (const [r, c] of cells) {
    if (!set.has(`${r - 1},${c}`)) perim++
    if (!set.has(`${r + 1},${c}`)) perim++
    if (!set.has(`${r},${c - 1}`)) perim++
    if (!set.has(`${r},${c + 1}`)) perim++
  }
  return perim
}

export function generateMeasurement(settings: MeasurementSettings, seed: number) {
  const { lang, mode, nonZeroStart, halfCm, count } = settings
  const error = (message: string) => ({ questions: [] as MeasurementQuestion[], error: message })

  const maxCount = mode === 'ruler' ? 10 : 12
  if (!Number.isInteger(count) || count < 1 || count > maxCount) {
    return error(`Choose between 1 and ${maxCount} questions.`)
  }

  const random = seededRandom(seed)
  const questions: MeasurementQuestion[] = []
  const seen = new Set<string>()

  if (mode === 'ruler') {
    const names = lang === 'zh' ? OBJECTS_ZH : OBJECTS_EN
    for (let attempt = 0; attempt < count * 30 && questions.length < count; attempt++) {
      const startCm = nonZeroStart ? (1 + Math.floor(random() * 4)) : 0 // 1..4 cm or 0
      const stepUnits = halfCm ? (4 + Math.floor(random() * 11)) : (2 + Math.floor(random() * 7)) * 2 // in 0.5cm units
      const lengthCm = stepUnits / 2
      const endCm = startCm + lengthCm
      if (endCm > 12) continue
      const key = `${startCm}-${endCm}`
      if (seen.has(key)) continue
      seen.add(key)
      questions.push({
        kind: 'measurement',
        lang,
        mode,
        startCm,
        endCm,
        lengthCm,
        objectLabel: names[questions.length % names.length],
      })
    }
  } else {
    const gridW = 6
    const gridH = 5
    for (let attempt = 0; attempt < count * 30 && questions.length < count; attempt++) {
      const w = 2 + Math.floor(random() * 4) // 2..5
      const h = 2 + Math.floor(random() * 3) // 2..4
      const cutCorner = random() < 0.45 && w >= 3 && h >= 3
      const cutW = cutCorner ? 1 + Math.floor(random() * (w - 1)) : 0
      const cutH = cutCorner ? 1 + Math.floor(random() * (h - 1)) : 0
      const cells: Array<[number, number]> = []
      const offR = Math.floor((gridH - h) / 2)
      const offC = Math.floor((gridW - w) / 2)
      for (let r = 0; r < h; r++) {
        for (let c = 0; c < w; c++) {
          if (cutCorner && r < cutH && c >= w - cutW) continue
          cells.push([offR + r, offC + c])
        }
      }
      const key = cells.map(([r, c]) => `${r}:${c}`).join('|')
      if (seen.has(key)) continue
      seen.add(key)
      questions.push({
        kind: 'measurement',
        lang,
        mode,
        gridW,
        gridH,
        cells,
        area: cells.length,
        perimeter: computePerimeter(cells),
      })
    }
  }

  return { questions, error: '' }
}
