import { seededRandom } from '../../core/random'

export type WordSearchCase = 'upper' | 'lower'

export const wordSearchThemes = {
  animals: { label: 'Animals (6 words)', words: 'CAT, DOG, FOX, PIG, COW, BEE' },
  fruits: { label: 'Fruits (6 words)', words: 'APPLE, PEAR, PLUM, KIWI, LIME, FIG' },
  colors: { label: 'Colours (6 words)', words: 'RED, BLUE, PINK, GOLD, GREEN, GREY' },
  nature: { label: 'Nature (6 words)', words: 'SUN, MOON, STAR, TREE, RAIN, WIND' },
  school: { label: 'School (6 words)', words: 'BOOK, PEN, DESK, READ, MATH, PLAY' },
  chinese: { label: '中文基础词 (6词)', words: '太阳, 月亮, 小鸟, 白云, 大树, 花朵' },
} as const

export type WordSearchThemeId = keyof typeof wordSearchThemes

export interface WordSearchSettings {
  gridSize: number
  wordsText: string
  letterCase: WordSearchCase
  allowDiagonal: boolean
  allowReverse: boolean
}

export interface WordPlacement {
  word: string
  cells: Array<[number, number]>
}

export interface WordSearchQuestion {
  kind: 'word-search'
  grid: string[][]
  words: string[]
  placements: WordPlacement[]
}

export const defaultWordSearch: WordSearchSettings = {
  gridSize: 8,
  wordsText: wordSearchThemes.animals.words,
  letterCase: 'upper',
  allowDiagonal: false,
  allowReverse: false,
}

const ENGLISH_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const CHINESE_DISTRACTORS = '天地人山水火木金土日月星风云雨花草鸟鱼虫大小多少上下左右中'

export function generateWordSearch(settings: WordSearchSettings, seed: number) {
  const { gridSize, wordsText, letterCase, allowDiagonal, allowReverse } = settings
  const error = (message: string) => ({ questions: [] as WordSearchQuestion[], wordCount: 0, error: message })

  if (!Number.isInteger(gridSize) || gridSize < 6 || gridSize > 16) {
    return error('Choose a grid size from 6 to 16.')
  }

  const rawTokens = wordsText
    .split(/[\s,，;；\n]+/)
    .map(token => token.trim())
    .filter(Boolean)

  const hasChinese = rawTokens.some(token => /[\u4e00-\u9fff]/.test(token))
  const normalized = [...new Set(rawTokens.map(token => {
    if (hasChinese) return token
    const lettersOnly = token.replace(/[^a-zA-Z0-9]/g, '')
    return letterCase === 'lower' ? lettersOnly.toLowerCase() : lettersOnly.toUpperCase()
  }).filter(Boolean))]

  if (normalized.length === 0) {
    return error('Enter at least 1 word to hide in the puzzle.')
  }
  if (normalized.length > 30) {
    return error('Enter up to 30 words.')
  }

  const tooShort = normalized.find(w => [...w].length < 2)
  if (tooShort) {
    return error(`Word "${tooShort}" is too short. Each word must be at least 2 characters.`)
  }
  const tooLong = normalized.find(w => [...w].length > gridSize)
  if (tooLong) {
    return error(`Word "${tooLong}" is longer than the ${gridSize}×${gridSize} grid. Increase the grid size or shorten the word.`)
  }

  const directions: Array<[number, number]> = [[0, 1], [1, 0]]
  if (allowDiagonal) directions.push([1, 1], [-1, 1])
  if (allowReverse) {
    directions.push([0, -1], [-1, 0])
    if (allowDiagonal) directions.push([-1, -1], [1, -1])
  }

  const random = seededRandom(seed)
  const sortedWords = [...normalized].sort((a, b) => [...b].length - [...a].length)

  // Try up to 40 randomized placement attempts
  let finalGrid: string[][] | null = null
  let finalPlacements: WordPlacement[] = []

  for (let attempt = 0; attempt < 40; attempt++) {
    const grid: Array<Array<string | null>> = Array.from({ length: gridSize }, () => Array(gridSize).fill(null))
    const placements: WordPlacement[] = []
    let allPlaced = true

    for (const word of sortedWords) {
      const chars = [...word]
      const candidates: Array<{ r: number; c: number; dr: number; dc: number }> = []
      for (const [dr, dc] of directions) {
        for (let r = 0; r < gridSize; r++) {
          for (let c = 0; c < gridSize; c++) {
            const endR = r + dr * (chars.length - 1)
            const endC = c + dc * (chars.length - 1)
            if (endR < 0 || endR >= gridSize || endC < 0 || endC >= gridSize) continue
            let fits = true
            for (let i = 0; i < chars.length; i++) {
              const existing = grid[r + dr * i][c + dc * i]
              if (existing !== null && existing !== chars[i]) {
                fits = false
                break
              }
            }
            if (fits) candidates.push({ r, c, dr, dc })
          }
        }
      }

      if (candidates.length === 0) {
        allPlaced = false
        break
      }

      const pick = candidates[Math.floor(random() * candidates.length)]
      const cells: Array<[number, number]> = []
      for (let i = 0; i < chars.length; i++) {
        const rr = pick.r + pick.dr * i
        const cc = pick.c + pick.dc * i
        grid[rr][cc] = chars[i]
        cells.push([rr, cc])
      }
      placements.push({ word, cells })
    }

    if (allPlaced) {
      const distractorPool = hasChinese
        ? [...CHINESE_DISTRACTORS]
        : [...(letterCase === 'lower' ? ENGLISH_LETTERS.toLowerCase() : ENGLISH_LETTERS)]
      finalGrid = grid.map(row => row.map(cell => cell ?? distractorPool[Math.floor(random() * distractorPool.length)]))
      finalPlacements = placements
      break
    }
  }

  if (!finalGrid) {
    return error(`Could not fit all ${normalized.length} words in an ${gridSize}×${gridSize} grid. Increase the grid size or reduce the word list.`)
  }

  return {
    questions: [{
      kind: 'word-search' as const,
      grid: finalGrid,
      words: normalized,
      placements: finalPlacements,
    }],
    wordCount: normalized.length,
    error: '',
  }
}
