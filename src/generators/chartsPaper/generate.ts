export type ChartType = 'hundred-chart' | 'multiplication' | 'alphabet'
export type PaperType = 'tianzige' | 'mizige' | 'four-line' | 'graph'

export interface ChartsSettings {
  chartType: ChartType
  maxNumber: 50 | 100 | 120
  multMax: 10 | 12
  alphabetCase: 'both' | 'upper' | 'lower'
}

export interface PaperSettings {
  paperType: PaperType
  cellMm: number
}

export interface ChartQuestion {
  kind: 'chart'
  chartType: ChartType
  columns: number
  cells: Array<{ text: string; isHeader?: boolean }>
}

export interface PaperQuestion {
  kind: 'paper'
  paperType: PaperType
  cellMm: number
  cols: number
  rows: number
}

export const defaultCharts: ChartsSettings = {
  chartType: 'hundred-chart',
  maxNumber: 100,
  multMax: 10,
  alphabetCase: 'both',
}

export const defaultPaper: PaperSettings = {
  paperType: 'tianzige',
  cellMm: 16,
}

export function generateChart(settings: ChartsSettings): { questions: ChartQuestion[]; error: string } {
  const { chartType, maxNumber, multMax, alphabetCase } = settings

  if (chartType === 'hundred-chart') {
    const cells = Array.from({ length: maxNumber }, (_, i) => ({ text: String(i + 1) }))
    return {
      questions: [{ kind: 'chart' as const, chartType, columns: 10, cells }],
      error: '',
    }
  }

  if (chartType === 'multiplication') {
    const columns = multMax + 1
    const cells: Array<{ text: string; isHeader?: boolean }> = []
    for (let r = 0; r <= multMax; r++) {
      for (let c = 0; c <= multMax; c++) {
        if (r === 0 && c === 0) cells.push({ text: '×', isHeader: true })
        else if (r === 0) cells.push({ text: String(c), isHeader: true })
        else if (c === 0) cells.push({ text: String(r), isHeader: true })
        else cells.push({ text: String(r * c) })
      }
    }
    return {
      questions: [{ kind: 'chart' as const, chartType, columns, cells }],
      error: '',
    }
  }

  // alphabet chart
  const cells = Array.from({ length: 26 }, (_, i) => {
    const upper = String.fromCharCode(65 + i)
    const lower = upper.toLowerCase()
    const text = alphabetCase === 'both' ? `${upper}${lower}` : alphabetCase === 'upper' ? upper : lower
    return { text }
  })
  return {
    questions: [{ kind: 'chart' as const, chartType, columns: 5, cells }],
    error: '',
  }
}

export function generatePaper(settings: PaperSettings, margin: number, hasHeader: boolean) {
  const { paperType, cellMm } = settings
  const error = (message: string) => ({ questions: [] as PaperQuestion[], error: message })

  const minMm = paperType === 'graph' ? 5 : paperType === 'four-line' ? 12 : 10
  const maxMm = paperType === 'graph' ? 20 : 25
  if (!Number.isInteger(cellMm) || cellMm < minMm || cellMm > maxMm) {
    return error(`Choose a size from ${minMm} to ${maxMm} mm.`)
  }

  const availW = 210 - margin * 2
  const availH = 297 - margin * 2 - (hasHeader ? 38 : 0)

  if (paperType === 'four-line') {
    const rowStep = cellMm + 5
    const rows = Math.max(1, Math.floor(availH / rowStep))
    return {
      questions: [{ kind: 'paper' as const, paperType, cellMm, cols: 1, rows }],
      error: '',
    }
  }

  const gap = paperType === 'graph' ? 0 : 1.5
  const cols = Math.max(1, Math.floor((availW + gap) / (cellMm + gap)))
  const rows = Math.max(1, Math.floor((availH + gap) / (cellMm + gap)))

  return {
    questions: [{ kind: 'paper' as const, paperType, cellMm, cols, rows }],
    error: '',
  }
}
