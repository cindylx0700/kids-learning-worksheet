import { formatEquation } from '../generators/arithmetic/generate'
import type { ArithmeticQuestion } from '../generators/arithmetic/generate'
import type { MissingNumberCell } from '../generators/missing/generate'
import type { NumberLineQuestion } from '../generators/numberLine/generate'
import type { LineArithmeticQuestion } from '../generators/lineArithmetic/generate'
import type { DotToDotQuestion } from '../generators/dotToDot/generate'
import type { TraceGroupQuestion } from '../generators/tracing/generate'
import type { HanziQuestion } from '../generators/hanzi/generate'
import type { CountingQuestion } from '../generators/counting/generate'
import type { CompareQuestion } from '../generators/compare/generate'
import type { BondsQuestion } from '../generators/bonds/generate'
import type { WordSearchQuestion } from '../generators/wordSearch/generate'
import type { SudokuQuestion } from '../generators/sudoku/generate'
import type { PatternQuestion } from '../generators/patterns/generate'
import type { MazeQuestion } from '../generators/maze/generate'
import type { ControlRowQuestion } from '../generators/control/generate'
import type { ChartQuestion, PaperQuestion } from '../generators/chartsPaper/generate'
import type { CalcudokuQuestion } from '../generators/calcudoku/generate'
import type { CrossSumQuestion } from '../generators/crossSum/generate'
import type { MatchingQuestion } from '../generators/matching/generate'
import type { RecognitionQuestion } from '../generators/recognition/generate'
import type { FractionQuestion } from '../generators/fractions/generate'
import type { TimeQuestion } from '../generators/time/generate'
import type { PlaceValueQuestion } from '../generators/placeValue/generate'
import type { MoneyQuestion } from '../generators/money/generate'
import type { SymmetryQuestion } from '../generators/symmetry/generate'
import type { PirateAddQuestion } from '../generators/pirateAdd/generate'
import type { WordProblemQuestion } from '../generators/wordProblems/generate'
import type { GraphQuestion } from '../generators/graphs/generate'
import type { MeasurementQuestion } from '../generators/measurement/generate'
import type { CoordinatesQuestion } from '../generators/coordinates/generate'

export interface PageSettings {
  fontSize: number
  columns: number
  margin: number
  answerWidth: number
  showTitle: boolean
  showName: boolean
  showDate: boolean
  showNumbers: boolean
  answerStyle: 'line' | 'box' | 'blank'
}

export const defaultPage: PageSettings = {
  fontSize: 28, columns: 2, margin: 15, answerWidth: 30,
  showTitle: true, showName: true, showDate: true, showNumbers: false, answerStyle: 'line',
}

export function layoutQuestions(questions: ArithmeticQuestion[], settings: PageSettings) {
  const { fontSize, columns, margin, answerWidth, showTitle, showName, showDate, showNumbers } = settings
  const values = [fontSize, columns, margin, answerWidth]
  const minimumRowHeight = Math.max(30, fontSize * 25.4 / 72 * 2.4)
  const hasStudentFields = showName || showDate
  const worksheetHeaderHeight = (showTitle ? 32 : 0) + (hasStudentFields ? 13 : 0)
  // Keep worksheet and answer-key question groups identical, allowing room for the key's heading.
  const headerHeight = Math.max(worksheetHeaderHeight, 16)
  const cellWidth = (210 - margin * 2 - (columns - 1) * 8) / columns
  const equationWidth = Math.max(0, ...questions.map(question => {
    const text = formatEquation(question)
    // Conservative Arial width in em: digits and operators, spaces and parentheses.
    const em = [...text].reduce((width, character) => width + (character === ' ' ? 0.29 : character === '(' || character === ')' ? 0.36 : 0.59), 0)
    return em * fontSize * 25.4 / 72
  })) + answerWidth + 2 + (showNumbers ? 10 : 0)
  const answerTextWidth = Math.max(0, ...questions.map(question => String(question.answer).length * 0.59 * fontSize * 25.4 / 72))
  const rows = Math.floor((297 - margin * 2 - headerHeight) / minimumRowHeight)
  const capacity = rows * columns
  const invalid = values.some(value => !Number.isFinite(value)) || fontSize < 16 || fontSize > 40 || !Number.isInteger(columns) || columns < 1 || columns > 3 || margin < 10 || margin > 25 || answerWidth < 20 || answerWidth > 45
  if (invalid || capacity < 1 || cellWidth < equationWidth || answerWidth < answerTextWidth) {
    return { pages: [], capacity: 0, error: 'The selected layout cannot fit the equations. Reduce columns, font size or answer width, or choose smaller margins.' }
  }
  const pages: ArithmeticQuestion[][] = []
  for (let index = 0; index < questions.length; index += capacity) pages.push(questions.slice(index, index + capacity))
  return { pages, capacity, error: '' }
}

export const defaultMissingPage: PageSettings = { ...defaultPage, fontSize: 24, columns: 5 }

export function layoutMissingNumbers(cells: MissingNumberCell[], settings: PageSettings, cellsPerPage: number) {
  const { margin, fontSize, columns } = settings
  const availableWidth = 210 - margin * 2
  const digits = Math.max(1, ...cells.map(cell => String(cell.value).length))
  if (!Number.isInteger(cellsPerPage) || cellsPerPage < 0 || cellsPerPage > 200) {
    return { pages: [] as MissingNumberCell[][], capacity: 0, columns, fontSize, error: 'Enter a page limit from 1 to 200, or 0 for automatic.' }
  }
  const invalid = !Number.isFinite(margin) || margin < 10 || margin > 25 || !Number.isInteger(columns) || columns < 1 || columns > 10 || !Number.isFinite(fontSize) || fontSize < 16 || fontSize > 40
  if (invalid) {
    return { pages: [] as MissingNumberCell[][], capacity: 0, columns, fontSize, error: 'Choose a font from 16 to 40 pt, 1 to 10 columns, and margins from 10 to 25 mm.' }
  }
  // Treat the chosen columns and font as upper bounds. Reduce them as needed so
  // every number fits, instead of rejecting the entire worksheet.
  const fitted = Array.from({ length: columns }, (_, index) => columns - index).map(candidateColumns => {
    const width = (availableWidth - (candidateColumns - 1) * 3) / candidateColumns
    const maxFont = (width - 6) * 72 / 25.4 / (digits * 0.59)
    return { columns: candidateColumns, fontSize: Math.min(fontSize, maxFont) }
  }).find(candidate => candidate.fontSize >= 16)
  if (!fitted) return { pages: [], capacity: 0, columns, fontSize, error: 'The numbers are too wide to fit at 16 pt. Choose fewer digits or smaller margins.' }
  const actualColumns = fitted.columns
  const actualFontSize = fitted.fontSize
  const requestedCapacity = cellsPerPage === 0 ? Math.min(100, cells.length) : Math.min(cellsPerPage, cells.length)
  const rows = Math.ceil(requestedCapacity / actualColumns)
  // In automatic mode, fill complete rows so the last cell does not spill onto a mostly empty page.
  const capacity = cellsPerPage === 0 ? Math.min(cells.length, rows * actualColumns) : Math.min(requestedCapacity, rows * actualColumns)
  const pages: MissingNumberCell[][] = []
  for (let index = 0; index < cells.length; index += capacity) pages.push(cells.slice(index, index + capacity))
  return { pages, capacity, columns: actualColumns, fontSize: actualFontSize, error: '' }
}

export const defaultNumberLinePage: PageSettings = { ...defaultPage, fontSize: 16, columns: 1 }

export function layoutNumberLines(questions: NumberLineQuestion[], settings: PageSettings) {
  const { fontSize, margin, showTitle, showName, showDate, showNumbers } = settings
  const invalid = !Number.isFinite(fontSize) || fontSize < 12 || fontSize > 24 || !Number.isFinite(margin) || margin < 10 || margin > 25
  if (invalid) {
    return { pages: [] as NumberLineQuestion[][], capacity: 0, error: 'Choose a font from 12 to 24 pt and margins from 10 to 25 mm.' }
  }
  const hasStudentFields = showName || showDate
  const worksheetHeaderHeight = (showTitle ? 32 : 0) + (hasStudentFields ? 13 : 0)
  const headerHeight = Math.max(worksheetHeaderHeight, 16)
  const availableHeight = 297 - margin * 2 - headerHeight
  const minimumRowHeight = Math.max(34, fontSize * 25.4 / 72 * 5.2)
  const capacity = Math.floor(availableHeight / minimumRowHeight)

  const tickCount = questions[0]?.ticks.length ?? 0
  const maxDigits = Math.max(1, ...questions.flatMap(question => question.ticks.map(tick => String(tick.value).length)))
  const availableWidth = 210 - margin * 2 - (showNumbers ? 10 : 0)
  const linePadding = 16
  const usableLineWidth = availableWidth - linePadding
  const minTickSpacing = Math.max(7, maxDigits * 0.62 * fontSize * 25.4 / 72 + 2.5)

  if (capacity < 1 || (tickCount > 1 && usableLineWidth / (tickCount - 1) < minTickSpacing)) {
    return {
      pages: [] as NumberLineQuestion[][],
      capacity: 0,
      error: 'The number line ticks are too crowded for this font size and margin. Reduce font size, shorten the range, increase the step, or choose smaller margins.',
    }
  }

  const pages: NumberLineQuestion[][] = []
  for (let index = 0; index < questions.length; index += capacity) pages.push(questions.slice(index, index + capacity))
  return { pages, capacity, error: '' }
}

export const defaultLineArithmeticPage: PageSettings = { ...defaultPage, fontSize: 16, columns: 1 }

export function layoutLineArithmetic(questions: LineArithmeticQuestion[], settings: PageSettings) {
  const { fontSize, margin, showTitle, showName, showDate, showNumbers } = settings
  const invalid = !Number.isFinite(fontSize) || fontSize < 12 || fontSize > 24 || !Number.isFinite(margin) || margin < 10 || margin > 25
  if (invalid) {
    return { pages: [] as LineArithmeticQuestion[][], capacity: 0, error: 'Choose a font from 12 to 24 pt and margins from 10 to 25 mm.' }
  }
  const hasStudentFields = showName || showDate
  const worksheetHeaderHeight = (showTitle ? 32 : 0) + (hasStudentFields ? 13 : 0)
  const headerHeight = Math.max(worksheetHeaderHeight, 16)
  const availableHeight = 297 - margin * 2 - headerHeight
  const minimumRowHeight = Math.max(38, fontSize * 25.4 / 72 * 5.8)
  const capacity = Math.floor(availableHeight / minimumRowHeight)

  const tickCount = questions[0]?.ticks.length ?? 0
  const maxDigits = Math.max(1, ...questions.flatMap(question => question.ticks.map(value => String(value).length)))
  const availableWidth = 210 - margin * 2 - (showNumbers ? 10 : 0)
  const usableLineWidth = availableWidth - 16
  const minTickSpacing = Math.max(7, maxDigits * 0.62 * fontSize * 25.4 / 72 + 2.5)

  if (capacity < 1 || (tickCount > 1 && usableLineWidth / (tickCount - 1) < minTickSpacing)) {
    return {
      pages: [] as LineArithmeticQuestion[][],
      capacity: 0,
      error: 'The number line ticks are too crowded for this font size and margin. Reduce font size, shorten the range, or choose smaller margins.',
    }
  }

  const pages: LineArithmeticQuestion[][] = []
  for (let index = 0; index < questions.length; index += capacity) pages.push(questions.slice(index, index + capacity))
  return { pages, capacity, error: '' }
}

export const defaultDotToDotPage: PageSettings = { ...defaultPage, fontSize: 16, columns: 1 }

export function layoutDotToDot(questions: DotToDotQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as DotToDotQuestion[][], capacity: 0, error: 'Choose margins from 10 to 25 mm.' }
  }
  const pages = questions.map(question => [question])
  return { pages, capacity: 1, error: '' }
}

export const defaultLetterTracePage: PageSettings = { ...defaultPage, fontSize: 16, columns: 1 }

export function layoutLetterTrace(questions: TraceGroupQuestion[], settings: PageSettings, groupsPerPage: number) {
  const { margin, showTitle, showName, showDate } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as TraceGroupQuestion[][], capacity: 0, maxRowsPerPage: 0, error: 'Choose margins from 10 to 25 mm.' }
  }
  const hasStudentFields = showName || showDate
  const worksheetHeaderHeight = (showTitle ? 32 : 0) + (hasStudentFields ? 13 : 0)
  const headerHeight = Math.max(worksheetHeaderHeight, 16)
  const availableHeight = 297 - margin * 2 - headerHeight
  const maxRowsPerPage = Math.max(1, Math.floor(availableHeight / 18))
  const rowsPerGroup = questions[0]?.rows ?? 3
  const totalRowsOnPage = rowsPerGroup * groupsPerPage
  if (totalRowsOnPage > maxRowsPerPage) {
    return {
      pages: [] as TraceGroupQuestion[][],
      capacity: 0,
      maxRowsPerPage,
      error: `At most ${maxRowsPerPage} total rows fit on one A4 page (currently ${groupsPerPage} groups × ${rowsPerGroup} rows = ${totalRowsOnPage}). Reduce groups per page or rows per letter.`,
    }
  }
  const pages: TraceGroupQuestion[][] = []
  for (let index = 0; index < questions.length; index += groupsPerPage) {
    pages.push(questions.slice(index, index + groupsPerPage))
  }
  return { pages, capacity: groupsPerPage, maxRowsPerPage, error: '' }
}

export const defaultHanziPage: PageSettings = { ...defaultPage, fontSize: 16, columns: 1 }

export function layoutHanzi(questions: HanziQuestion[], settings: PageSettings, charsPerPage: number) {
  const { margin, showTitle, showName, showDate } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as HanziQuestion[][], capacity: 0, boxSizeMm: 16, error: 'Choose margins from 10 to 25 mm.' }
  }
  const hasStudentFields = showName || showDate
  const worksheetHeaderHeight = (showTitle ? 32 : 0) + (hasStudentFields ? 13 : 0)
  const headerHeight = Math.max(worksheetHeaderHeight, 16)
  const availableHeight = 297 - margin * 2 - headerHeight
  const sample = questions[0]
  const rowsPerChar = sample?.rows ?? 2
  const boxesPerRow = sample?.boxesPerRow ?? 10
  const actualCharsOnPage = Math.max(1, Math.min(charsPerPage, questions.length))
  const headerPerChar = (sample?.showStrokeOrder || sample?.showPinyin) ? 11.5 : 0
  const widthBasedBox = (210 - margin * 2 - (boxesPerRow - 1) * 1.8) / boxesPerRow
  const totalFixedHeight = actualCharsOnPage * (headerPerChar + (rowsPerChar - 1) * 2 + 2.5) + (actualCharsOnPage - 1) * 3.5
  const totalRows = actualCharsOnPage * rowsPerChar
  const heightBasedBox = (availableHeight - totalFixedHeight) / Math.max(1, totalRows)
  const boxSizeMm = Math.min(widthBasedBox, heightBasedBox)
  if (boxSizeMm < 10) {
    const maxChars = Math.max(1, Math.floor((availableHeight + 3.5) / (headerPerChar + rowsPerChar * 10 + (rowsPerChar - 1) * 2 + 6)))
    return {
      pages: [] as HanziQuestion[][],
      capacity: 0,
      boxSizeMm: 10,
      error: `At most ${maxChars} character ${maxChars === 1 ? 'block fits' : 'blocks fit'} on one A4 page with ${rowsPerChar} rows each (minimum 10 mm box). Reduce characters per page or rows per character.`,
    }
  }
  const pages: HanziQuestion[][] = []
  for (let index = 0; index < questions.length; index += charsPerPage) {
    pages.push(questions.slice(index, index + charsPerPage))
  }
  return { pages, capacity: charsPerPage, boxSizeMm, error: '' }
}

export const defaultCountingPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 2 }

export function layoutCounting(questions: CountingQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as CountingQuestion[][], capacity: 0, columns: 2, error: 'Choose margins from 10 to 25 mm.' }
  }
  const isAdd = questions[0]?.mode === 'picture-add'
  const columns = isAdd ? 1 : 2
  const capacity = 6
  const pages: CountingQuestion[][] = []
  for (let index = 0; index < questions.length; index += capacity) {
    pages.push(questions.slice(index, index + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultComparePage: PageSettings = { ...defaultPage, fontSize: 24, columns: 2 }

export function layoutCompare(questions: CompareQuestion[], settings: PageSettings) {
  const { margin, fontSize } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25 || !Number.isFinite(fontSize) || fontSize < 16 || fontSize > 32) {
    return { pages: [] as CompareQuestion[][], capacity: 0, columns: 2, error: 'Choose a font from 16 to 32 pt and margins from 10 to 25 mm.' }
  }
  const isSymbols = questions[0]?.mode === 'symbols'
  const columns = isSymbols ? 2 : 1
  const capacity = isSymbols ? 16 : 6
  const pages: CompareQuestion[][] = []
  for (let index = 0; index < questions.length; index += capacity) {
    pages.push(questions.slice(index, index + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultBondsPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 2 }

export function layoutBonds(questions: BondsQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as BondsQuestion[][], capacity: 0, columns: 2, error: 'Choose margins from 10 to 25 mm.' }
  }
  const columns = 2
  const capacity = 8
  const pages: BondsQuestion[][] = []
  for (let index = 0; index < questions.length; index += capacity) {
    pages.push(questions.slice(index, index + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultWordSearchPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutWordSearch(questions: WordSearchQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as WordSearchQuestion[][], capacity: 0, error: 'Choose margins from 10 to 25 mm.' }
  }
  const pages = questions.map(question => [question])
  return { pages, capacity: 1, error: '' }
}

export const defaultSudokuPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 2 }

export function layoutSudoku(questions: SudokuQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as SudokuQuestion[][], capacity: 0, columns: 1, error: 'Choose margins from 10 to 25 mm.' }
  }
  const size = questions[0]?.size ?? 4
  const columns = (size === 4 || size === 6) && questions.length > 1 ? 2 : 1
  const capacity = size === 9 ? 1 : 4
  const pages: SudokuQuestion[][] = []
  for (let index = 0; index < questions.length; index += capacity) {
    pages.push(questions.slice(index, index + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultPatternsPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutPatterns(questions: PatternQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as PatternQuestion[][], capacity: 0, error: 'Choose margins from 10 to 25 mm.' }
  }
  const capacity = 10
  const pages: PatternQuestion[][] = []
  for (let index = 0; index < questions.length; index += capacity) {
    pages.push(questions.slice(index, index + capacity))
  }
  return { pages, capacity, error: '' }
}

export const defaultMazePage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutMaze(questions: MazeQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as MazeQuestion[][], capacity: 0, error: 'Choose margins from 10 to 25 mm.' }
  }
  const capacity = questions.length <= 2 ? questions.length : 1
  const pages: MazeQuestion[][] = []
  for (let index = 0; index < questions.length; index += Math.max(1, capacity)) {
    pages.push(questions.slice(index, index + Math.max(1, capacity)))
  }
  return { pages, capacity: Math.max(1, capacity), error: '' }
}

export const defaultControlPage: PageSettings = { ...defaultPage, fontSize: 16, columns: 1 }

export function layoutControl(questions: ControlRowQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as ControlRowQuestion[][], capacity: 0, error: 'Choose margins from 10 to 25 mm.' }
  }
  return { pages: [questions], capacity: questions.length, error: '' }
}

export const defaultChartPage: PageSettings = { ...defaultPage, fontSize: 16, columns: 1, showName: false, showDate: false }
export const defaultPaperPage: PageSettings = { ...defaultPage, fontSize: 16, columns: 1, showTitle: false, showName: false, showDate: false }

export function layoutSingleSheet<T extends ChartQuestion | PaperQuestion>(questions: T[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as T[][], capacity: 0, error: 'Choose margins from 10 to 25 mm.' }
  }
  return { pages: questions.map(q => [q]), capacity: 1, error: '' }
}

export const defaultCalcudokuPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 2 }

export function layoutCalcudoku(questions: CalcudokuQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as CalcudokuQuestion[][], capacity: 0, columns: 1, error: 'Choose margins from 10 to 25 mm.' }
  }
  const columns = questions.length > 1 ? 2 : 1
  const capacity = 4
  const pages: CalcudokuQuestion[][] = []
  for (let index = 0; index < questions.length; index += capacity) {
    pages.push(questions.slice(index, index + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultCrossSumPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 2 }

export const defaultMatchingPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutMatching(questions: MatchingQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as MatchingQuestion[][], capacity: 0, error: 'Choose margins from 10 to 25 mm.' }
  }
  return { pages: questions.map(q => [q]), capacity: 1, error: '' }
}

export const defaultRecognitionPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutRecognition(questions: RecognitionQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as RecognitionQuestion[][], capacity: 0, error: 'Choose margins from 10 to 25 mm.' }
  }
  return { pages: questions.map(q => [q]), capacity: 1, error: '' }
}

export const defaultFractionsPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 2 }

export function layoutFractions(questions: FractionQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as FractionQuestion[][], capacity: 0, columns: 2, error: 'Choose margins from 10 to 25 mm.' }
  }
  const columns = 2
  const capacity = questions[0]?.mode === 'identify' ? 10 : 12
  const pages: FractionQuestion[][] = []
  for (let i = 0; i < questions.length; i += capacity) {
    pages.push(questions.slice(i, i + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultTimePage: PageSettings = { ...defaultPage, fontSize: 18, columns: 2 }

export function layoutTime(questions: TimeQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as TimeQuestion[][], capacity: 0, columns: 2, error: 'Choose margins from 10 to 25 mm.' }
  }
  const columns = questions.length >= 7 ? 3 : 2
  const capacity = columns === 3 ? 9 : 6
  const pages: TimeQuestion[][] = []
  for (let i = 0; i < questions.length; i += capacity) {
    pages.push(questions.slice(i, i + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultPlaceValuePage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutPlaceValue(questions: PlaceValueQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as PlaceValueQuestion[][], capacity: 0, columns: 1, error: 'Choose margins from 10 to 25 mm.' }
  }
  const isBlocks = questions[0]?.mode === 'blocks'
  const columns = 1
  const capacity = isBlocks ? 6 : 10
  const pages: PlaceValueQuestion[][] = []
  for (let i = 0; i < questions.length; i += capacity) {
    pages.push(questions.slice(i, i + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultMoneyPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutMoney(questions: MoneyQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as MoneyQuestion[][], capacity: 0, columns: 1, error: 'Choose margins from 10 to 25 mm.' }
  }
  const columns = 1
  const capacity = 8
  const pages: MoneyQuestion[][] = []
  for (let i = 0; i < questions.length; i += capacity) {
    pages.push(questions.slice(i, i + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultSymmetryPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 2 }

export function layoutSymmetry(questions: SymmetryQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as SymmetryQuestion[][], capacity: 0, columns: 2, error: 'Choose margins from 10 to 25 mm.' }
  }
  const isRotate = questions[0]?.mode === 'rotate-dots'
  const columns = isRotate ? 1 : 2
  const capacity = isRotate ? 3 : 6
  const pages: SymmetryQuestion[][] = []
  for (let i = 0; i < questions.length; i += capacity) {
    pages.push(questions.slice(i, i + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultPirateAddPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutPirateAdd(questions: PirateAddQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as PirateAddQuestion[][], capacity: 0, columns: 1, error: 'Choose margins from 10 to 25 mm.' }
  }
  const columns = 1
  const capacity = 8
  const pages: PirateAddQuestion[][] = []
  for (let i = 0; i < questions.length; i += capacity) {
    pages.push(questions.slice(i, i + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultWordProblemsPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutWordProblems(questions: WordProblemQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as WordProblemQuestion[][], capacity: 0, columns: 1, error: 'Choose margins from 10 to 25 mm.' }
  }
  const columns = 1
  const capacity = 5
  const pages: WordProblemQuestion[][] = []
  for (let i = 0; i < questions.length; i += capacity) {
    pages.push(questions.slice(i, i + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultGraphsPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutGraphs(questions: GraphQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as GraphQuestion[][], capacity: 0, columns: 1, error: 'Choose margins from 10 to 25 mm.' }
  }
  return { pages: questions.map(q => [q]), capacity: 1, columns: 1, error: '' }
}

export const defaultMeasurementPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutMeasurement(questions: MeasurementQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as MeasurementQuestion[][], capacity: 0, columns: 1, error: 'Choose margins from 10 to 25 mm.' }
  }
  const isArea = questions[0]?.mode === 'area-perimeter'
  const columns = isArea ? 2 : 1
  const capacity = isArea ? 6 : 5
  const pages: MeasurementQuestion[][] = []
  for (let i = 0; i < questions.length; i += capacity) {
    pages.push(questions.slice(i, i + capacity))
  }
  return { pages, capacity, columns, error: '' }
}

export const defaultCoordinatesPage: PageSettings = { ...defaultPage, fontSize: 18, columns: 1 }

export function layoutCoordinates(questions: CoordinatesQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as CoordinatesQuestion[][], capacity: 0, columns: 1, error: 'Choose margins from 10 to 25 mm.' }
  }
  return { pages: questions.map(q => [q]), capacity: 1, columns: 1, error: '' }
}

export function layoutCrossSum(questions: CrossSumQuestion[], settings: PageSettings) {
  const { margin } = settings
  if (!Number.isFinite(margin) || margin < 10 || margin > 25) {
    return { pages: [] as CrossSumQuestion[][], capacity: 0, columns: 1, error: 'Choose margins from 10 to 25 mm.' }
  }
  const columns = questions.length > 1 ? 2 : 1
  const capacity = 4
  const pages: CrossSumQuestion[][] = []
  for (let index = 0; index < questions.length; index += capacity) {
    pages.push(questions.slice(index, index + capacity))
  }
  return { pages, capacity, columns, error: '' }
}
