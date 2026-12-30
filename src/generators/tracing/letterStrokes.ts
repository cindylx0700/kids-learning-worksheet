export interface GlyphStroke {
  /** SVG path in 0..width x 0..140 space (0=top, 50=midline, 100=baseline, 140=descender) */
  d: string
  /** Starting coordinate for stroke-order number badge */
  start: [number, number]
  /** Optional initial writing direction vector [dx, dy] for directional arrow */
  dir?: [number, number]
}

export interface LetterGlyph {
  char: string
  width: number
  strokes: GlyphStroke[]
}

const UPPER: Record<string, LetterGlyph> = {
  A: { char: 'A', width: 80, strokes: [
    { d: 'M 40 4 L 10 100', start: [40, 4] },
    { d: 'M 40 4 L 70 100', start: [40, 4] },
    { d: 'M 21 68 L 59 68', start: [21, 68] },
  ] },
  B: { char: 'B', width: 74, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 14 4 L 44 4 C 66 4 66 50 44 50 L 14 50', start: [14, 4] },
    { d: 'M 14 50 L 48 50 C 70 50 70 100 48 100 L 14 100', start: [14, 50] },
  ] },
  C: { char: 'C', width: 76, strokes: [
    { d: 'M 66 24 C 58 6 42 4 32 6 C 14 12 10 34 10 52 C 10 74 16 96 34 99 C 46 101 60 95 66 80', start: [66, 24] },
  ] },
  D: { char: 'D', width: 78, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 14 4 L 38 4 C 66 4 68 34 68 52 C 68 72 64 100 38 100 L 14 100', start: [14, 4] },
  ] },
  E: { char: 'E', width: 70, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 14 4 L 62 4', start: [14, 4] },
    { d: 'M 14 50 L 54 50', start: [14, 50] },
    { d: 'M 14 100 L 62 100', start: [14, 100] },
  ] },
  F: { char: 'F', width: 68, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 14 4 L 60 4', start: [14, 4] },
    { d: 'M 14 50 L 52 50', start: [14, 50] },
  ] },
  G: { char: 'G', width: 80, strokes: [
    { d: 'M 68 24 C 60 6 44 4 32 6 C 14 12 10 34 10 52 C 10 74 16 96 36 99 C 52 101 66 92 68 76 L 68 54 L 44 54', start: [68, 24] },
  ] },
  H: { char: 'H', width: 78, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 64 4 L 64 100', start: [64, 4] },
    { d: 'M 14 50 L 64 50', start: [14, 50] },
  ] },
  I: { char: 'I', width: 52, strokes: [
    { d: 'M 26 4 L 26 100', start: [26, 4] },
    { d: 'M 12 4 L 40 4', start: [12, 4] },
    { d: 'M 12 100 L 40 100', start: [12, 100] },
  ] },
  J: { char: 'J', width: 64, strokes: [
    { d: 'M 48 4 L 48 76 C 48 94 38 100 26 100 C 14 100 10 90 10 80', start: [48, 4] },
    { d: 'M 32 4 L 58 4', start: [32, 4] },
  ] },
  K: { char: 'K', width: 74, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 62 4 L 16 54', start: [62, 4] },
    { d: 'M 28 42 L 64 100', start: [28, 42] },
  ] },
  L: { char: 'L', width: 66, strokes: [
    { d: 'M 14 4 L 14 100 L 58 100', start: [14, 4] },
  ] },
  M: { char: 'M', width: 92, strokes: [
    { d: 'M 12 100 L 12 4', start: [12, 100] },
    { d: 'M 12 4 L 46 68', start: [12, 4] },
    { d: 'M 80 4 L 46 68', start: [80, 4] },
    { d: 'M 80 4 L 80 100', start: [80, 4] },
  ] },
  N: { char: 'N', width: 78, strokes: [
    { d: 'M 14 100 L 14 4', start: [14, 100] },
    { d: 'M 14 4 L 64 100', start: [14, 4] },
    { d: 'M 64 4 L 64 100', start: [64, 4] },
  ] },
  O: { char: 'O', width: 82, strokes: [
    { d: 'M 41 4 C 18 4 10 26 10 52 C 10 78 18 100 41 100 C 64 100 72 78 72 52 C 72 26 64 4 41 4 Z', start: [41, 4] },
  ] },
  P: { char: 'P', width: 72, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 14 4 L 44 4 C 66 4 66 54 44 54 L 14 54', start: [14, 4] },
  ] },
  Q: { char: 'Q', width: 84, strokes: [
    { d: 'M 41 4 C 18 4 10 26 10 52 C 10 78 18 100 41 100 C 64 100 72 78 72 52 C 72 26 64 4 41 4 Z', start: [41, 4] },
    { d: 'M 48 76 L 74 104', start: [48, 76] },
  ] },
  R: { char: 'R', width: 74, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 14 4 L 44 4 C 66 4 66 52 44 52 L 14 52', start: [14, 4] },
    { d: 'M 40 52 L 64 100', start: [40, 52] },
  ] },
  S: { char: 'S', width: 72, strokes: [
    { d: 'M 60 20 C 56 6 42 4 30 5 C 16 7 12 18 12 28 C 12 44 26 48 40 52 C 56 57 62 64 62 78 C 62 94 48 100 34 100 C 18 100 10 92 10 80', start: [60, 20] },
  ] },
  T: { char: 'T', width: 74, strokes: [
    { d: 'M 37 4 L 37 100', start: [37, 4] },
    { d: 'M 10 4 L 64 4', start: [10, 4] },
  ] },
  U: { char: 'U', width: 78, strokes: [
    { d: 'M 14 4 L 14 70 C 14 92 26 100 39 100 C 52 100 64 92 64 70 L 64 4', start: [14, 4] },
  ] },
  V: { char: 'V', width: 78, strokes: [
    { d: 'M 10 4 L 39 100', start: [10, 4] },
    { d: 'M 68 4 L 39 100', start: [68, 4] },
  ] },
  W: { char: 'W', width: 98, strokes: [
    { d: 'M 8 4 L 26 100', start: [8, 4] },
    { d: 'M 26 100 L 49 34', start: [26, 100] },
    { d: 'M 49 34 L 72 100', start: [49, 34] },
    { d: 'M 72 100 L 90 4', start: [72, 100] },
  ] },
  X: { char: 'X', width: 74, strokes: [
    { d: 'M 12 4 L 62 100', start: [12, 4] },
    { d: 'M 62 4 L 12 100', start: [62, 4] },
  ] },
  Y: { char: 'Y', width: 76, strokes: [
    { d: 'M 10 4 L 38 52', start: [10, 4] },
    { d: 'M 66 4 L 38 52', start: [66, 4] },
    { d: 'M 38 52 L 38 100', start: [38, 52] },
  ] },
  Z: { char: 'Z', width: 72, strokes: [
    { d: 'M 12 4 L 60 4 L 12 100 L 60 100', start: [12, 4] },
  ] },
}

const LOWER: Record<string, LetterGlyph> = {
  // Single-story school-print 'a'
  a: { char: 'a', width: 66, strokes: [
    { d: 'M 52 62 C 48 52 38 50 28 50 C 14 50 10 64 10 75 C 10 88 16 100 30 100 C 42 100 50 92 52 84', start: [52, 62] },
    { d: 'M 52 50 L 52 100', start: [52, 50] },
  ] },
  // Ascender 'b'
  b: { char: 'b', width: 66, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 14 66 C 18 54 28 50 38 50 C 52 50 56 64 56 75 C 56 88 50 100 36 100 C 26 100 18 94 14 86', start: [14, 66] },
  ] },
  c: { char: 'c', width: 60, strokes: [
    { d: 'M 50 60 C 45 52 36 50 28 50 C 14 50 10 64 10 75 C 10 88 16 100 30 100 C 40 100 47 95 50 88', start: [50, 60] },
  ] },
  // Ascender 'd'
  d: { char: 'd', width: 66, strokes: [
    { d: 'M 52 62 C 48 52 38 50 28 50 C 14 50 10 64 10 75 C 10 88 16 100 30 100 C 42 100 50 92 52 84', start: [52, 62] },
    { d: 'M 52 4 L 52 100', start: [52, 4] },
  ] },
  e: { char: 'e', width: 62, strokes: [
    { d: 'M 12 74 L 52 74 C 52 58 44 50 31 50 C 16 50 10 64 10 75 C 10 88 18 100 34 100 C 43 100 49 96 52 90', start: [12, 74] },
  ] },
  f: { char: 'f', width: 52, strokes: [
    { d: 'M 42 12 C 36 4 24 4 22 18 L 22 100', start: [42, 12] },
    { d: 'M 10 50 L 38 50', start: [10, 50] },
  ] },
  // Single-story school-print 'g' with descender to y=138
  g: { char: 'g', width: 66, strokes: [
    { d: 'M 52 62 C 48 52 38 50 28 50 C 14 50 10 64 10 75 C 10 88 16 100 30 100 C 42 100 50 92 52 84', start: [52, 62] },
    { d: 'M 52 50 L 52 120 C 52 134 42 138 30 138 C 18 138 14 132 12 126', start: [52, 50] },
  ] },
  h: { char: 'h', width: 64, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 14 66 C 18 54 28 50 38 50 C 50 50 52 60 52 72 L 52 100', start: [14, 66] },
  ] },
  i: { char: 'i', width: 34, strokes: [
    { d: 'M 17 50 L 17 100', start: [17, 50] },
    { d: 'M 17 30 L 17 33', start: [17, 30] },
  ] },
  j: { char: 'j', width: 44, strokes: [
    { d: 'M 28 50 L 28 120 C 28 134 20 138 12 138 C 8 138 6 136 4 134', start: [28, 50] },
    { d: 'M 28 30 L 28 33', start: [28, 30] },
  ] },
  k: { char: 'k', width: 62, strokes: [
    { d: 'M 14 4 L 14 100', start: [14, 4] },
    { d: 'M 50 50 L 16 76', start: [50, 50] },
    { d: 'M 26 68 L 52 100', start: [26, 68] },
  ] },
  l: { char: 'l', width: 34, strokes: [
    { d: 'M 17 4 L 17 100', start: [17, 4] },
  ] },
  m: { char: 'm', width: 88, strokes: [
    { d: 'M 12 50 L 12 100', start: [12, 50] },
    { d: 'M 12 64 C 16 54 24 50 32 50 C 42 50 44 58 44 68 L 44 100', start: [12, 64] },
    { d: 'M 44 64 C 48 54 56 50 64 50 C 74 50 76 58 76 68 L 76 100', start: [44, 64] },
  ] },
  n: { char: 'n', width: 64, strokes: [
    { d: 'M 14 50 L 14 100', start: [14, 50] },
    { d: 'M 14 66 C 18 54 28 50 38 50 C 50 50 52 60 52 72 L 52 100', start: [14, 66] },
  ] },
  o: { char: 'o', width: 64, strokes: [
    { d: 'M 32 50 C 16 50 10 62 10 75 C 10 88 16 100 32 100 C 48 100 54 88 54 75 C 54 62 48 50 32 50 Z', start: [32, 50] },
  ] },
  // Descender 'p'
  p: { char: 'p', width: 66, strokes: [
    { d: 'M 14 50 L 14 138', start: [14, 50] },
    { d: 'M 14 64 C 18 54 28 50 38 50 C 52 50 56 64 56 75 C 56 88 50 100 36 100 C 26 100 18 94 14 86', start: [14, 64] },
  ] },
  // Descender 'q'
  q: { char: 'q', width: 66, strokes: [
    { d: 'M 52 62 C 48 52 38 50 28 50 C 14 50 10 64 10 75 C 10 88 16 100 30 100 C 42 100 50 92 52 84', start: [52, 62] },
    { d: 'M 52 50 L 52 138', start: [52, 50] },
  ] },
  r: { char: 'r', width: 50, strokes: [
    { d: 'M 14 50 L 14 100', start: [14, 50] },
    { d: 'M 14 66 C 18 54 28 50 40 52', start: [14, 66] },
  ] },
  s: { char: 's', width: 58, strokes: [
    { d: 'M 46 58 C 42 50 32 50 24 50 C 14 51 12 58 12 63 C 12 72 22 74 32 76 C 44 79 48 84 48 90 C 48 98 38 100 28 100 C 18 100 12 96 10 90', start: [46, 58] },
  ] },
  t: { char: 't', width: 48, strokes: [
    { d: 'M 22 14 L 22 90 C 22 98 28 100 36 100', start: [22, 14] },
    { d: 'M 10 50 L 36 50', start: [10, 50] },
  ] },
  u: { char: 'u', width: 64, strokes: [
    { d: 'M 14 50 L 14 82 C 14 96 22 100 32 100 C 42 100 50 94 52 84', start: [14, 50] },
    { d: 'M 52 50 L 52 100', start: [52, 50] },
  ] },
  v: { char: 'v', width: 62, strokes: [
    { d: 'M 10 50 L 31 100', start: [10, 50] },
    { d: 'M 52 50 L 31 100', start: [52, 50] },
  ] },
  w: { char: 'w', width: 84, strokes: [
    { d: 'M 8 50 L 22 100', start: [8, 50] },
    { d: 'M 22 100 L 42 62', start: [22, 100] },
    { d: 'M 42 62 L 62 100', start: [42, 62] },
    { d: 'M 62 100 L 76 50', start: [62, 100] },
  ] },
  x: { char: 'x', width: 60, strokes: [
    { d: 'M 12 50 L 48 100', start: [12, 50] },
    { d: 'M 48 50 L 12 100', start: [48, 50] },
  ] },
  // Descender 'y'
  y: { char: 'y', width: 62, strokes: [
    { d: 'M 12 50 L 32 100', start: [12, 50] },
    { d: 'M 52 50 L 22 138', start: [52, 50] },
  ] },
  z: { char: 'z', width: 58, strokes: [
    { d: 'M 12 50 L 46 50 L 12 100 L 46 100', start: [12, 50] },
  ] },
}

export function getLetterGlyph(char: string): LetterGlyph | undefined {
  return UPPER[char] ?? LOWER[char]
}
