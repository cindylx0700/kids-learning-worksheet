import { pinyin } from 'pinyin-pro'
import { seededRandom } from '../../core/random'
import type { SudokuIcon } from '../sudoku/generate'

export type RecognitionMode = 'pinyin-to-hanzi' | 'hanzi-pinyin-match' | 'picture-hanzi-match'
export type RecognitionGridStyle = 'tian' | 'mi'
export type RecognitionThemeId = 'grade1' | 'nature' | 'animals' | 'numbers' | 'family'

export interface RecognitionSettings {
  mode: RecognitionMode
  wordsText: string
  count: number
  gridStyle: RecognitionGridStyle
  showPinyinHint: boolean
}

export interface PinyinHanziItem {
  word: string
  chars: string[]
  pinyins: string[]
}

export interface RecognitionMatchSide {
  id: number
  text?: string
  subtext?: string
  icon?: SudokuIcon
}

export interface RecognitionQuestion {
  kind: 'recognition'
  mode: RecognitionMode
  gridStyle: RecognitionGridStyle
  // For pinyin-to-hanzi
  items?: PinyinHanziItem[]
  // For matching modes
  left?: RecognitionMatchSide[]
  right?: RecognitionMatchSide[]
  answerMap?: number[]
}

export const recognitionThemes: Record<RecognitionThemeId, { label: string; words: string }> = {
  grade1: { label: '一年级常用词', words: '大人 太阳 小鸟 白云 花朵 春天 开心 朋友 读书 写字 苹果 星星' },
  nature: { label: '自然与天气', words: '山水 风雨 日月 云彩 彩虹 森林 大海 星空 高山 河流 太阳 月亮' },
  animals: { label: '动物世界', words: '小猫 小狗 小鸟 小鱼 兔子 熊猫 大象 老虎 狮子 长颈鹿 蝴蝶 青蛙' },
  numbers: { label: '基础单字', words: '人 口 手 目 耳 舌 牙 足 山 水 火 木 土 天 日 月' },
  family: { label: '家人与学校', words: '爸爸 妈妈 爷爷 奶奶 哥哥 姐姐 老师 同学 书本 铅笔 教室 黑板' },
}

const PICTURE_HANZI_POOL: Array<{ icon: SudokuIcon; word: string; py: string }> = [
  { icon: 'apple', word: '苹果', py: 'píng guǒ' },
  { icon: 'star', word: '星星', py: 'xīng xing' },
  { icon: 'heart', word: '爱心', py: 'ài xīn' },
  { icon: 'fish', word: '小鱼', py: 'xiǎo yú' },
  { icon: 'flower', word: '花朵', py: 'huā duǒ' },
  { icon: 'car', word: '汽车', py: 'qì chē' },
  { icon: 'sun', word: '太阳', py: 'tài yáng' },
  { icon: 'moon', word: '月亮', py: 'yuè liang' },
  { icon: 'leaf', word: '树叶', py: 'shù yè' },
  { icon: 'cloud', word: '白云', py: 'bái yún' },
  { icon: 'triangle', word: '三角', py: 'sān jiǎo' },
  { icon: 'circle', word: '圆形', py: 'yuán xíng' },
]

export const defaultRecognition: RecognitionSettings = {
  mode: 'pinyin-to-hanzi',
  wordsText: recognitionThemes.grade1.words,
  count: 8,
  gridStyle: 'tian',
  showPinyinHint: false,
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function derange<T extends { id: number }>(items: T[], random: () => number): T[] {
  for (let attempt = 0; attempt < 30; attempt++) {
    const cand = shuffled(items, random)
    if (cand.every((item, idx) => item.id !== idx)) return cand
  }
  return items.length > 1 ? [...items.slice(1), items[0]] : [...items]
}

function parseChineseWords(raw: string): string[] {
  const tokens = raw
    .split(/[\s,，、;；\n]+/)
    .map(t => t.replace(/[^\u4e00-\u9fff]/g, ''))
    .filter(t => t.length >= 1 && t.length <= 4)
  return Array.from(new Set(tokens))
}

export function generateRecognition(settings: RecognitionSettings, seed: number) {
  const { mode, wordsText, count, gridStyle, showPinyinHint } = settings
  const error = (message: string) => ({ questions: [] as RecognitionQuestion[], error: message, wordCount: 0 })
  const random = seededRandom(seed)

  if (mode === 'picture-hanzi-match') {
    if (!Number.isInteger(count) || count < 4 || count > 10) {
      return error('Choose between 4 and 10 matching pairs.')
    }
    const picked = shuffled(PICTURE_HANZI_POOL, random).slice(0, count)
    const left: RecognitionMatchSide[] = picked.map((p, id) => ({ id, icon: p.icon }))
    const rightRaw: RecognitionMatchSide[] = picked.map((p, id) => ({
      id,
      text: p.word,
      subtext: showPinyinHint ? p.py : undefined,
    }))
    const right = derange(rightRaw, random)
    const answerMap = left.map(l => right.findIndex(r => r.id === l.id))
    return {
      questions: [{ kind: 'recognition' as const, mode, gridStyle, left, right, answerMap }],
      error: '',
      wordCount: picked.length,
    }
  }

  const words = parseChineseWords(wordsText)
  if (words.length === 0) {
    return error('请输入至少 1 个中文词语或汉字（用空格分隔）。')
  }

  if (mode === 'hanzi-pinyin-match') {
    if (!Number.isInteger(count) || count < 4 || count > 10) {
      return error('连线题请选择 4 至 10 对。')
    }
    // Deduplicate homophones so every Hanzi <-> Pinyin pair is 1-to-1 unambiguous
    const uniqueByPinyin: Array<{ word: string; py: string }> = []
    const seenPy = new Set<string>()
    for (const word of shuffled(words, random)) {
      const py = pinyin(word, { toneType: 'symbol', type: 'array' }).join(' ')
      if (!seenPy.has(py)) {
        seenPy.add(py)
        uniqueByPinyin.push({ word, py })
      }
    }
    if (uniqueByPinyin.length < 4) {
      return error('至少需要 4 个读音不同的汉字或词语才能生成连线题。')
    }
    const actualCount = Math.min(count, uniqueByPinyin.length)
    const picked = uniqueByPinyin.slice(0, actualCount)
    const left: RecognitionMatchSide[] = picked.map((p, id) => ({ id, text: p.word }))
    const rightRaw: RecognitionMatchSide[] = picked.map((p, id) => ({ id, text: p.py }))
    const right = derange(rightRaw, random)
    const answerMap = left.map(l => right.findIndex(r => r.id === l.id))
    return {
      questions: [{ kind: 'recognition' as const, mode, gridStyle, left, right, answerMap }],
      error: '',
      wordCount: picked.length,
    }
  }

  // pinyin-to-hanzi
  if (!Number.isInteger(count) || count < 2 || count > 16) {
    return error('看拼音写汉字请选择 2 至 16 题。')
  }
  const pickedWords = shuffled(words, random).slice(0, Math.min(count, words.length))
  const items: PinyinHanziItem[] = pickedWords.map(word => {
    const chars = Array.from(word)
    const pinyins = pinyin(word, { toneType: 'symbol', type: 'array' })
    return { word, chars, pinyins }
  })

  return {
    questions: [{ kind: 'recognition' as const, mode, gridStyle, items }],
    error: '',
    wordCount: items.length,
  }
}
