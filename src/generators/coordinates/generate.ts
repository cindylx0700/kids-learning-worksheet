import { seededRandom } from '../../core/random'
import type { SudokuIcon } from '../sudoku/generate'

export type CoordLang = 'en' | 'zh'
export type CoordGridSize = 5 | 6

export interface CoordinatesSettings {
  lang: CoordLang
  gridSize: CoordGridSize
}

export interface CoordItem {
  icon: SudokuIcon
  labelEn: string
  labelZh: string
  row: number // 0 = bottom (row 1), gridSize-1 = top (row gridSize)
  col: number // 0 = 'A'
}

export interface CoordSubQuestion {
  prompt: string
  answer: string
}

export interface CoordinatesQuestion {
  kind: 'coordinates'
  lang: CoordLang
  gridSize: CoordGridSize
  items: CoordItem[]
  subQuestions: CoordSubQuestion[]
}

export const defaultCoordinates: CoordinatesSettings = {
  lang: 'en',
  gridSize: 5,
}

const LANDMARKS: Array<{ icon: SudokuIcon; labelEn: string; labelZh: string }> = [
  { icon: 'apple', labelEn: 'Apple', labelZh: '苹果' },
  { icon: 'star', labelEn: 'Star', labelZh: '星星' },
  { icon: 'fish', labelEn: 'Fish', labelZh: '小鱼' },
  { icon: 'flower', labelEn: 'Flower', labelZh: '花朵' },
  { icon: 'car', labelEn: 'Car', labelZh: '汽车' },
  { icon: 'sun', labelEn: 'Sun', labelZh: '太阳' },
  { icon: 'moon', labelEn: 'Moon', labelZh: '月亮' },
  { icon: 'leaf', labelEn: 'Leaf', labelZh: '树叶' },
]

function coordStr(col: number, row: number): string {
  return `${String.fromCharCode(65 + col)}${row + 1}`
}

export function generateCoordinates(settings: CoordinatesSettings, seed: number) {
  const { lang, gridSize } = settings
  const random = seededRandom(seed)

  // Pick 6 distinct cells on the grid
  const allCells: Array<[number, number]> = []
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      allCells.push([r, c])
    }
  }
  for (let i = allCells.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[allCells[i], allCells[j]] = [allCells[j], allCells[i]]
  }
  const landmarks = [...LANDMARKS]
  for (let i = landmarks.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[landmarks[i], landmarks[j]] = [landmarks[j], landmarks[i]]
  }

  const items: CoordItem[] = landmarks.slice(0, 6).map((lm, i) => ({
    ...lm,
    row: allCells[i][0],
    col: allCells[i][1],
  }))

  const nameOf = (it: CoordItem) => (lang === 'zh' ? it.labelZh : it.labelEn)

  // Helper to generate a valid 2-step compass move from a starting cell
  const makeMove = (startRow: number, startCol: number) => {
    const drOptions = [-2, -1, 1, 2].filter(d => startRow + d >= 0 && startRow + d < gridSize)
    const dcOptions = [-2, -1, 1, 2].filter(d => startCol + d >= 0 && startCol + d < gridSize)
    const dr = drOptions[Math.floor(random() * drOptions.length)]
    const dc = dcOptions[Math.floor(random() * dcOptions.length)]
    const endRow = startRow + dr
    const endCol = startCol + dc
    const vDirEn = dr > 0 ? 'North' : 'South'
    const hDirEn = dc > 0 ? 'East' : 'West'
    const vDirZh = dr > 0 ? '北' : '南'
    const hDirZh = dc > 0 ? '东' : '西'
    return {
      endCoord: coordStr(endCol, endRow),
      vSteps: Math.abs(dr),
      hSteps: Math.abs(dc),
      vDirEn,
      hDirEn,
      vDirZh,
      hDirZh,
    }
  }

  const m1 = makeMove(items[2].row, items[2].col)
  const m2 = makeMove(items[3].row, items[3].col)

  // Q5: direction from items[4] to items[5]
  const dr5 = items[5].row - items[4].row
  const dc5 = items[5].col - items[4].col
  const dirPartsEn: string[] = []
  const dirPartsZh: string[] = []
  if (dr5 !== 0) {
    dirPartsEn.push(`${Math.abs(dr5)}${dr5 > 0 ? 'N' : 'S'}`)
    dirPartsZh.push(`向${dr5 > 0 ? '北' : '南'}${Math.abs(dr5)}格`)
  }
  if (dc5 !== 0) {
    dirPartsEn.push(`${Math.abs(dc5)}${dc5 > 0 ? 'E' : 'W'}`)
    dirPartsZh.push(`向${dc5 > 0 ? '东' : '西'}${Math.abs(dc5)}格`)
  }

  const subQuestions: CoordSubQuestion[] = lang === 'zh' ? [
    {
      prompt: `写出“${nameOf(items[0])}”所在的网格坐标（如 B3）：`,
      answer: coordStr(items[0].col, items[0].row),
    },
    {
      prompt: `坐标 ${coordStr(items[1].col, items[1].row)} 处是什么图案？`,
      answer: nameOf(items[1]),
    },
    {
      prompt: `从 ${coordStr(items[2].col, items[2].row)} 出发，向${m1.vDirZh}走 ${m1.vSteps} 格，再向${m1.hDirZh}走 ${m1.hSteps} 格，会到达哪个坐标？`,
      answer: m1.endCoord,
    },
    {
      prompt: `从“${nameOf(items[3])}”出发，向${m2.vDirZh}走 ${m2.vSteps} 格，再向${m2.hDirZh}走 ${m2.hSteps} 格，会到达哪个坐标？`,
      answer: m2.endCoord,
    },
    {
      prompt: `从“${nameOf(items[4])}”走到“${nameOf(items[5])}”，需要怎样移动？`,
      answer: dirPartsZh.join('，'),
    },
  ] : [
    {
      prompt: `Write the grid coordinate of the ${nameOf(items[0])} (e.g. B3):`,
      answer: coordStr(items[0].col, items[0].row),
    },
    {
      prompt: `Which picture is located at ${coordStr(items[1].col, items[1].row)}?`,
      answer: nameOf(items[1]),
    },
    {
      prompt: `Start at ${coordStr(items[2].col, items[2].row)}. Move ${m1.vSteps} ${m1.vSteps === 1 ? 'square' : 'squares'} ${m1.vDirEn} and ${m1.hSteps} ${m1.hSteps === 1 ? 'square' : 'squares'} ${m1.hDirEn}. Where do you land?`,
      answer: m1.endCoord,
    },
    {
      prompt: `Start at the ${nameOf(items[3])}. Move ${m2.vSteps} ${m2.vSteps === 1 ? 'square' : 'squares'} ${m2.vDirEn} and ${m2.hSteps} ${m2.hSteps === 1 ? 'square' : 'squares'} ${m2.hDirEn}. Where do you land?`,
      answer: m2.endCoord,
    },
    {
      prompt: `How do you move from the ${nameOf(items[4])} to the ${nameOf(items[5])}?`,
      answer: dirPartsEn.join(', '),
    },
  ]

  return {
    questions: [{ kind: 'coordinates' as const, lang, gridSize, items, subQuestions }],
    error: '',
  }
}
