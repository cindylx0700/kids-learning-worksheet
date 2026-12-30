import { getLetterGlyph } from './letterStrokes'
import { getDigitGlyph } from './numberStrokes'
import type { LetterGlyph } from './letterStrokes'

export type TraceCaseMode = 'both' | 'upper' | 'lower'
export type TraceGridStyle = 'four-line' | 'three-line' | 'blank'
export type TraceStrokeStyle = 'dashed' | 'gray' | 'hollow' | 'center'

export interface LetterTraceSettings {
  startLetter: string
  endLetter: string
  caseMode: TraceCaseMode
  rowsPerLetter: number
  groupsPerPage: number
  gridStyle: TraceGridStyle
  traceStyle: TraceStrokeStyle
  showStrokeOrder: boolean
  practiceCopies: number
}

export interface TraceGroupQuestion {
  kind: 'letter-trace'
  label: string
  glyphs: LetterGlyph[]
  rows: number
  gridStyle: TraceGridStyle
  traceStyle: TraceStrokeStyle
  showStrokeOrder: boolean
  practiceCopies: number
}

export const defaultLetterTrace: LetterTraceSettings = {
  startLetter: 'A',
  endLetter: 'B',
  caseMode: 'both',
  rowsPerLetter: 3,
  groupsPerPage: 2,
  gridStyle: 'four-line',
  traceStyle: 'dashed',
  showStrokeOrder: true,
  practiceCopies: 5,
}

export function generateLetterTrace(settings: LetterTraceSettings) {
  const { startLetter, endLetter, caseMode, rowsPerLetter, groupsPerPage, gridStyle, traceStyle, showStrokeOrder, practiceCopies } = settings
  const error = (message: string) => ({ questions: [] as TraceGroupQuestion[], groupCount: 0, error: message })

  const startCode = startLetter.toUpperCase().charCodeAt(0)
  const endCode = endLetter.toUpperCase().charCodeAt(0)
  if (startLetter.length !== 1 || endLetter.length !== 1 || startCode < 65 || startCode > 90 || endCode < 65 || endCode > 90) {
    return error('Choose start and end letters from A to Z.')
  }
  if (endCode < startCode) {
    return error('Choose an end letter equal to or after the start letter.')
  }
  if (!Number.isInteger(rowsPerLetter) || rowsPerLetter < 1 || rowsPerLetter > 6) {
    return error('Choose between 1 and 6 rows per letter.')
  }
  if (!Number.isInteger(groupsPerPage) || groupsPerPage < 1 || groupsPerPage > 4) {
    return error('Choose between 1 and 4 letter groups per page.')
  }
  if (!Number.isInteger(practiceCopies) || practiceCopies < 2 || practiceCopies > 8) {
    return error('Choose between 2 and 8 tracing copies per row.')
  }

  const questions: TraceGroupQuestion[] = []
  for (let code = startCode; code <= endCode; code++) {
    const upperChar = String.fromCharCode(code)
    const lowerChar = upperChar.toLowerCase()
    const chars = caseMode === 'both' ? [upperChar, lowerChar] : caseMode === 'upper' ? [upperChar] : [lowerChar]
    const glyphs = chars.map(ch => getLetterGlyph(ch)).filter((g): g is LetterGlyph => Boolean(g))
    if (glyphs.length !== chars.length) {
      return error(`Missing stroke data for letter ${upperChar}.`)
    }
    questions.push({
      kind: 'letter-trace',
      label: chars.join(''),
      glyphs,
      rows: rowsPerLetter,
      gridStyle,
      traceStyle,
      showStrokeOrder,
      practiceCopies,
    })
  }

  return { questions, groupCount: questions.length, error: '' }
}

export interface NumberTraceSettings {
  start: number
  end: number
  rowsPerNumber: number
  groupsPerPage: number
  gridStyle: TraceGridStyle
  traceStyle: TraceStrokeStyle
  showStrokeOrder: boolean
  practiceCopies: number
}

export const defaultNumberTrace: NumberTraceSettings = {
  start: 0,
  end: 9,
  rowsPerNumber: 2,
  groupsPerPage: 3,
  gridStyle: 'three-line',
  traceStyle: 'dashed',
  showStrokeOrder: true,
  practiceCopies: 6,
}

export function generateNumberTrace(settings: NumberTraceSettings) {
  const { start, end, rowsPerNumber, groupsPerPage, gridStyle, traceStyle, showStrokeOrder, practiceCopies } = settings
  const error = (message: string) => ({ questions: [] as TraceGroupQuestion[], groupCount: 0, error: message })

  if (![start, end].every(value => Number.isInteger(value) && value >= 0 && value <= 20)) {
    return error('Enter whole numbers from 0 to 20.')
  }
  if (end < start) {
    return error('Choose an end number greater than or equal to start.')
  }
  if (!Number.isInteger(rowsPerNumber) || rowsPerNumber < 1 || rowsPerNumber > 6) {
    return error('Choose between 1 and 6 rows per number.')
  }
  if (!Number.isInteger(groupsPerPage) || groupsPerPage < 1 || groupsPerPage > 5) {
    return error('Choose between 1 and 5 numbers per page.')
  }
  if (!Number.isInteger(practiceCopies) || practiceCopies < 2 || practiceCopies > 8) {
    return error('Choose between 2 and 8 tracing copies per row.')
  }

  const questions: TraceGroupQuestion[] = []
  for (let num = start; num <= end; num++) {
    const text = String(num)
    const glyphs = [...text].map(ch => getDigitGlyph(ch)).filter((g): g is LetterGlyph => Boolean(g))
    if (glyphs.length !== text.length) {
      return error(`Missing stroke data for number ${text}.`)
    }
    questions.push({
      kind: 'letter-trace',
      label: text,
      glyphs,
      rows: rowsPerNumber,
      gridStyle,
      traceStyle,
      showStrokeOrder,
      practiceCopies,
    })
  }

  return { questions, groupCount: questions.length, error: '' }
}
