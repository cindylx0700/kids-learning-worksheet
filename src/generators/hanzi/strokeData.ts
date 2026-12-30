export interface HanziStrokeEntry {
  char: string
  pinyin: string
  /** Standard PRC stroke-order SVG paths in 0..100 x 0..100 Tianzige space */
  strokes: string[]
}

export const hanziThemes = {
  nature: { label: '自然基础 (木山水火)', chars: '木山水火' },
  pictograph: { label: '象形启蒙 (人口日月)', chars: '人口日月' },
  numbers: { label: '数字汉字 (一二三十八)', chars: '一二三十八' },
  directions: { label: '方位基础 (上下中天)', chars: '上下中天' },
  farm: { label: '生活识字 (土手目田禾)', chars: '土手目田禾' },
} as const

export type HanziThemeId = keyof typeof hanziThemes

/**
 * Verified foundational Simplified Chinese stroke paths (PRC standard stroke order).
 * Coordinates are centered in a 100x100 Tianzige square (center at 50,50).
 */
export const HANZI_DATA: Record<string, HanziStrokeEntry> = {
  // 木: 4 strokes (横, 竖, 撇, 捺)
  木: {
    char: '木',
    pinyin: 'mù',
    strokes: [
      'M 18 36 L 82 36',
      'M 50 12 L 50 88',
      'M 50 36 Q 36 62 16 80',
      'M 50 36 Q 66 62 86 80',
    ],
  },
  // 人: 2 strokes (撇, 捺)
  人: {
    char: '人',
    pinyin: 'rén',
    strokes: [
      'M 50 14 Q 44 54 16 86',
      'M 46 44 Q 62 68 86 86',
    ],
  },
  // 大: 3 strokes (横, 撇, 捺)
  大: {
    char: '大',
    pinyin: 'dà',
    strokes: [
      'M 16 40 L 84 40',
      'M 50 12 Q 46 56 16 86',
      'M 50 40 Q 64 68 86 86',
    ],
  },
  // 小: 3 strokes (竖钩, 撇, 点)
  小: {
    char: '小',
    pinyin: 'xiǎo',
    strokes: [
      'M 50 14 L 50 84 Q 50 88 40 82',
      'M 32 36 Q 26 56 16 68',
      'M 68 36 Q 76 54 84 68',
    ],
  },
  // 山: 3 strokes (竖, 竖折, 竖)
  山: {
    char: '山',
    pinyin: 'shān',
    strokes: [
      'M 50 14 L 50 80',
      'M 20 36 L 20 80 L 80 80',
      'M 80 34 L 80 86',
    ],
  },
  // 水: 4 strokes (竖钩, 横撇, 撇, 捺)
  水: {
    char: '水',
    pinyin: 'shuǐ',
    strokes: [
      'M 50 12 L 50 86 Q 50 90 40 84',
      'M 16 42 L 38 42 Q 30 64 14 78',
      'M 78 28 Q 66 42 54 48',
      'M 52 46 Q 66 68 86 82',
    ],
  },
  // 火: 4 strokes (点, 撇, 撇, 捺)
  火: {
    char: '火',
    pinyin: 'huǒ',
    strokes: [
      'M 22 36 Q 26 48 28 56',
      'M 78 30 Q 70 44 62 52',
      'M 50 14 Q 48 58 18 86',
      'M 48 48 Q 64 70 86 86',
    ],
  },
  // 口: 3 strokes (竖, 横折, 横)
  口: {
    char: '口',
    pinyin: 'kǒu',
    strokes: [
      'M 22 24 L 22 78',
      'M 22 24 L 78 24 L 78 78',
      'M 22 74 L 78 74',
    ],
  },
  // 日: 4 strokes (竖, 横折, 横, 横)
  日: {
    char: '日',
    pinyin: 'rì',
    strokes: [
      'M 26 16 L 26 84',
      'M 26 16 L 74 16 L 74 84',
      'M 26 50 L 74 50',
      'M 26 82 L 74 82',
    ],
  },
  // 月: 4 strokes (撇, 横折钩, 横, 横)
  月: {
    char: '月',
    pinyin: 'yuè',
    strokes: [
      'M 30 16 L 30 56 Q 30 76 18 88',
      'M 30 16 L 72 16 L 72 84 Q 72 88 62 82',
      'M 30 40 L 72 40',
      'M 30 62 L 72 62',
    ],
  },
  // 上: 3 strokes (竖, 横, 横)
  上: {
    char: '上',
    pinyin: 'shàng',
    strokes: [
      'M 48 16 L 48 80',
      'M 48 44 L 76 44',
      'M 14 80 L 86 80',
    ],
  },
  // 下: 3 strokes (横, 竖, 点)
  下: {
    char: '下',
    pinyin: 'xià',
    strokes: [
      'M 14 22 L 86 22',
      'M 48 22 L 48 88',
      'M 52 44 Q 68 54 78 62',
    ],
  },
  // 中: 4 strokes (竖, 横折, 横, 竖)
  中: {
    char: '中',
    pinyin: 'zhōng',
    strokes: [
      'M 20 30 L 20 62',
      'M 20 30 L 80 30 L 80 62',
      'M 20 58 L 80 58',
      'M 50 10 L 50 90',
    ],
  },
  // 天: 4 strokes (横, 横, 撇, 捺)
  天: {
    char: '天',
    pinyin: 'tiān',
    strokes: [
      'M 22 22 L 78 22',
      'M 16 48 L 84 48',
      'M 50 22 Q 46 60 16 88',
      'M 50 48 Q 64 70 86 88',
    ],
  },
  // 土: 3 strokes (横, 竖, 横)
  土: {
    char: '土',
    pinyin: 'tǔ',
    strokes: [
      'M 24 46 L 76 46',
      'M 50 14 L 50 82',
      'M 14 82 L 86 82',
    ],
  },
  // 手: 4 strokes (撇, 横, 横, 竖钩)
  手: {
    char: '手',
    pinyin: 'shǒu',
    strokes: [
      'M 72 14 Q 50 22 24 26',
      'M 22 44 L 78 44',
      'M 14 64 L 86 64',
      'M 50 22 L 50 86 Q 50 90 38 84',
    ],
  },
  // 目: 5 strokes (竖, 横折, 横, 横, 横)
  目: {
    char: '目',
    pinyin: 'mù',
    strokes: [
      'M 28 14 L 28 86',
      'M 28 14 L 72 14 L 72 86',
      'M 28 38 L 72 38',
      'M 28 60 L 72 60',
      'M 28 84 L 72 84',
    ],
  },
  // 田: 5 strokes (竖, 横折, 横, 竖, 横)
  田: {
    char: '田',
    pinyin: 'tián',
    strokes: [
      'M 20 20 L 20 82',
      'M 20 20 L 80 20 L 80 82',
      'M 20 50 L 80 50',
      'M 50 20 L 50 80',
      'M 20 80 L 80 80',
    ],
  },
  // 禾: 5 strokes (撇, 横, 竖, 撇, 捺)
  禾: {
    char: '禾',
    pinyin: 'hé',
    strokes: [
      'M 72 12 Q 48 20 24 24',
      'M 16 42 L 84 42',
      'M 50 20 L 50 88',
      'M 50 42 Q 34 66 14 82',
      'M 50 42 Q 66 66 86 82',
    ],
  },
  // 一: 1 stroke
  一: { char: '一', pinyin: 'yī', strokes: ['M 14 50 L 86 50'] },
  // 二: 2 strokes
  二: { char: '二', pinyin: 'èr', strokes: ['M 24 34 L 76 34', 'M 14 70 L 86 70'] },
  // 三: 3 strokes
  三: { char: '三', pinyin: 'sān', strokes: ['M 24 24 L 76 24', 'M 28 50 L 72 50', 'M 14 78 L 86 78'] },
  // 十: 2 strokes
  十: { char: '十', pinyin: 'shí', strokes: ['M 14 44 L 86 44', 'M 50 12 L 50 88'] },
  // 八: 2 strokes
  八: { char: '八', pinyin: 'bā', strokes: ['M 38 22 Q 32 58 14 84', 'M 58 18 Q 68 58 86 84'] },
  // 工: 3 strokes
  工: { char: '工', pinyin: 'gōng', strokes: ['M 22 24 L 78 24', 'M 50 24 L 50 78', 'M 14 78 L 86 78'] },
  // 王: 4 strokes
  王: { char: '王', pinyin: 'wáng', strokes: ['M 22 20 L 78 20', 'M 26 50 L 74 50', 'M 50 20 L 50 82', 'M 14 82 L 86 82'] },
}

export const supportedHanziList = Object.keys(HANZI_DATA)
