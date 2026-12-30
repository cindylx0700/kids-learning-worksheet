import { pinyin } from 'pinyin-pro'

export type HanziGridStyle = 'tian' | 'mi' | 'blank'
export type HanziTraceStyle = 'gray' | 'hollow' | 'blank'

export const hanziThemes = {
  nature: { label: '自然基础 (木山水火)', chars: '木山水火' },
  common: { label: '进阶常用 (格学春风)', chars: '格学春风' },
  pictograph: { label: '象形启蒙 (人口日月)', chars: '人口日月' },
  numbers: { label: '数字汉字 (一二三十八)', chars: '一二三十八' },
  farm: { label: '生活识字 (土手目田禾)', chars: '土手目田禾' },
} as const

export type HanziThemeId = keyof typeof hanziThemes

export interface HanziSettings {
  chars: string
  pinyinOverrides: string
  rowsPerChar: number
  charsPerPage: number
  boxesPerRow: number
  gridStyle: HanziGridStyle
  traceStyle: HanziTraceStyle
  showPinyin: boolean
  showStrokeOrder: boolean
}

export interface HanziQuestion {
  kind: 'hanzi'
  char: string
  pinyin: string
  strokes: string[]
  rows: number
  boxesPerRow: number
  gridStyle: HanziGridStyle
  traceStyle: HanziTraceStyle
  showPinyin: boolean
  showStrokeOrder: boolean
}

export const defaultHanzi: HanziSettings = {
  chars: '木山水',
  pinyinOverrides: '',
  rowsPerChar: 2,
  charsPerPage: 3,
  boxesPerRow: 10,
  gridStyle: 'tian',
  traceStyle: 'gray',
  showPinyin: true,
  showStrokeOrder: true,
}

export function generateHanzi(settings: HanziSettings, strokeCache: Record<string, string[] | null>) {
  const { chars, pinyinOverrides, rowsPerChar, charsPerPage, boxesPerRow, gridStyle, traceStyle, showPinyin, showStrokeOrder } = settings
  const error = (message: string) => ({ questions: [] as HanziQuestion[], charCount: 0, loading: false, error: message })

  const cleaned = [...chars.replace(/\s+/g, '')]
  if (cleaned.length === 0) {
    return error('请输入至少 1 个简体汉字（支持 9,500+ 常用汉字）。')
  }
  if (cleaned.length > 20) {
    return error('Enter up to 20 characters at a time.')
  }
  if (!Number.isInteger(rowsPerChar) || rowsPerChar < 1 || rowsPerChar > 4) {
    return error('Choose between 1 and 4 practice rows per character.')
  }
  if (!Number.isInteger(charsPerPage) || charsPerPage < 1 || charsPerPage > 5) {
    return error('Choose between 1 and 5 characters per page.')
  }
  if (!Number.isInteger(boxesPerRow) || boxesPerRow < 4 || boxesPerRow > 12) {
    return error('Choose between 4 and 12 boxes per row.')
  }

  const pending = cleaned.filter(ch => !(ch in strokeCache))
  if (pending.length > 0) {
    return { questions: [] as HanziQuestion[], charCount: cleaned.length, loading: true, error: '' }
  }

  const missing = [...new Set(cleaned.filter(ch => strokeCache[ch] === null))]
  if (missing.length > 0) {
    return error(`未找到以下字符的规范笔顺数据：${missing.join('、')}。请输入常见简体汉字。`)
  }

  const overrides = pinyinOverrides.trim() ? pinyinOverrides.trim().split(/[\s,，]+/) : []
  const questions: HanziQuestion[] = cleaned.map((ch, index) => ({
    kind: 'hanzi',
    char: ch,
    pinyin: overrides[index] || pinyin(ch),
    strokes: strokeCache[ch] ?? [],
    rows: rowsPerChar,
    boxesPerRow,
    gridStyle,
    traceStyle,
    showPinyin,
    showStrokeOrder,
  }))

  return { questions, charCount: questions.length, loading: false, error: '' }
}
