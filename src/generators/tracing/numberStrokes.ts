import type { LetterGlyph } from './letterStrokes'

const DIGITS: Record<string, LetterGlyph> = {
  '0': { char: '0', width: 70, strokes: [
    { d: 'M 35 4 C 16 4 10 28 10 52 C 10 76 16 100 35 100 C 54 100 60 76 60 52 C 60 28 54 4 35 4 Z', start: [35, 4], dir: [-0.92, 0.38] },
  ] },
  '1': { char: '1', width: 52, strokes: [
    { d: 'M 28 4 L 28 100', start: [28, 4], dir: [0, 1] },
  ] },
  '2': { char: '2', width: 68, strokes: [
    { d: 'M 12 28 C 14 10 24 4 36 4 C 50 4 58 14 58 28 C 58 44 46 56 12 100 L 60 100', start: [12, 28], dir: [0.45, -0.89] },
  ] },
  '3': { char: '3', width: 68, strokes: [
    { d: 'M 14 20 C 18 8 28 4 38 4 C 50 4 58 12 58 26 C 58 40 48 48 34 50 C 50 52 60 62 60 76 C 60 92 48 100 34 100 C 22 100 14 94 10 84', start: [14, 20], dir: [0.65, -0.76] },
  ] },
  // Closed-top '4'
  '4': { char: '4', width: 72, strokes: [
    { d: 'M 48 4 L 10 68 L 62 68', start: [48, 4], dir: [-0.51, 0.86] },
    { d: 'M 48 4 L 48 100', start: [48, 4], dir: [0, 1] },
  ] },
  '5': { char: '5', width: 68, strokes: [
    { d: 'M 16 4 L 14 48 C 20 40 28 38 38 38 C 52 38 60 50 60 68 C 60 88 48 100 32 100 C 20 100 12 94 10 84', start: [16, 4], dir: [-0.05, 1] },
    { d: 'M 16 4 L 56 4', start: [16, 4], dir: [1, 0] },
  ] },
  '6': { char: '6', width: 68, strokes: [
    { d: 'M 54 16 C 48 6 40 4 32 4 C 16 4 10 26 10 56 C 10 86 20 100 36 100 C 52 100 60 88 60 72 C 60 54 50 44 36 44 C 24 44 14 52 12 64', start: [54, 16], dir: [-0.85, -0.52] },
  ] },
  '7': { char: '7', width: 68, strokes: [
    { d: 'M 12 4 L 58 4 L 24 100', start: [12, 4], dir: [1, 0] },
  ] },
  '8': { char: '8', width: 68, strokes: [
    { d: 'M 34 4 C 20 4 14 14 14 26 C 14 38 22 46 34 50 C 48 54 58 64 58 76 C 58 90 48 100 34 100 C 20 100 10 90 10 76 C 10 64 20 54 34 50 C 46 46 54 38 54 26 C 54 14 48 4 34 4 Z', start: [34, 4], dir: [-0.88, 0.47] },
  ] },
  '9': { char: '9', width: 68, strokes: [
    { d: 'M 56 32 C 56 14 46 4 32 4 C 18 4 10 16 10 32 C 10 48 18 58 32 58 C 44 58 52 50 56 40', start: [56, 32], dir: [-0.45, -0.89] },
    { d: 'M 56 26 L 56 100', start: [56, 26], dir: [0, 1] },
  ] },
}

export function getDigitGlyph(digit: string): LetterGlyph | undefined {
  return DIGITS[digit]
}
