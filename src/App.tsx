import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { newSeed } from './core/random'
import { createPresetId, loadPresets, savePresets } from './core/presets'
import type { PresetKind, WorksheetPreset } from './core/presets'
import { defaultArithmetic, defaultDivision, defaultMultiplication, generateArithmetic, operations } from './generators/arithmetic/generate'
import type { ArithmeticSettings, Operation, Regrouping } from './generators/arithmetic/generate'
import { defaultMissing, generateMissingNumbers } from './generators/missing/generate'
import type { MissingSettings } from './generators/missing/generate'
import { defaultNumberLine, generateNumberLines } from './generators/numberLine/generate'
import type { LabelDensity, NumberLineMode, NumberLineSettings } from './generators/numberLine/generate'
import { defaultLineArithmetic, generateLineArithmetic } from './generators/lineArithmetic/generate'
import type { JumpStyle, LineArithmeticOperation, LineArithmeticSettings, LineArithmeticTaskMode } from './generators/lineArithmetic/generate'
import { defaultDotLetter, defaultDotNumber, generateDotLetter, generateDotNumber } from './generators/dotToDot/generate'
import type { DotLetterSettings, DotNumberSettings, DotShapeChoice, LetterCase } from './generators/dotToDot/generate'
import { defaultLetterTrace, defaultNumberTrace, generateLetterTrace, generateNumberTrace } from './generators/tracing/generate'
import type { LetterTraceSettings, NumberTraceSettings, TraceCaseMode, TraceGridStyle, TraceStrokeStyle } from './generators/tracing/generate'
import { defaultHanzi, generateHanzi, hanziThemes } from './generators/hanzi/generate'
import type { HanziGridStyle, HanziSettings, HanziThemeId, HanziTraceStyle } from './generators/hanzi/generate'
import { defaultCounting, generateCounting } from './generators/counting/generate'
import type { CountingArrangement, CountingMode, CountingSettings, CountingTheme } from './generators/counting/generate'
import { defaultCompare, generateCompare } from './generators/compare/generate'
import type { CompareMode, CompareSettings } from './generators/compare/generate'
import { defaultBonds, generateBonds } from './generators/bonds/generate'
import type { BondsMissing, BondsMode, BondsSettings } from './generators/bonds/generate'
import { defaultWordSearch, generateWordSearch, wordSearchThemes } from './generators/wordSearch/generate'
import type { WordSearchCase, WordSearchSettings, WordSearchThemeId } from './generators/wordSearch/generate'
import { defaultSudoku, generateSudoku, sudokuIconThemes } from './generators/sudoku/generate'
import type { SudokuDifficulty, SudokuIconTheme, SudokuSettings, SudokuSize, SudokuSymbolMode } from './generators/sudoku/generate'
import { defaultPatterns, generatePatterns } from './generators/patterns/generate'
import type { PatternMode, PatternRule, PatternsSettings } from './generators/patterns/generate'
import { defaultMaze, generateMaze } from './generators/maze/generate'
import type { MazeSettings, MazeSize } from './generators/maze/generate'
import { defaultControl, generateControl } from './generators/control/generate'
import type { ControlMode, ControlPattern, ControlSettings, ControlStrokeStyle } from './generators/control/generate'
import { defaultCharts, defaultPaper, generateChart, generatePaper } from './generators/chartsPaper/generate'
import type { ChartsSettings, ChartType, PaperSettings, PaperType } from './generators/chartsPaper/generate'
import { defaultCalcudoku, generateCalcudoku } from './generators/calcudoku/generate'
import type { CalcudokuDifficulty, CalcudokuOps, CalcudokuSettings, CalcudokuSize } from './generators/calcudoku/generate'
import { defaultCrossSum, generateCrossSum } from './generators/crossSum/generate'
import type { CrossSumDifficulty, CrossSumDigits, CrossSumMaxSum, CrossSumSettings } from './generators/crossSum/generate'
import { defaultMatching, generateMatching } from './generators/matching/generate'
import type { MatchingMode, MatchingSettings } from './generators/matching/generate'
import { defaultRecognition, generateRecognition, recognitionThemes } from './generators/recognition/generate'
import type { RecognitionGridStyle, RecognitionMode, RecognitionSettings, RecognitionThemeId } from './generators/recognition/generate'
import { defaultFractions, generateFractions } from './generators/fractions/generate'
import type { FractionDenomRule, FractionMode, FractionShape, FractionsSettings } from './generators/fractions/generate'
import { defaultTime, generateTime } from './generators/time/generate'
import type { TimeAmPmMode, TimeMode, TimePrecision, TimeSettings } from './generators/time/generate'
import { defaultPlaceValue, generatePlaceValue } from './generators/placeValue/generate'
import type { PlaceValueDigits, PlaceValueMode, PlaceValueSettings } from './generators/placeValue/generate'
import { defaultMoney, generateMoney } from './generators/money/generate'
import type { MoneyLevel, MoneyMode, MoneySettings } from './generators/money/generate'
import { defaultSymmetry, generateSymmetry } from './generators/symmetry/generate'
import type { GridDim, MirrorAxis, SymmetryMode, SymmetrySettings } from './generators/symmetry/generate'
import { defaultPirateAdd, generatePirateAdd } from './generators/pirateAdd/generate'
import type { PirateAddSettings, PirateMode, PirateRegroup } from './generators/pirateAdd/generate'
import { defaultWordProblems, generateWordProblems } from './generators/wordProblems/generate'
import type { WordProblemLang, WordProblemRange, WordProblemsSettings, WordProblemType } from './generators/wordProblems/generate'
import { defaultGraphs, generateGraphs } from './generators/graphs/generate'
import type { GraphLang, GraphScale, GraphsSettings, GraphType } from './generators/graphs/generate'
import { defaultMeasurement, generateMeasurement } from './generators/measurement/generate'
import type { MeasurementLang, MeasurementMode, MeasurementSettings } from './generators/measurement/generate'
import { defaultCoordinates, generateCoordinates } from './generators/coordinates/generate'
import type { CoordGridSize, CoordinatesSettings, CoordLang } from './generators/coordinates/generate'
import { dotShapes } from './generators/dotToDot/shapes'
import type { DotShapeId } from './generators/dotToDot/shapes'
import {
  defaultPage,
  defaultMissingPage,
  defaultNumberLinePage,
  defaultLineArithmeticPage,
  defaultDotToDotPage,
  defaultLetterTracePage,
  defaultHanziPage,
  defaultCountingPage,
  defaultComparePage,
  defaultBondsPage,
  defaultWordSearchPage,
  defaultSudokuPage,
  defaultPatternsPage,
  defaultMazePage,
  defaultControlPage,
  defaultChartPage,
  defaultPaperPage,
  defaultCalcudokuPage,
  defaultCrossSumPage,
  defaultMatchingPage,
  defaultRecognitionPage,
  defaultFractionsPage,
  defaultTimePage,
  defaultPlaceValuePage,
  defaultMoneyPage,
  defaultSymmetryPage,
  defaultPirateAddPage,
  defaultWordProblemsPage,
  defaultGraphsPage,
  defaultMeasurementPage,
  defaultCoordinatesPage,
  layoutQuestions,
  layoutMissingNumbers,
  layoutNumberLines,
  layoutLineArithmetic,
  layoutDotToDot,
  layoutLetterTrace,
  layoutHanzi,
  layoutCounting,
  layoutCompare,
  layoutBonds,
  layoutWordSearch,
  layoutSudoku,
  layoutPatterns,
  layoutMaze,
  layoutControl,
  layoutSingleSheet,
  layoutCalcudoku,
  layoutCrossSum,
  layoutMatching,
  layoutRecognition,
  layoutFractions,
  layoutTime,
  layoutPlaceValue,
  layoutMoney,
  layoutSymmetry,
  layoutPirateAdd,
  layoutWordProblems,
  layoutGraphs,
  layoutMeasurement,
  layoutCoordinates,
} from './worksheet/layout'
import type { PageSettings } from './worksheet/layout'
import { WorksheetPage } from './worksheet/WorksheetPage'
import './App.scss'

function NumberField({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return <label className="number-field"><span>{label}</span><input type="number" min={min} max={max} step={1} value={Number.isNaN(value) ? '' : value} onChange={event => onChange(event.target.valueAsNumber)} /></label>
}

function Check({ children, checked, onChange }: { children: ReactNode; checked: boolean; onChange: (checked: boolean) => void }) {
  return <label className="check"><input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} />{children}</label>
}

type GeneratorId = Operation | 'missing' | 'number-line' | 'line-arithmetic' | 'dot-number' | 'dot-letter' | 'letter-trace' | 'number-trace' | 'hanzi' | 'recognition' | 'counting' | 'compare' | 'bonds' | 'fractions' | 'time' | 'place' | 'pirate-add' | 'money' | 'word-problems' | 'graphs' | 'measurement' | 'word-search' | 'sudoku' | 'calcudoku' | 'cross-sum' | 'symmetry' | 'coordinates' | 'patterns' | 'maze' | 'control' | 'charts' | 'paper' | 'matching'
const generators: Record<GeneratorId, { label: string; symbol: string; category: string }> = {
  addition: { ...operations.addition, category: 'Mathematics' },
  subtraction: { ...operations.subtraction, category: 'Mathematics' },
  multiplication: { ...operations.multiplication, category: 'Mathematics' },
  division: { ...operations.division, category: 'Mathematics' },
  fractions: { label: 'Fractions', symbol: '½', category: 'Mathematics' },
  time: { label: 'Time & Clock', symbol: '◷', category: 'Mathematics' },
  place: { label: 'Place Value', symbol: '100', category: 'Mathematics' },
  'pirate-add': { label: 'Symbol Place Value (X•)', symbol: 'X•', category: 'Mathematics' },
  money: { label: 'Australian Money', symbol: 'A$', category: 'Mathematics' },
  'word-problems': { label: 'Word Problems (应用题)', symbol: '文', category: 'Mathematics' },
  graphs: { label: 'Data & Graphs', symbol: '▥', category: 'Mathematics' },
  measurement: { label: 'Measurement (测量与面积)', symbol: 'cm', category: 'Mathematics' },
  missing: { label: 'Missing Numbers', symbol: '?', category: 'Mathematics' },
  counting: { label: 'Counting & Picture Maths', symbol: '★', category: 'Mathematics' },
  compare: { label: 'Number Comparison', symbol: '≷', category: 'Mathematics' },
  bonds: { label: 'Number Bonds & Ten Frames', symbol: '⚯', category: 'Mathematics' },
  'number-line': { label: 'Number Line', symbol: '↔', category: 'Mathematics' },
  'line-arithmetic': { label: 'Number Line +/-', symbol: '↷', category: 'Mathematics' },
  'number-trace': { label: 'Number Tracing', symbol: '12', category: 'Mathematics' },
  'letter-trace': { label: 'Alphabet Tracing', symbol: 'Aa', category: 'English' },
  matching: { label: 'Matching Lines', symbol: '⇄', category: 'English' },
  hanzi: { label: '汉字笔顺字帖', symbol: '木', category: 'Chinese' },
  recognition: { label: '中文识字与拼音', symbol: '拼', category: 'Chinese' },
  'word-search': { label: 'Word Search', symbol: '⊞', category: 'Puzzles' },
  sudoku: { label: 'Sudoku', symbol: '▦', category: 'Puzzles' },
  calcudoku: { label: 'Calcudoku (算术数独)', symbol: '⊞+', category: 'Puzzles' },
  'cross-sum': { label: 'Cross-Sum Grid (数格和)', symbol: '◩', category: 'Puzzles' },
  symmetry: { label: 'Symmetry & Rotations', symbol: '◪', category: 'Puzzles' },
  coordinates: { label: 'Grid & Directions (坐标方位)', symbol: 'N', category: 'Puzzles' },
  patterns: { label: 'Pattern Recognition', symbol: '◈', category: 'Puzzles' },
  maze: { label: 'Maze', symbol: '◫', category: 'Puzzles' },
  control: { label: 'Pen Control & Scissors', symbol: '✂', category: 'Puzzles' },
  'dot-number': { label: 'Number Dot to Dot', symbol: '•', category: 'Puzzles' },
  'dot-letter': { label: 'Alphabet Dot to Dot', symbol: 'A', category: 'Puzzles' },
  charts: { label: 'Reference Charts', symbol: '▤', category: 'Templates' },
  paper: { label: 'Blank Practice Paper', symbol: '田', category: 'Templates' },
}

const numberLineModeLabels: Record<NumberLineMode, string> = {
  missing: 'Missing numbers',
  locate: 'Locate number',
  neighbors: 'Before & after',
  complete: 'Complete line',
}

const lineArithmeticTaskLabels: Record<LineArithmeticTaskMode, string> = {
  'draw-jumps': 'Draw jumps & solve',
  'find-end': 'Find the end number',
  'write-equation': 'Write the equation',
  example: 'Worked example',
}

const lineArithmeticOpLabels: Record<LineArithmeticOperation, string> = {
  addition: 'Addition',
  subtraction: 'Subtraction',
  mixed: 'Addition & subtraction',
}

const alphabet = Array.from({ length: 26 }, (_, index) => String.fromCharCode(65 + index))
const shapeIds = Object.keys(dotShapes) as DotShapeId[]

function App() {
  const [tool, setTool] = useState<GeneratorId>('addition')
  const isMissing = tool === 'missing'
  const isNumberLine = tool === 'number-line'
  const isLineArithmetic = tool === 'line-arithmetic'
  const isDotNumber = tool === 'dot-number'
  const isDotLetter = tool === 'dot-letter'
  const isDotToDot = isDotNumber || isDotLetter
  const isLetterTrace = tool === 'letter-trace'
  const isNumberTrace = tool === 'number-trace'
  const isHanzi = tool === 'hanzi'
  const isCounting = tool === 'counting'
  const isCompare = tool === 'compare'
  const isBonds = tool === 'bonds'
  const isWordSearch = tool === 'word-search'
  const isSudoku = tool === 'sudoku'
  const isPatterns = tool === 'patterns'
  const isMaze = tool === 'maze'
  const isControl = tool === 'control'
  const isCharts = tool === 'charts'
  const isPaper = tool === 'paper'
  const isCalcudoku = tool === 'calcudoku'
  const isCrossSum = tool === 'cross-sum'
  const isMatching = tool === 'matching'
  const isRecognition = tool === 'recognition'
  const isFractions = tool === 'fractions'
  const isTime = tool === 'time'
  const isPlace = tool === 'place'
  const isMoney = tool === 'money'
  const isSymmetry = tool === 'symmetry'
  const isPirateAdd = tool === 'pirate-add'
  const isWordProblems = tool === 'word-problems'
  const isGraphs = tool === 'graphs'
  const isMeasurement = tool === 'measurement'
  const isCoordinates = tool === 'coordinates'
  const operation: Operation = tool === 'subtraction' || tool === 'multiplication' || tool === 'division' ? tool : 'addition'
  const [generatorSettings, setGeneratorSettings] = useState<Record<Operation, ArithmeticSettings>>({
    addition: defaultArithmetic,
    subtraction: defaultArithmetic,
    multiplication: defaultMultiplication,
    division: defaultDivision,
  })
  const settings = generatorSettings[operation]
  const generator = generators[tool]
  const [missingSettings, setMissingSettings] = useState(defaultMissing)
  const [numberLineSettings, setNumberLineSettings] = useState(defaultNumberLine)
  const [lineArithmeticSettings, setLineArithmeticSettings] = useState(defaultLineArithmetic)
  const [dotNumberSettings, setDotNumberSettings] = useState(defaultDotNumber)
  const [dotLetterSettings, setDotLetterSettings] = useState(defaultDotLetter)
  const [letterTraceSettings, setLetterTraceSettings] = useState(defaultLetterTrace)
  const [numberTraceSettings, setNumberTraceSettings] = useState(defaultNumberTrace)
  const [hanziSettings, setHanziSettings] = useState(defaultHanzi)
  const [hanziCache, setHanziCache] = useState<Record<string, string[] | null>>({})
  useEffect(() => {
    const chars = [...new Set([...hanziSettings.chars.replace(/\s+/g, '')])].filter(ch => !(ch in hanziCache))
    if (chars.length === 0) return
    let cancelled = false
    Promise.all(chars.map(async ch => {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}hanzi-data/${encodeURIComponent(ch)}.json`)
        if (!res.ok) return [ch, null] as const
        const data = await res.json() as { strokes?: string[] }
        return [ch, Array.isArray(data.strokes) ? data.strokes : null] as const
      } catch {
        return [ch, null] as const
      }
    })).then(entries => {
      if (!cancelled) setHanziCache(prev => ({ ...prev, ...Object.fromEntries(entries) }))
    })
    return () => { cancelled = true }
  }, [hanziSettings.chars, hanziCache])
  const [arithmeticPage, setArithmeticPage] = useState(defaultPage)
  const [missingPage, setMissingPage] = useState(defaultMissingPage)
  const [numberLinePage, setNumberLinePage] = useState(defaultNumberLinePage)
  const [lineArithmeticPage, setLineArithmeticPage] = useState(defaultLineArithmeticPage)
  const [dotToDotPage, setDotToDotPage] = useState(defaultDotToDotPage)
  const [letterTracePage, setLetterTracePage] = useState(defaultLetterTracePage)
  const [numberTracePage, setNumberTracePage] = useState(defaultLetterTracePage)
  const [hanziPage, setHanziPage] = useState(defaultHanziPage)
  const [countingSettings, setCountingSettings] = useState(defaultCounting)
  const [countingPage, setCountingPage] = useState(defaultCountingPage)
  const [compareSettings, setCompareSettings] = useState(defaultCompare)
  const [comparePage, setComparePage] = useState(defaultComparePage)
  const [bondsSettings, setBondsSettings] = useState(defaultBonds)
  const [bondsPage, setBondsPage] = useState(defaultBondsPage)
  const [wordSearchSettings, setWordSearchSettings] = useState(defaultWordSearch)
  const [wordSearchPage, setWordSearchPage] = useState(defaultWordSearchPage)
  const [sudokuSettings, setSudokuSettings] = useState(defaultSudoku)
  const [sudokuPage, setSudokuPage] = useState(defaultSudokuPage)
  const [patternsSettings, setPatternsSettings] = useState(defaultPatterns)
  const [patternsPage, setPatternsPage] = useState(defaultPatternsPage)
  const [mazeSettings, setMazeSettings] = useState(defaultMaze)
  const [mazePage, setMazePage] = useState(defaultMazePage)
  const [controlSettings, setControlSettings] = useState(defaultControl)
  const [controlPage, setControlPage] = useState(defaultControlPage)
  const [chartsSettings, setChartsSettings] = useState(defaultCharts)
  const [chartsPage, setChartsPage] = useState(defaultChartPage)
  const [paperSettings, setPaperSettings] = useState(defaultPaper)
  const [paperPage, setPaperPage] = useState(defaultPaperPage)
  const [calcudokuSettings, setCalcudokuSettings] = useState(defaultCalcudoku)
  const [calcudokuPage, setCalcudokuPage] = useState(defaultCalcudokuPage)
  const [crossSumSettings, setCrossSumSettings] = useState(defaultCrossSum)
  const [crossSumPage, setCrossSumPage] = useState(defaultCrossSumPage)
  const [matchingSettings, setMatchingSettings] = useState(defaultMatching)
  const [matchingPage, setMatchingPage] = useState(defaultMatchingPage)
  const [recognitionSettings, setRecognitionSettings] = useState(defaultRecognition)
  const [recognitionPage, setRecognitionPage] = useState(defaultRecognitionPage)
  const [fractionsSettings, setFractionsSettings] = useState(defaultFractions)
  const [fractionsPage, setFractionsPage] = useState(defaultFractionsPage)
  const [timeSettings, setTimeSettings] = useState(defaultTime)
  const [timePage, setTimePage] = useState(defaultTimePage)
  const [placeSettings, setPlaceSettings] = useState(defaultPlaceValue)
  const [placePage, setPlacePage] = useState(defaultPlaceValuePage)
  const [moneySettings, setMoneySettings] = useState(defaultMoney)
  const [moneyPage, setMoneyPage] = useState(defaultMoneyPage)
  const [symmetrySettings, setSymmetrySettings] = useState(defaultSymmetry)
  const [symmetryPage, setSymmetryPage] = useState(defaultSymmetryPage)
  const [pirateAddSettings, setPirateAddSettings] = useState(defaultPirateAdd)
  const [pirateAddPage, setPirateAddPage] = useState(defaultPirateAddPage)
  const [wordProblemsSettings, setWordProblemsSettings] = useState(defaultWordProblems)
  const [wordProblemsPage, setWordProblemsPage] = useState(defaultWordProblemsPage)
  const [graphsSettings, setGraphsSettings] = useState(defaultGraphs)
  const [graphsPage, setGraphsPage] = useState(defaultGraphsPage)
  const [measurementSettings, setMeasurementSettings] = useState(defaultMeasurement)
  const [measurementPage, setMeasurementPage] = useState(defaultMeasurementPage)
  const [coordinatesSettings, setCoordinatesSettings] = useState(defaultCoordinates)
  const [coordinatesPage, setCoordinatesPage] = useState(defaultCoordinatesPage)
  const page = isMissing ? missingPage : isNumberLine ? numberLinePage : isLineArithmetic ? lineArithmeticPage : isDotToDot ? dotToDotPage : isLetterTrace ? letterTracePage : isNumberTrace ? numberTracePage : isHanzi ? hanziPage : isCounting ? countingPage : isCompare ? comparePage : isBonds ? bondsPage : isWordSearch ? wordSearchPage : isSudoku ? sudokuPage : isPatterns ? patternsPage : isMaze ? mazePage : isControl ? controlPage : isCharts ? chartsPage : isPaper ? paperPage : isCalcudoku ? calcudokuPage : isCrossSum ? crossSumPage : isMatching ? matchingPage : isRecognition ? recognitionPage : isFractions ? fractionsPage : isTime ? timePage : isPlace ? placePage : isMoney ? moneyPage : isSymmetry ? symmetryPage : isPirateAdd ? pirateAddPage : isWordProblems ? wordProblemsPage : isGraphs ? graphsPage : isMeasurement ? measurementPage : isCoordinates ? coordinatesPage : arithmeticPage
  const setPage = isMissing ? setMissingPage : isNumberLine ? setNumberLinePage : isLineArithmetic ? setLineArithmeticPage : isDotToDot ? setDotToDotPage : isLetterTrace ? setLetterTracePage : isNumberTrace ? setNumberTracePage : isHanzi ? setHanziPage : isCounting ? setCountingPage : isCompare ? setComparePage : isBonds ? setBondsPage : isWordSearch ? setWordSearchPage : isSudoku ? setSudokuPage : isPatterns ? setPatternsPage : isMaze ? setMazePage : isControl ? setControlPage : isCharts ? setChartsPage : isPaper ? setPaperPage : isCalcudoku ? setCalcudokuPage : isCrossSum ? setCrossSumPage : isMatching ? setMatchingPage : isRecognition ? setRecognitionPage : isFractions ? setFractionsPage : isTime ? setTimePage : isPlace ? setPlacePage : isMoney ? setMoneyPage : isSymmetry ? setSymmetryPage : isPirateAdd ? setPirateAddPage : isWordProblems ? setWordProblemsPage : isGraphs ? setGraphsPage : isMeasurement ? setMeasurementPage : isCoordinates ? setCoordinatesPage : setArithmeticPage
  const [seeds, setSeeds] = useState<Record<GeneratorId, number>>(() => ({
    addition: newSeed(),
    subtraction: newSeed(),
    multiplication: newSeed(),
    division: newSeed(),
    fractions: newSeed(),
    time: newSeed(),
    place: newSeed(),
    'pirate-add': newSeed(),
    money: newSeed(),
    'word-problems': newSeed(),
    graphs: newSeed(),
    measurement: newSeed(),
    missing: newSeed(),
    counting: newSeed(),
    compare: newSeed(),
    bonds: newSeed(),
    'number-line': newSeed(),
    'line-arithmetic': newSeed(),
    'number-trace': newSeed(),
    'letter-trace': newSeed(),
    matching: newSeed(),
    hanzi: newSeed(),
    recognition: newSeed(),
    'word-search': newSeed(),
    sudoku: newSeed(),
    calcudoku: newSeed(),
    'cross-sum': newSeed(),
    symmetry: newSeed(),
    coordinates: newSeed(),
    patterns: newSeed(),
    maze: newSeed(),
    control: newSeed(),
    charts: newSeed(),
    paper: newSeed(),
    'dot-number': newSeed(),
    'dot-letter': newSeed(),
  }))
  const seed = seeds[tool]
  const regenerate = () => setSeeds(previous => {
    const next = newSeed()
    return { ...previous, [tool]: next === previous[tool] ? (next + 1) >>> 0 : next }
  })
  const [viewAnswers, setViewAnswers] = useState(false)
  const [printMode, setPrintMode] = useState<'worksheet' | 'both' | 'answers'>('worksheet')
  const [packDays, setPackDays] = useState<1 | 3 | 5 | 7 | 10>(1)
  const [zoom, setZoom] = useState(0.75)
  const [search, setSearch] = useState('')
  const [customTitles, setCustomTitles] = useState<Partial<Record<GeneratorId, string>>>({})
  const [presets, setPresets] = useState<WorksheetPreset[]>(() => loadPresets())
  const [presetName, setPresetName] = useState('')
  const [presetKind, setPresetKind] = useState<PresetKind>('template')
  const arithmeticResult = generateArithmetic(operation, settings, seed)
  const missingResult = generateMissingNumbers(missingSettings, seed)
  const numberLineResult = generateNumberLines(numberLineSettings, seed)
  const lineArithmeticResult = generateLineArithmetic(lineArithmeticSettings, seed)
  const dotNumberResult = generateDotNumber(dotNumberSettings, seed)
  const dotLetterResult = generateDotLetter(dotLetterSettings, seed)
  const letterTraceResult = generateLetterTrace(letterTraceSettings)
  const numberTraceResult = generateNumberTrace(numberTraceSettings)
  const hanziResult = generateHanzi(hanziSettings, hanziCache)
  const countingResult = generateCounting(countingSettings, seed)
  const compareResult = generateCompare(compareSettings, seed)
  const bondsResult = generateBonds(bondsSettings, seed)
  const wordSearchResult = generateWordSearch(wordSearchSettings, seed)
  const sudokuResult = generateSudoku(sudokuSettings, seed)
  const patternsResult = generatePatterns(patternsSettings, seed)
  const mazeResult = generateMaze(mazeSettings, seed)
  const controlResult = generateControl(controlSettings)
  const chartsResult = generateChart(chartsSettings)
  const paperResult = generatePaper(paperSettings, paperPage.margin, paperPage.showTitle || paperPage.showName || paperPage.showDate)
  const calcudokuResult = generateCalcudoku(calcudokuSettings, seed)
  const crossSumResult = generateCrossSum(crossSumSettings, seed)
  const matchingResult = generateMatching(matchingSettings, seed)
  const recognitionResult = generateRecognition(recognitionSettings, seed)
  const fractionsResult = generateFractions(fractionsSettings, seed)
  const timeResult = generateTime(timeSettings, seed)
  const placeResult = generatePlaceValue(placeSettings, seed)
  const moneyResult = generateMoney(moneySettings, seed)
  const symmetryResult = generateSymmetry(symmetrySettings, seed)
  const pirateAddResult = generatePirateAdd(pirateAddSettings, seed)
  const wordProblemsResult = generateWordProblems(wordProblemsSettings, seed)
  const graphsResult = generateGraphs(graphsSettings, seed)
  const measurementResult = generateMeasurement(measurementSettings, seed)
  const coordinatesResult = generateCoordinates(coordinatesSettings, seed)
  const result = isMissing
    ? missingResult
    : isNumberLine
      ? numberLineResult
      : isLineArithmetic
        ? lineArithmeticResult
        : isDotNumber
          ? dotNumberResult
          : isDotLetter
            ? dotLetterResult
            : isLetterTrace
              ? letterTraceResult
              : isNumberTrace
                ? numberTraceResult
                : isHanzi
                  ? hanziResult
                  : isCounting
                    ? countingResult
                    : isCompare
                      ? compareResult
                      : isBonds
                        ? bondsResult
                        : isWordSearch
                          ? wordSearchResult
                          : isSudoku
                            ? sudokuResult
                            : isPatterns
                              ? patternsResult
                              : isMaze
                                ? mazeResult
                                : isControl
                                  ? controlResult
                                  : isCharts
                                    ? chartsResult
                                    : isPaper
                                      ? paperResult
                                      : isCalcudoku
                                        ? calcudokuResult
                                        : isCrossSum
                                          ? crossSumResult
                                          : isMatching
                                            ? matchingResult
                                            : isRecognition
                                              ? recognitionResult
                                              : isFractions
                                                ? fractionsResult
                                                : isTime
                                                  ? timeResult
                                                  : isPlace
                                                    ? placeResult
                                                    : isMoney
                                                      ? moneyResult
                                                      : isSymmetry
                                                        ? symmetryResult
                                                        : isPirateAdd
                                                          ? pirateAddResult
                                                          : isWordProblems
                                                            ? wordProblemsResult
                                                            : isGraphs
                                                              ? graphsResult
                                                              : isMeasurement
                                                                ? measurementResult
                                                                : isCoordinates
                                                                  ? coordinatesResult
                                                                  : arithmeticResult
  const layout = isMissing
    ? layoutMissingNumbers(missingResult.questions, page, missingSettings.cellsPerPage)
    : isNumberLine
      ? layoutNumberLines(numberLineResult.questions, page)
      : isLineArithmetic
        ? layoutLineArithmetic(lineArithmeticResult.questions, page)
        : isDotNumber
          ? layoutDotToDot(dotNumberResult.questions, page)
          : isDotLetter
            ? layoutDotToDot(dotLetterResult.questions, page)
            : isLetterTrace
              ? layoutLetterTrace(letterTraceResult.questions, page, letterTraceSettings.groupsPerPage)
              : isNumberTrace
                ? layoutLetterTrace(numberTraceResult.questions, page, numberTraceSettings.groupsPerPage)
                : isHanzi
                  ? layoutHanzi(hanziResult.questions, page, hanziSettings.charsPerPage)
                  : isCounting
                    ? layoutCounting(countingResult.questions, page)
                    : isCompare
                      ? layoutCompare(compareResult.questions, page)
                      : isBonds
                        ? layoutBonds(bondsResult.questions, page)
                        : isWordSearch
                          ? layoutWordSearch(wordSearchResult.questions, page)
                          : isSudoku
                            ? layoutSudoku(sudokuResult.questions, page)
                            : isPatterns
                              ? layoutPatterns(patternsResult.questions, page)
                              : isMaze
                                ? layoutMaze(mazeResult.questions, page)
                                : isControl
                                  ? layoutControl(controlResult.questions, page)
                                  : isCharts
                                    ? layoutSingleSheet(chartsResult.questions, page)
                                    : isPaper
                                      ? layoutSingleSheet(paperResult.questions, page)
                                      : isCalcudoku
                                        ? layoutCalcudoku(calcudokuResult.questions, page)
                                        : isCrossSum
                                          ? layoutCrossSum(crossSumResult.questions, page)
                                          : isMatching
                                            ? layoutMatching(matchingResult.questions, page)
                                            : isRecognition
                                              ? layoutRecognition(recognitionResult.questions, page)
                                              : isFractions
                                                ? layoutFractions(fractionsResult.questions, page)
                                                : isTime
                                                  ? layoutTime(timeResult.questions, page)
                                                  : isPlace
                                                    ? layoutPlaceValue(placeResult.questions, page)
                                                    : isMoney
                                                      ? layoutMoney(moneyResult.questions, page)
                                                      : isSymmetry
                                                        ? layoutSymmetry(symmetryResult.questions, page)
                                                        : isPirateAdd
                                                          ? layoutPirateAdd(pirateAddResult.questions, page)
                                                          : isWordProblems
                                                            ? layoutWordProblems(wordProblemsResult.questions, page)
                                                            : isGraphs
                                                              ? layoutGraphs(graphsResult.questions, page)
                                                              : isMeasurement
                                                                ? layoutMeasurement(measurementResult.questions, page)
                                                                : isCoordinates
                                                                  ? layoutCoordinates(coordinatesResult.questions, page)
                                                                  : layoutQuestions(arithmeticResult.questions, page)
  const error = result.error || layout.error
  const missingColumns = (isMissing || isCounting || isCompare || isBonds || isSudoku || isCalcudoku || isCrossSum || isFractions || isTime || isPlace || isMoney || isSymmetry || isPirateAdd || isWordProblems || isGraphs || isMeasurement || isCoordinates) && 'columns' in layout ? layout.columns : undefined
  const missingFontSize = isMissing && 'fontSize' in layout ? layout.fontSize : undefined
  const hanziBoxSize = isHanzi && 'boxSizeMm' in layout ? layout.boxSizeMm : undefined
  const rangeMinimum = settings.allowNegative ? -100 : 0
  const numberLineMin = numberLineSettings.allowNegative ? -100 : 0
  const within = operation === 'addition' ? settings.answerMax : settings.operandMax
  const arithmeticTitle = settings.operandMin >= 0 && settings.answerMin === 0 && Number.isFinite(within) ? `${generator.label} within ${within}` : `${generator.label} practice`
  const sequenceTitle = missingSettings.end < missingSettings.start ? `Missing Numbers · Count back by ${missingSettings.step}` : missingSettings.step === 1 ? 'Missing Numbers' : `Missing Numbers · Count by ${missingSettings.step}`
  const numberLineTitle = `Number Line · ${numberLineModeLabels[numberLineSettings.mode]}`
  const lineArithmeticTitle = `Number Line ${lineArithmeticOpLabels[lineArithmeticSettings.operation]}`
  const dotNumberTitle = `Dot to Dot · ${dotNumberSettings.start} to ${dotNumberSettings.end}`
  const dotLetterTitle = `Dot to Dot · ${dotLetterSettings.letterCase === 'lower' ? dotLetterSettings.startLetter.toLowerCase() : dotLetterSettings.startLetter} to ${dotLetterSettings.letterCase === 'lower' ? dotLetterSettings.endLetter.toLowerCase() : dotLetterSettings.endLetter}`
  const letterTraceTitle = `Alphabet Tracing · ${letterTraceSettings.startLetter}${letterTraceSettings.startLetter === letterTraceSettings.endLetter ? '' : `–${letterTraceSettings.endLetter}`}`
  const numberTraceTitle = `Number Tracing · ${numberTraceSettings.start}${numberTraceSettings.start === numberTraceSettings.end ? '' : `–${numberTraceSettings.end}`}`
  const hanziTitle = `汉字笔顺字帖 · ${hanziSettings.chars.replace(/\s+/g, '').slice(0, 8)}`
  const countingTitle = countingSettings.mode === 'picture-add' ? 'Picture Addition' : countingSettings.mode === 'count-circle' ? 'Count & Circle' : 'Count & Write'
  const compareTitle = compareSettings.mode === 'symbols' ? 'Compare Numbers (<, >, =)' : compareSettings.mode === 'order-asc' ? 'Order: Smallest to Largest' : 'Order: Largest to Smallest'
  const bondsTitle = bondsSettings.mode === 'ten-frames' ? 'Ten Frames · Make 10' : `Number Bonds ${bondsSettings.fixedTarget ? `to ${bondsSettings.target}` : `within ${bondsSettings.target}`}`
  const wordSearchTitle = `Word Search · ${wordSearchSettings.gridSize}×${wordSearchSettings.gridSize}`
  const sudokuTitle = `Sudoku · ${sudokuSettings.size}×${sudokuSettings.size}`
  const patternsTitle = patternsSettings.mode === 'numbers' ? 'Number Patterns' : 'Complete the Pattern'
  const mazeTitle = `Maze · ${mazeSettings.size}×${mazeSettings.size}`
  const controlTitle = controlSettings.mode === 'scissor-cut' ? 'Scissor Cutting Practice' : 'Pen Control Practice'
  const chartsTitle = chartsSettings.chartType === 'hundred-chart' ? `Number Chart · 1–${chartsSettings.maxNumber}` : chartsSettings.chartType === 'multiplication' ? `Multiplication Chart · 1–${chartsSettings.multMax}` : 'Alphabet Chart'
  const paperTitle = paperSettings.paperType === 'tianzige' ? '空白田字格' : paperSettings.paperType === 'mizige' ? '空白米字格' : paperSettings.paperType === 'four-line' ? 'Four-Line Handwriting Paper' : `Graph Paper (${paperSettings.cellMm} mm)`
  const calcudokuTitle = `Calcudoku · ${calcudokuSettings.size}×${calcudokuSettings.size}`
  const crossSumTitle = `Cross-Sum Grid · Use 1–${crossSumSettings.digitMax}`
  const matchingTitle = matchingSettings.mode === 'case' ? 'Match Upper & Lowercase' : matchingSettings.mode === 'picture-word' ? 'Match Picture & Word' : matchingSettings.mode === 'count-number' ? 'Match Count & Number' : 'Match Addition & Answer'
  const recognitionTitle = recognitionSettings.mode === 'pinyin-to-hanzi' ? '看拼音写汉字' : recognitionSettings.mode === 'hanzi-pinyin-match' ? '汉字拼音连线' : '看图识字连线'
  const fractionsTitle = fractionsSettings.mode === 'identify' ? 'Read the Fractions' : fractionsSettings.mode === 'compare' ? 'Compare Fractions (<, >, =)' : 'Fraction Addition & Subtraction'
  const timeTitle = timeSettings.mode === 'read' ? 'Tell the Time' : 'Draw the Clock Hands'
  const placeTitle = placeSettings.mode === 'blocks' ? 'Place Value · Base-10 Blocks' : placeSettings.mode === 'expand' ? 'Place Value · Expanded Form' : 'Place Value · Build the Number'
  const moneyTitle = moneySettings.mode === 'count' ? 'Australian Money · Count the Amount' : 'Australian Money · Calculate Change'
  const symmetryTitle = symmetrySettings.mode === 'reflect-grid' ? 'Shapes · Mirror Reflections (Flips)' : 'Shapes · Dot-Grid Rotations (Spins)'
  const pirateAddTitle = pirateAddSettings.mode === 'add' ? 'Place Value · Symbol Addition (Pirate Numbers)' : 'Place Value · Read Symbol Numbers'
  const wordProblemsTitle = wordProblemsSettings.lang === 'zh' ? '数学应用题' : 'Maths Word Problems'
  const graphsTitle = graphsSettings.lang === 'zh'
    ? (graphsSettings.chartType === 'bar' ? '统计图表 · 柱状图' : '统计图表 · 象形统计图')
    : (graphsSettings.chartType === 'bar' ? 'Data & Graphs · Column Graph' : 'Data & Graphs · Picture Graph')
  const measurementTitle = measurementSettings.lang === 'zh'
    ? (measurementSettings.mode === 'ruler' ? '长度测量 · 读直尺' : '方格纸 · 面积与周长')
    : (measurementSettings.mode === 'ruler' ? 'Measurement · Read the Ruler' : 'Measurement · Area & Perimeter')
  const coordinatesTitle = coordinatesSettings.lang === 'zh' ? '网格坐标与东南西北方位' : 'Grid Coordinates & Compass Directions'
  const worksheetTitle = customTitles[tool] ?? (
    isMissing ? sequenceTitle
      : isNumberLine ? numberLineTitle
        : isLineArithmetic ? lineArithmeticTitle
          : isDotNumber ? dotNumberTitle
            : isDotLetter ? dotLetterTitle
              : isLetterTrace ? letterTraceTitle
                : isNumberTrace ? numberTraceTitle
                  : isHanzi ? hanziTitle
                    : isCounting ? countingTitle
                      : isCompare ? compareTitle
                        : isBonds ? bondsTitle
                          : isWordSearch ? wordSearchTitle
                            : isSudoku ? sudokuTitle
                              : isPatterns ? patternsTitle
                                : isMaze ? mazeTitle
                                  : isControl ? controlTitle
                                    : isCharts ? chartsTitle
                                      : isPaper ? paperTitle
                                        : isCalcudoku ? calcudokuTitle
                                          : isCrossSum ? crossSumTitle
                                            : isMatching ? matchingTitle
                                              : isRecognition ? recognitionTitle
                                                : isFractions ? fractionsTitle
                                                  : isTime ? timeTitle
                                                    : isPlace ? placeTitle
                                                      : isMoney ? moneyTitle
                                                        : isSymmetry ? symmetryTitle
                                                          : isPirateAdd ? pirateAddTitle
                                                            : isWordProblems ? wordProblemsTitle
                                                              : isGraphs ? graphsTitle
                                                                : isMeasurement ? measurementTitle
                                                                  : isCoordinates ? coordinatesTitle
                                                                    : arithmeticTitle
  )
  const updateMissing = <K extends keyof MissingSettings>(key: K, value: MissingSettings[K]) => setMissingSettings(previous => ({ ...previous, [key]: value }))
  const updateNumberLine = <K extends keyof NumberLineSettings>(key: K, value: NumberLineSettings[K]) => setNumberLineSettings(previous => ({ ...previous, [key]: value }))
  const updateLineArithmetic = <K extends keyof LineArithmeticSettings>(key: K, value: LineArithmeticSettings[K]) => setLineArithmeticSettings(previous => ({ ...previous, [key]: value }))
  const updateDotNumber = <K extends keyof DotNumberSettings>(key: K, value: DotNumberSettings[K]) => setDotNumberSettings(previous => ({ ...previous, [key]: value }))
  const updateDotLetter = <K extends keyof DotLetterSettings>(key: K, value: DotLetterSettings[K]) => setDotLetterSettings(previous => ({ ...previous, [key]: value }))
  const updateLetterTrace = <K extends keyof LetterTraceSettings>(key: K, value: LetterTraceSettings[K]) => setLetterTraceSettings(previous => ({ ...previous, [key]: value }))
  const updateNumberTrace = <K extends keyof NumberTraceSettings>(key: K, value: NumberTraceSettings[K]) => setNumberTraceSettings(previous => ({ ...previous, [key]: value }))
  const updateHanzi = <K extends keyof HanziSettings>(key: K, value: HanziSettings[K]) => setHanziSettings(previous => ({ ...previous, [key]: value }))
  const updateCounting = <K extends keyof CountingSettings>(key: K, value: CountingSettings[K]) => setCountingSettings(previous => ({ ...previous, [key]: value }))
  const updateCompare = <K extends keyof CompareSettings>(key: K, value: CompareSettings[K]) => setCompareSettings(previous => ({ ...previous, [key]: value }))
  const updateBonds = <K extends keyof BondsSettings>(key: K, value: BondsSettings[K]) => setBondsSettings(previous => ({ ...previous, [key]: value }))
  const updateWordSearch = <K extends keyof WordSearchSettings>(key: K, value: WordSearchSettings[K]) => setWordSearchSettings(previous => ({ ...previous, [key]: value }))
  const updateSudoku = <K extends keyof SudokuSettings>(key: K, value: SudokuSettings[K]) => setSudokuSettings(previous => ({ ...previous, [key]: value }))
  const updatePatterns = <K extends keyof PatternsSettings>(key: K, value: PatternsSettings[K]) => setPatternsSettings(previous => ({ ...previous, [key]: value }))
  const updateMaze = <K extends keyof MazeSettings>(key: K, value: MazeSettings[K]) => setMazeSettings(previous => ({ ...previous, [key]: value }))
  const updateControl = <K extends keyof ControlSettings>(key: K, value: ControlSettings[K]) => setControlSettings(previous => ({ ...previous, [key]: value }))
  const updateCharts = <K extends keyof ChartsSettings>(key: K, value: ChartsSettings[K]) => setChartsSettings(previous => ({ ...previous, [key]: value }))
  const updatePaper = <K extends keyof PaperSettings>(key: K, value: PaperSettings[K]) => setPaperSettings(previous => ({ ...previous, [key]: value }))
  const updateCalcudoku = <K extends keyof CalcudokuSettings>(key: K, value: CalcudokuSettings[K]) => setCalcudokuSettings(previous => ({ ...previous, [key]: value }))
  const updateCrossSum = <K extends keyof CrossSumSettings>(key: K, value: CrossSumSettings[K]) => setCrossSumSettings(previous => ({ ...previous, [key]: value }))
  const updateMatching = <K extends keyof MatchingSettings>(key: K, value: MatchingSettings[K]) => setMatchingSettings(previous => ({ ...previous, [key]: value }))
  const updateRecognition = <K extends keyof RecognitionSettings>(key: K, value: RecognitionSettings[K]) => setRecognitionSettings(previous => ({ ...previous, [key]: value }))
  const updateFractions = <K extends keyof FractionsSettings>(key: K, value: FractionsSettings[K]) => setFractionsSettings(previous => ({ ...previous, [key]: value }))
  const updateTime = <K extends keyof TimeSettings>(key: K, value: TimeSettings[K]) => setTimeSettings(previous => ({ ...previous, [key]: value }))
  const updatePlace = <K extends keyof PlaceValueSettings>(key: K, value: PlaceValueSettings[K]) => setPlaceSettings(previous => ({ ...previous, [key]: value }))
  const updateMoney = <K extends keyof MoneySettings>(key: K, value: MoneySettings[K]) => setMoneySettings(previous => ({ ...previous, [key]: value }))
  const updateSymmetry = <K extends keyof SymmetrySettings>(key: K, value: SymmetrySettings[K]) => setSymmetrySettings(previous => ({ ...previous, [key]: value }))
  const updatePirateAdd = <K extends keyof PirateAddSettings>(key: K, value: PirateAddSettings[K]) => setPirateAddSettings(previous => ({ ...previous, [key]: value }))
  const updateWordProblems = <K extends keyof WordProblemsSettings>(key: K, value: WordProblemsSettings[K]) => setWordProblemsSettings(previous => ({ ...previous, [key]: value }))
  const updateGraphs = <K extends keyof GraphsSettings>(key: K, value: GraphsSettings[K]) => setGraphsSettings(previous => ({ ...previous, [key]: value }))
  const updateMeasurement = <K extends keyof MeasurementSettings>(key: K, value: MeasurementSettings[K]) => setMeasurementSettings(previous => ({ ...previous, [key]: value }))
  const updateCoordinates = <K extends keyof CoordinatesSettings>(key: K, value: CoordinatesSettings[K]) => setCoordinatesSettings(previous => ({ ...previous, [key]: value }))
  const updateSetting = <K extends keyof ArithmeticSettings>(key: K, value: ArithmeticSettings[K]) => setGeneratorSettings(previous => ({ ...previous, [operation]: { ...previous[operation], [key]: value } }))
  const updatePage = <K extends keyof PageSettings>(key: K, value: PageSettings[K]) => setPage(previous => ({ ...previous, [key]: value }))
  const reset = () => {
    if (isMissing) { setMissingSettings(defaultMissing); setPage(defaultMissingPage) }
    else if (isNumberLine) { setNumberLineSettings(defaultNumberLine); setPage(defaultNumberLinePage) }
    else if (isLineArithmetic) { setLineArithmeticSettings(defaultLineArithmetic); setPage(defaultLineArithmeticPage) }
    else if (isDotNumber) { setDotNumberSettings(defaultDotNumber); setPage(defaultDotToDotPage) }
    else if (isDotLetter) { setDotLetterSettings(defaultDotLetter); setPage(defaultDotToDotPage) }
    else if (isLetterTrace) { setLetterTraceSettings(defaultLetterTrace); setPage(defaultLetterTracePage) }
    else if (isNumberTrace) { setNumberTraceSettings(defaultNumberTrace); setPage(defaultLetterTracePage) }
    else if (isHanzi) { setHanziSettings(defaultHanzi); setPage(defaultHanziPage) }
    else if (isCounting) { setCountingSettings(defaultCounting); setPage(defaultCountingPage) }
    else if (isCompare) { setCompareSettings(defaultCompare); setPage(defaultComparePage) }
    else if (isBonds) { setBondsSettings(defaultBonds); setPage(defaultBondsPage) }
    else if (isWordSearch) { setWordSearchSettings(defaultWordSearch); setPage(defaultWordSearchPage) }
    else if (isSudoku) { setSudokuSettings(defaultSudoku); setPage(defaultSudokuPage) }
    else if (isPatterns) { setPatternsSettings(defaultPatterns); setPage(defaultPatternsPage) }
    else if (isMaze) { setMazeSettings(defaultMaze); setPage(defaultMazePage) }
    else if (isControl) { setControlSettings(defaultControl); setPage(defaultControlPage) }
    else if (isCharts) { setChartsSettings(defaultCharts); setPage(defaultChartPage) }
    else if (isPaper) { setPaperSettings(defaultPaper); setPage(defaultPaperPage) }
    else if (isCalcudoku) { setCalcudokuSettings(defaultCalcudoku); setPage(defaultCalcudokuPage) }
    else if (isCrossSum) { setCrossSumSettings(defaultCrossSum); setPage(defaultCrossSumPage) }
    else if (isMatching) { setMatchingSettings(defaultMatching); setPage(defaultMatchingPage) }
    else if (isRecognition) { setRecognitionSettings(defaultRecognition); setPage(defaultRecognitionPage) }
    else if (isFractions) { setFractionsSettings(defaultFractions); setPage(defaultFractionsPage) }
    else if (isTime) { setTimeSettings(defaultTime); setPage(defaultTimePage) }
    else if (isPlace) { setPlaceSettings(defaultPlaceValue); setPage(defaultPlaceValuePage) }
    else if (isMoney) { setMoneySettings(defaultMoney); setPage(defaultMoneyPage) }
    else if (isSymmetry) { setSymmetrySettings(defaultSymmetry); setPage(defaultSymmetryPage) }
    else if (isPirateAdd) { setPirateAddSettings(defaultPirateAdd); setPage(defaultPirateAddPage) }
    else if (isWordProblems) { setWordProblemsSettings(defaultWordProblems); setPage(defaultWordProblemsPage) }
    else if (isGraphs) { setGraphsSettings(defaultGraphs); setPage(defaultGraphsPage) }
    else if (isMeasurement) { setMeasurementSettings(defaultMeasurement); setPage(defaultMeasurementPage) }
    else if (isCoordinates) { setCoordinatesSettings(defaultCoordinates); setPage(defaultCoordinatesPage) }
    else {
      const defaultOpSettings = operation === 'multiplication' ? defaultMultiplication : operation === 'division' ? defaultDivision : defaultArithmetic
      setGeneratorSettings(previous => ({ ...previous, [operation]: defaultOpSettings }))
      setPage(defaultPage)
    }
    setCustomTitles(previous => ({ ...previous, [tool]: undefined }))
    regenerate()
  }
  const print = async () => { await document.fonts.ready; window.print() }
  const currentToolSettings = () => {
    if (isMissing) return missingSettings
    if (isNumberLine) return numberLineSettings
    if (isLineArithmetic) return lineArithmeticSettings
    if (isDotNumber) return dotNumberSettings
    if (isDotLetter) return dotLetterSettings
    if (isLetterTrace) return letterTraceSettings
    if (isNumberTrace) return numberTraceSettings
    if (isHanzi) return hanziSettings
    if (isCounting) return countingSettings
    if (isCompare) return compareSettings
    if (isBonds) return bondsSettings
    if (isWordSearch) return wordSearchSettings
    if (isSudoku) return sudokuSettings
    if (isPatterns) return patternsSettings
    if (isMaze) return mazeSettings
    if (isControl) return controlSettings
    if (isCharts) return chartsSettings
    if (isPaper) return paperSettings
    if (isCalcudoku) return calcudokuSettings
    if (isCrossSum) return crossSumSettings
    if (isMatching) return matchingSettings
    if (isRecognition) return recognitionSettings
    if (isFractions) return fractionsSettings
    if (isTime) return timeSettings
    if (isPlace) return placeSettings
    if (isMoney) return moneySettings
    if (isSymmetry) return symmetrySettings
    if (isPirateAdd) return pirateAddSettings
    if (isWordProblems) return wordProblemsSettings
    if (isGraphs) return graphsSettings
    if (isMeasurement) return measurementSettings
    if (isCoordinates) return coordinatesSettings
    return settings
  }
  const handleSavePreset = () => {
    const name = (presetName.trim() || worksheetTitle).slice(0, 50)
    const entry: WorksheetPreset = {
      id: createPresetId(),
      name,
      tool,
      kind: presetKind,
      settings: currentToolSettings(),
      page: { ...page },
      customTitle: customTitles[tool],
      seed: presetKind === 'exact' ? seed : undefined,
      createdAt: Date.now(),
    }
    const next = [entry, ...presets]
    setPresets(next)
    savePresets(next)
    setPresetName('')
  }
  const handleLoadPreset = (preset: WorksheetPreset) => {
    const targetTool = preset.tool as GeneratorId
    if (!(targetTool in generators)) return
    setTool(targetTool)
    if (targetTool === 'missing') {
      setMissingSettings(preset.settings as MissingSettings)
      setMissingPage(preset.page)
    } else if (targetTool === 'number-line') {
      setNumberLineSettings(preset.settings as NumberLineSettings)
      setNumberLinePage(preset.page)
    } else if (targetTool === 'line-arithmetic') {
      setLineArithmeticSettings(preset.settings as LineArithmeticSettings)
      setLineArithmeticPage(preset.page)
    } else if (targetTool === 'dot-number') {
      setDotNumberSettings(preset.settings as DotNumberSettings)
      setDotToDotPage(preset.page)
    } else if (targetTool === 'dot-letter') {
      setDotLetterSettings(preset.settings as DotLetterSettings)
      setDotToDotPage(preset.page)
    } else if (targetTool === 'letter-trace') {
      setLetterTraceSettings(preset.settings as LetterTraceSettings)
      setLetterTracePage(preset.page)
    } else if (targetTool === 'number-trace') {
      setNumberTraceSettings(preset.settings as NumberTraceSettings)
      setNumberTracePage(preset.page)
    } else if (targetTool === 'hanzi') {
      setHanziSettings(preset.settings as HanziSettings)
      setHanziPage(preset.page)
    } else if (targetTool === 'counting') {
      setCountingSettings(preset.settings as CountingSettings)
      setCountingPage(preset.page)
    } else if (targetTool === 'compare') {
      setCompareSettings(preset.settings as CompareSettings)
      setComparePage(preset.page)
    } else if (targetTool === 'bonds') {
      setBondsSettings(preset.settings as BondsSettings)
      setBondsPage(preset.page)
    } else if (targetTool === 'word-search') {
      setWordSearchSettings(preset.settings as WordSearchSettings)
      setWordSearchPage(preset.page)
    } else if (targetTool === 'sudoku') {
      setSudokuSettings(preset.settings as SudokuSettings)
      setSudokuPage(preset.page)
    } else if (targetTool === 'patterns') {
      setPatternsSettings(preset.settings as PatternsSettings)
      setPatternsPage(preset.page)
    } else if (targetTool === 'maze') {
      setMazeSettings(preset.settings as MazeSettings)
      setMazePage(preset.page)
    } else if (targetTool === 'control') {
      setControlSettings(preset.settings as ControlSettings)
      setControlPage(preset.page)
    } else if (targetTool === 'charts') {
      setChartsSettings(preset.settings as ChartsSettings)
      setChartsPage(preset.page)
    } else if (targetTool === 'paper') {
      setPaperSettings(preset.settings as PaperSettings)
      setPaperPage(preset.page)
    } else if (targetTool === 'calcudoku') {
      setCalcudokuSettings(preset.settings as CalcudokuSettings)
      setCalcudokuPage(preset.page)
    } else if (targetTool === 'cross-sum') {
      setCrossSumSettings(preset.settings as CrossSumSettings)
      setCrossSumPage(preset.page)
    } else if (targetTool === 'matching') {
      setMatchingSettings(preset.settings as MatchingSettings)
      setMatchingPage(preset.page)
    } else if (targetTool === 'recognition') {
      setRecognitionSettings(preset.settings as RecognitionSettings)
      setRecognitionPage(preset.page)
    } else if (targetTool === 'fractions') {
      setFractionsSettings(preset.settings as FractionsSettings)
      setFractionsPage(preset.page)
    } else if (targetTool === 'time') {
      setTimeSettings(preset.settings as TimeSettings)
      setTimePage(preset.page)
    } else if (targetTool === 'place') {
      setPlaceSettings(preset.settings as PlaceValueSettings)
      setPlacePage(preset.page)
    } else if (targetTool === 'money') {
      setMoneySettings(preset.settings as MoneySettings)
      setMoneyPage(preset.page)
    } else if (targetTool === 'symmetry') {
      setSymmetrySettings(preset.settings as SymmetrySettings)
      setSymmetryPage(preset.page)
    } else if (targetTool === 'pirate-add') {
      setPirateAddSettings(preset.settings as PirateAddSettings)
      setPirateAddPage(preset.page)
    } else if (targetTool === 'word-problems') {
      setWordProblemsSettings(preset.settings as WordProblemsSettings)
      setWordProblemsPage(preset.page)
    } else if (targetTool === 'graphs') {
      setGraphsSettings(preset.settings as GraphsSettings)
      setGraphsPage(preset.page)
    } else if (targetTool === 'measurement') {
      setMeasurementSettings(preset.settings as MeasurementSettings)
      setMeasurementPage(preset.page)
    } else if (targetTool === 'coordinates') {
      setCoordinatesSettings(preset.settings as CoordinatesSettings)
      setCoordinatesPage(preset.page)
    } else {
      setGeneratorSettings(previous => ({ ...previous, [targetTool]: preset.settings as ArithmeticSettings }))
      setArithmeticPage(preset.page)
    }
    setCustomTitles(previous => ({ ...previous, [targetTool]: preset.customTitle }))
    if (preset.kind === 'exact' && typeof preset.seed === 'number') {
      setSeeds(previous => ({ ...previous, [targetTool]: preset.seed! }))
    } else {
      setSeeds(previous => ({ ...previous, [targetTool]: newSeed() }))
    }
  }
  const handleDeletePreset = (id: string) => {
    const next = presets.filter(item => item.id !== id)
    setPresets(next)
    savePresets(next)
  }
  const supportsPack = !isLetterTrace && !isNumberTrace && !isHanzi && !isControl && !isCharts && !isPaper
  const effectivePackDays = supportsPack ? packDays : 1
  const buildLayoutForSeed = (targetSeed: number) => {
    if (isMissing) return layoutMissingNumbers(generateMissingNumbers(missingSettings, targetSeed).questions, page, missingSettings.cellsPerPage)
    if (isNumberLine) return layoutNumberLines(generateNumberLines(numberLineSettings, targetSeed).questions, page)
    if (isLineArithmetic) return layoutLineArithmetic(generateLineArithmetic(lineArithmeticSettings, targetSeed).questions, page)
    if (isDotNumber) return layoutDotToDot(generateDotNumber(dotNumberSettings, targetSeed).questions, page)
    if (isDotLetter) return layoutDotToDot(generateDotLetter(dotLetterSettings, targetSeed).questions, page)
    if (isCounting) return layoutCounting(generateCounting(countingSettings, targetSeed).questions, page)
    if (isCompare) return layoutCompare(generateCompare(compareSettings, targetSeed).questions, page)
    if (isBonds) return layoutBonds(generateBonds(bondsSettings, targetSeed).questions, page)
    if (isWordSearch) return layoutWordSearch(generateWordSearch(wordSearchSettings, targetSeed).questions, page)
    if (isSudoku) return layoutSudoku(generateSudoku(sudokuSettings, targetSeed).questions, page)
    if (isPatterns) return layoutPatterns(generatePatterns(patternsSettings, targetSeed).questions, page)
    if (isMaze) return layoutMaze(generateMaze(mazeSettings, targetSeed).questions, page)
    if (isCalcudoku) return layoutCalcudoku(generateCalcudoku(calcudokuSettings, targetSeed).questions, page)
    if (isCrossSum) return layoutCrossSum(generateCrossSum(crossSumSettings, targetSeed).questions, page)
    if (isMatching) return layoutMatching(generateMatching(matchingSettings, targetSeed).questions, page)
    if (isRecognition) return layoutRecognition(generateRecognition(recognitionSettings, targetSeed).questions, page)
    if (isFractions) return layoutFractions(generateFractions(fractionsSettings, targetSeed).questions, page)
    if (isTime) return layoutTime(generateTime(timeSettings, targetSeed).questions, page)
    if (isPlace) return layoutPlaceValue(generatePlaceValue(placeSettings, targetSeed).questions, page)
    if (isMoney) return layoutMoney(generateMoney(moneySettings, targetSeed).questions, page)
    if (isSymmetry) return layoutSymmetry(generateSymmetry(symmetrySettings, targetSeed).questions, page)
    if (isPirateAdd) return layoutPirateAdd(generatePirateAdd(pirateAddSettings, targetSeed).questions, page)
    if (isWordProblems) return layoutWordProblems(generateWordProblems(wordProblemsSettings, targetSeed).questions, page)
    if (isGraphs) return layoutGraphs(generateGraphs(graphsSettings, targetSeed).questions, page)
    if (isMeasurement) return layoutMeasurement(generateMeasurement(measurementSettings, targetSeed).questions, page)
    if (isCoordinates) return layoutCoordinates(generateCoordinates(coordinatesSettings, targetSeed).questions, page)
    return layoutQuestions(generateArithmetic(operation, settings, targetSeed).questions, page)
  }
  const packEntries = Array.from({ length: effectivePackDays }, (_, dayIndex) => {
    const dayLayout = dayIndex === 0 ? layout : buildLayoutForSeed((seed + dayIndex * 7919) >>> 0)
    return {
      dayIndex,
      dayLabel: effectivePackDays > 1 ? `Day ${dayIndex + 1}` : undefined,
      layout: dayLayout,
    }
  })
  const renderPages = (answers: boolean) => packEntries.flatMap(entry => {
    const entryColumns = 'columns' in entry.layout ? entry.layout.columns : undefined
    const entryFontSize = 'fontSize' in entry.layout ? entry.layout.fontSize : undefined
    const entryHanziBoxSize = 'boxSizeMm' in entry.layout ? entry.layout.boxSizeMm : undefined
    return entry.layout.pages.map((questions, index) => <WorksheetPage
      key={`${answers}-${entry.dayIndex}-${index}`}
      questions={questions}
      settings={page}
      title={worksheetTitle}
      answers={answers}
      offset={index * entry.layout.capacity}
      columns={entryColumns}
      fontSize={entryFontSize}
      hanziBoxSize={entryHanziBoxSize}
      dayLabel={entry.dayLabel}
    />)
  })
  const visibleGenerators = (Object.keys(generators) as GeneratorId[]).filter(id => `${generators[id].label} ${generators[id].category} maths`.toLowerCase().includes(search.trim().toLowerCase()))
  const visibleMath = visibleGenerators.filter(id => generators[id].category === 'Mathematics')
  const visibleEnglish = visibleGenerators.filter(id => generators[id].category === 'English')
  const visibleChinese = visibleGenerators.filter(id => generators[id].category === 'Chinese')
  const visiblePuzzles = visibleGenerators.filter(id => generators[id].category === 'Puzzles')
  const visibleTemplates = visibleGenerators.filter(id => generators[id].category === 'Templates')
  const subheadingCount = isMissing
    ? `${missingResult.questions.length} numbers · ${missingResult.blankCount} blanks`
    : isNumberLine
      ? `${numberLineResult.questions.length} ${numberLineResult.questions.length === 1 ? 'line' : 'lines'} · ${numberLineResult.tickCount} ticks`
      : isLineArithmetic
        ? `${lineArithmeticResult.questions.length} questions · ${lineArithmeticResult.tickCount} ticks`
        : isDotNumber
          ? `${dotNumberResult.pointCount} dots · ${dotNumberResult.shapeLabel}`
          : isDotLetter
            ? `${dotLetterResult.pointCount} dots · ${dotLetterResult.shapeLabel}`
            : isLetterTrace
              ? `${letterTraceResult.groupCount} ${letterTraceResult.groupCount === 1 ? 'letter' : 'letters'} · ${letterTraceSettings.rowsPerLetter} rows each`
              : isNumberTrace
                ? `${numberTraceResult.groupCount} ${numberTraceResult.groupCount === 1 ? 'number' : 'numbers'} · ${numberTraceSettings.rowsPerNumber} rows each`
                : isHanzi
                  ? `${hanziResult.charCount} 字 · 每字 ${hanziSettings.rowsPerChar} 行`
                  : isCounting
                    ? `${countingResult.questions.length} questions`
                    : isCompare
                      ? `${compareResult.questions.length} questions`
                      : isBonds
                        ? `${bondsResult.questions.length} questions`
                        : isWordSearch
                          ? `${wordSearchSettings.gridSize}×${wordSearchSettings.gridSize} grid · ${wordSearchResult.wordCount} words`
                          : isSudoku
                            ? `${sudokuSettings.size}×${sudokuSettings.size} · ${sudokuResult.questions.length} ${sudokuResult.questions.length === 1 ? 'puzzle' : 'puzzles'} · unique solution`
                            : isPatterns
                              ? `${patternsResult.questions.length} patterns`
                              : isMaze
                                ? `${mazeSettings.size}×${mazeSettings.size} · ${mazeSettings.count} ${mazeSettings.count === 1 ? 'maze' : 'mazes'}`
                                : isControl
                                  ? `${controlSettings.rows} practice lines`
                                  : isCharts
                                    ? 'Reference chart'
                                    : isPaper
                                      ? `${paperSettings.cellMm} mm physical grid`
                                      : isCalcudoku
                                        ? `${calcudokuSettings.size}×${calcudokuSettings.size} · ${calcudokuResult.questions.length} ${calcudokuResult.questions.length === 1 ? 'puzzle' : 'puzzles'}`
                                        : isCrossSum
                                          ? `Use 1–${crossSumSettings.digitMax} · ${crossSumResult.questions.length} ${crossSumResult.questions.length === 1 ? 'puzzle' : 'puzzles'}`
                                          : isMatching
                                            ? `${matchingSettings.count} matching pairs`
                                            : `${arithmeticResult.questions.length} questions`

  return <>
    <div className="studio">
      <header className="topbar">
        <div className="brand"><div className="brand-mark" aria-hidden="true">W<span>✦</span></div><div>Worksheet Studio<small>Learning, made printable</small></div></div>
        <div className="top-actions">
          <button className="button" onClick={regenerate} disabled={!!error || isLetterTrace || isNumberTrace || isHanzi || isControl || isCharts || isPaper}><span aria-hidden="true">↻</span> Regenerate</button>
          <button className="button primary" onClick={print} disabled={!!error}>Print / Save PDF <span aria-hidden="true">↗</span></button>
        </div>
      </header>
      <div className="workspace">
        <aside className="navigation">
          <h2>Generators</h2>
          <label className="search"><span aria-hidden="true">⌕</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Find a generator" aria-label="Find a generator" /></label>
          {visibleGenerators.length ? <>
            {visibleMath.length > 0 && <div className="nav-group"><h3>Mathematics</h3>{visibleMath.map(id => <button key={id} className={`nav-item ${id === tool ? 'active' : ''}`} aria-current={id === tool ? 'page' : undefined} onClick={() => setTool(id)}><span className="nav-symbol">{generators[id].symbol}</span><span>{generators[id].label}<small>Number practice</small></span><b aria-hidden="true">›</b></button>)}</div>}
            {visibleEnglish.length > 0 && <div className="nav-group"><h3>English</h3>{visibleEnglish.map(id => <button key={id} className={`nav-item ${id === tool ? 'active' : ''}`} aria-current={id === tool ? 'page' : undefined} onClick={() => setTool(id)}><span className="nav-symbol">{generators[id].symbol}</span><span>{generators[id].label}<small>Handwriting practice</small></span><b aria-hidden="true">›</b></button>)}</div>}
            {visibleChinese.length > 0 && <div className="nav-group"><h3>Chinese</h3>{visibleChinese.map(id => <button key={id} className={`nav-item ${id === tool ? 'active' : ''}`} aria-current={id === tool ? 'page' : undefined} onClick={() => setTool(id)}><span className="nav-symbol">{generators[id].symbol}</span><span>{generators[id].label}<small>笔顺与田字格</small></span><b aria-hidden="true">›</b></button>)}</div>}
            {visiblePuzzles.length > 0 && <div className="nav-group"><h3>Puzzles</h3>{visiblePuzzles.map(id => <button key={id} className={`nav-item ${id === tool ? 'active' : ''}`} aria-current={id === tool ? 'page' : undefined} onClick={() => setTool(id)}><span className="nav-symbol">{generators[id].symbol}</span><span>{generators[id].label}<small>Fun activities</small></span><b aria-hidden="true">›</b></button>)}</div>}
            {visibleTemplates.length > 0 && <div className="nav-group"><h3>Templates</h3>{visibleTemplates.map(id => <button key={id} className={`nav-item ${id === tool ? 'active' : ''}`} aria-current={id === tool ? 'page' : undefined} onClick={() => setTool(id)}><span className="nav-symbol">{generators[id].symbol}</span><span>{generators[id].label}<small>Printable sheets</small></span><b aria-hidden="true">›</b></button>)}</div>}
          </> : <p className="empty-search">No available generators match.</p>}
          {presets.length > 0 && <div className="nav-group"><h3>My Presets</h3>{presets.map(preset => {
            const gen = generators[preset.tool as GeneratorId]
            return <div className="preset-row" key={preset.id}>
              <button className="preset-item" onClick={() => handleLoadPreset(preset)} title={preset.name}>
                <span className="nav-symbol">{gen?.symbol ?? '★'}</span>
                <span>{preset.name}<small>{preset.kind === 'exact' ? 'Exact worksheet' : 'Reusable settings'}</small></span>
              </button>
              <button className="preset-delete" aria-label={`Delete preset ${preset.name}`} onClick={() => handleDeletePreset(preset.id)}>×</button>
            </div>
          })}</div>}
          <div className="navigation-footer">A4 · Print-ready worksheets</div>
        </aside>
        <main className="preview">
          <div className="preview-heading"><div><p className="breadcrumb">{generator.category} / {generator.label}</p><h1>{worksheetTitle}</h1><p className="subheading">{error ? 'Adjust your worksheet settings' : `${subheadingCount} · ${layout.pages.length} ${layout.pages.length === 1 ? 'page' : 'pages'} · A4 portrait`}</p></div></div>
          <div className="preview-toolbar"><div className="segmented" aria-label="Preview type"><button aria-pressed={!viewAnswers} className={!viewAnswers ? 'selected' : ''} onClick={() => setViewAnswers(false)}>Worksheet</button><button aria-pressed={viewAnswers} className={viewAnswers ? 'selected' : ''} onClick={() => setViewAnswers(true)}>Answer key</button></div><label className="zoom">Zoom <select value={zoom} onChange={event => setZoom(Number(event.target.value))}>{[0.5, 0.65, 0.75, 0.85, 1].map(value => <option key={value} value={value}>{value * 100}%</option>)}</select></label></div>
          <div className="paper-area">{error ? <div className="preview-error" role="alert"><strong>Worksheet unavailable</strong><p>{error}</p></div> : layout.pages.map((questions, index) => <div className="paper-frame" key={index}><div className="paper-label"><span>{viewAnswers ? 'Answer key' : 'Worksheet'}</span><span>{index + 1} / {layout.pages.length}</span></div><div className="paper-zoom" style={{ zoom }}><WorksheetPage questions={questions} settings={page} title={worksheetTitle} answers={viewAnswers} offset={index * layout.capacity} columns={missingColumns} fontSize={missingFontSize} hanziBoxSize={hanziBoxSize} /></div></div>)}</div>
        </main>
        <aside className="settings">
          <div className="settings-heading"><h2>Settings</h2><button className="text-button" onClick={reset}>Reset</button></div>
          {isMissing ? <section className="settings-section"><h3>Number sequence</h3>
            <div className="two-fields"><NumberField label="Start" value={missingSettings.start} min={-1000} max={1000} onChange={value => updateMissing('start', value)} /><NumberField label="End" value={missingSettings.end} min={-1000} max={1000} onChange={value => updateMissing('end', value)} /></div>
            <NumberField label="Step" value={missingSettings.step} min={1} max={1000} onChange={value => updateMissing('step', value)} />
            <NumberField label="Missing numbers (%)" value={missingSettings.missingPercent} min={1} max={95} onChange={value => updateMissing('missingPercent', value)} />
            <p className="pool-info">{missingResult.questions.length} numbers · {missingResult.blankCount} blanks</p>
          </section> : isNumberLine ? <section className="settings-section"><h3>Number line</h3>
            <label className="number-field"><span>Mode</span><select value={numberLineSettings.mode} onChange={event => updateNumberLine('mode', event.target.value as NumberLineMode)}>{(Object.keys(numberLineModeLabels) as NumberLineMode[]).map(mode => <option key={mode} value={mode}>{numberLineModeLabels[mode]}</option>)}</select></label>
            <NumberField label="Number lines" value={numberLineSettings.count} min={1} max={20} onChange={value => updateNumberLine('count', value)} />
            <div className="two-fields"><NumberField label="Start" value={numberLineSettings.start} min={numberLineMin} max={100} onChange={value => updateNumberLine('start', value)} /><NumberField label="End" value={numberLineSettings.end} min={numberLineMin} max={100} onChange={value => updateNumberLine('end', value)} /></div>
            <NumberField label="Step" value={numberLineSettings.step} min={1} max={50} onChange={value => updateNumberLine('step', value)} />
            {numberLineSettings.mode === 'missing' && <NumberField label="Missing ticks (%)" value={numberLineSettings.missingPercent} min={10} max={90} onChange={value => updateNumberLine('missingPercent', value)} />}
            {(numberLineSettings.mode === 'complete' || numberLineSettings.mode === 'locate') && <label className="number-field"><span>Labels</span><select value={numberLineSettings.labelDensity} onChange={event => updateNumberLine('labelDensity', event.target.value as LabelDensity)}><option value="all">Every tick</option><option value="every2">Every 2nd tick</option><option value="endpoints">Endpoints only</option></select></label>}
            <p className="pool-info">{numberLineResult.tickCount} ticks per line</p>
          </section> : isLineArithmetic ? <section className="settings-section"><h3>Number line arithmetic</h3>
            <label className="number-field"><span>Operation</span><select value={lineArithmeticSettings.operation} onChange={event => updateLineArithmetic('operation', event.target.value as LineArithmeticOperation)}>{(Object.keys(lineArithmeticOpLabels) as LineArithmeticOperation[]).map(op => <option key={op} value={op}>{lineArithmeticOpLabels[op]}</option>)}</select></label>
            <label className="number-field"><span>Task</span><select value={lineArithmeticSettings.taskMode} onChange={event => updateLineArithmetic('taskMode', event.target.value as LineArithmeticTaskMode)}>{(Object.keys(lineArithmeticTaskLabels) as LineArithmeticTaskMode[]).map(mode => <option key={mode} value={mode}>{lineArithmeticTaskLabels[mode]}</option>)}</select></label>
            <label className="number-field"><span>Jump style</span><select value={lineArithmeticSettings.jumpStyle} onChange={event => updateLineArithmetic('jumpStyle', event.target.value as JumpStyle)}><option value="unit">Step by 1</option><option value="single">Single jump</option></select></label>
            <NumberField label="Questions" value={lineArithmeticSettings.count} min={1} max={20} onChange={value => updateLineArithmetic('count', value)} />
            <div className="two-fields"><NumberField label="Min" value={lineArithmeticSettings.min} min={0} max={50} onChange={value => updateLineArithmetic('min', value)} /><NumberField label="Max" value={lineArithmeticSettings.max} min={0} max={50} onChange={value => updateLineArithmetic('max', value)} /></div>
            <p className="pool-info">{lineArithmeticResult.available} available equations</p>
          </section> : isDotNumber ? <section className="settings-section"><h3>Number dot to dot</h3>
            <label className="number-field"><span>Shape</span><select value={dotNumberSettings.shape} onChange={event => updateDotNumber('shape', event.target.value as DotShapeChoice)}><option value="random">Surprise (Random)</option>{shapeIds.map(id => <option key={id} value={id}>{dotShapes[id].label}</option>)}</select></label>
            <div className="two-fields"><NumberField label="Start" value={dotNumberSettings.start} min={0} max={500} onChange={value => updateDotNumber('start', value)} /><NumberField label="End" value={dotNumberSettings.end} min={1} max={500} onChange={value => updateDotNumber('end', value)} /></div>
            <NumberField label="Step" value={dotNumberSettings.step} min={1} max={20} onChange={value => updateDotNumber('step', value)} />
            <p className="pool-info">{dotNumberResult.pointCount} dots · {dotNumberResult.shapeLabel}</p>
          </section> : isDotLetter ? <section className="settings-section"><h3>Alphabet dot to dot</h3>
            <label className="number-field"><span>Shape</span><select value={dotLetterSettings.shape} onChange={event => updateDotLetter('shape', event.target.value as DotShapeChoice)}><option value="random">Surprise (Random)</option>{shapeIds.map(id => <option key={id} value={id}>{dotShapes[id].label}</option>)}</select></label>
            <div className="two-fields">
              <label className="number-field"><span>From</span><select value={dotLetterSettings.startLetter} onChange={event => updateDotLetter('startLetter', event.target.value)}>{alphabet.map(ch => <option key={ch} value={ch}>{ch}</option>)}</select></label>
              <label className="number-field"><span>To</span><select value={dotLetterSettings.endLetter} onChange={event => updateDotLetter('endLetter', event.target.value)}>{alphabet.map(ch => <option key={ch} value={ch}>{ch}</option>)}</select></label>
            </div>
            <label className="number-field"><span>Case</span><select value={dotLetterSettings.letterCase} onChange={event => updateDotLetter('letterCase', event.target.value as LetterCase)}><option value="upper">Uppercase (A–Z)</option><option value="lower">Lowercase (a–z)</option></select></label>
            <p className="pool-info">{dotLetterResult.pointCount} dots · {dotLetterResult.shapeLabel}</p>
          </section> : isLetterTrace ? <section className="settings-section"><h3>Alphabet tracing</h3>
            <div className="two-fields">
              <label className="number-field"><span>From</span><select value={letterTraceSettings.startLetter} onChange={event => updateLetterTrace('startLetter', event.target.value)}>{alphabet.map(ch => <option key={ch} value={ch}>{ch}</option>)}</select></label>
              <label className="number-field"><span>To</span><select value={letterTraceSettings.endLetter} onChange={event => updateLetterTrace('endLetter', event.target.value)}>{alphabet.map(ch => <option key={ch} value={ch}>{ch}</option>)}</select></label>
            </div>
            <label className="number-field"><span>Case</span><select value={letterTraceSettings.caseMode} onChange={event => updateLetterTrace('caseMode', event.target.value as TraceCaseMode)}><option value="both">Upper &amp; lower (Aa)</option><option value="upper">Uppercase (A)</option><option value="lower">Lowercase (a)</option></select></label>
            <div className="two-fields">
              <NumberField label="Rows / letter (1–6)" value={letterTraceSettings.rowsPerLetter} min={1} max={6} onChange={value => updateLetterTrace('rowsPerLetter', value)} />
              <NumberField label="Groups / page (1–4)" value={letterTraceSettings.groupsPerPage} min={1} max={4} onChange={value => updateLetterTrace('groupsPerPage', value)} />
            </div>
            <p className="pool-info">{letterTraceResult.groupCount} {letterTraceResult.groupCount === 1 ? 'letter' : 'letters'} · {'maxRowsPerPage' in layout ? `Max ${layout.maxRowsPerPage} rows/page` : 'School print'}</p>
          </section> : isNumberTrace ? <section className="settings-section"><h3>Number tracing</h3>
            <div className="two-fields">
              <NumberField label="Start (0–20)" value={numberTraceSettings.start} min={0} max={20} onChange={value => updateNumberTrace('start', value)} />
              <NumberField label="End (0–20)" value={numberTraceSettings.end} min={0} max={20} onChange={value => updateNumberTrace('end', value)} />
            </div>
            <div className="two-fields">
              <NumberField label="Rows / num (1–6)" value={numberTraceSettings.rowsPerNumber} min={1} max={6} onChange={value => updateNumberTrace('rowsPerNumber', value)} />
              <NumberField label="Nums / page (1–5)" value={numberTraceSettings.groupsPerPage} min={1} max={5} onChange={value => updateNumberTrace('groupsPerPage', value)} />
            </div>
            <p className="pool-info">{numberTraceResult.groupCount} {numberTraceResult.groupCount === 1 ? 'number' : 'numbers'} · {'maxRowsPerPage' in layout ? `Max ${layout.maxRowsPerPage} rows/page` : 'School print'}</p>
          </section> : isHanzi ? <section className="settings-section"><h3>汉字笔顺</h3>
            <label className="number-field"><span>快速主题</span><select value="" onChange={event => { if (event.target.value) updateHanzi('chars', hanziThemes[event.target.value as HanziThemeId].chars) }}><option value="">选择预设词组…</option>{(Object.keys(hanziThemes) as HanziThemeId[]).map(id => <option key={id} value={id}>{hanziThemes[id].label}</option>)}</select></label>
            <label className="number-field"><span>汉字输入 (最多20字)</span><input type="text" value={hanziSettings.chars} maxLength={20} onChange={event => updateHanzi('chars', event.target.value)} /></label>
            <label className="number-field"><span>拼音覆盖 (多音字空格分隔)</span><input type="text" value={hanziSettings.pinyinOverrides} placeholder="如: zhòng" onChange={event => updateHanzi('pinyinOverrides', event.target.value)} /></label>
            <div className="two-fields">
              <NumberField label="每字行数 (1–4)" value={hanziSettings.rowsPerChar} min={1} max={4} onChange={value => updateHanzi('rowsPerChar', value)} />
              <NumberField label="每页字数 (1–5)" value={hanziSettings.charsPerPage} min={1} max={5} onChange={value => updateHanzi('charsPerPage', value)} />
            </div>
            <p className="pool-info">{hanziResult.charCount} 字 · 国家规范笔顺</p>
          </section> : isCounting ? <section className="settings-section"><h3>Counting &amp; picture maths</h3>
            <label className="number-field"><span>Mode</span><select value={countingSettings.mode} onChange={event => {
              const nextMode = event.target.value as CountingMode
              setCountingSettings(previous => ({
                ...previous,
                mode: nextMode,
                min: nextMode === 'picture-add' ? Math.min(previous.min, 10) : previous.min,
                max: nextMode === 'picture-add' ? Math.min(previous.max, 10) : previous.max,
              }))
            }}><option value="count-write">Count &amp; write</option><option value="count-circle">Count &amp; circle</option><option value="picture-add">Picture addition</option></select></label>
            <NumberField label="Questions (1–12)" value={countingSettings.count} min={1} max={12} onChange={value => updateCounting('count', value)} />
            <div className="two-fields">
              <NumberField
                label={countingSettings.mode === 'picture-add' ? 'Min / group (1–10)' : 'Min items (1–20)'}
                value={countingSettings.min}
                min={1}
                max={countingSettings.mode === 'picture-add' ? 10 : 20}
                onChange={value => updateCounting('min', value)}
              />
              <NumberField
                label={countingSettings.mode === 'picture-add' ? 'Max / group (1–10)' : 'Max items (1–20)'}
                value={countingSettings.max}
                min={1}
                max={countingSettings.mode === 'picture-add' ? 10 : 20}
                onChange={value => updateCounting('max', value)}
              />
            </div>
            <label className="number-field"><span>Theme</span><select value={countingSettings.theme} onChange={event => updateCounting('theme', event.target.value as CountingTheme)}><option value="mixed">Mixed icons</option><option value="apple">Apples</option><option value="star">Stars</option><option value="heart">Hearts</option><option value="fish">Fish</option><option value="flower">Flowers</option><option value="car">Cars</option></select></label>
            <label className="number-field"><span>Arrangement</span><select value={countingSettings.arrangement} onChange={event => updateCounting('arrangement', event.target.value as CountingArrangement)}><option value="grid">Neat rows</option><option value="scattered">Scattered</option></select></label>
          </section> : isCompare ? <section className="settings-section"><h3>Number comparison</h3>
            <label className="number-field"><span>Mode</span><select value={compareSettings.mode} onChange={event => updateCompare('mode', event.target.value as CompareMode)}><option value="symbols">Compare (&lt;, &gt;, =)</option><option value="order-asc">Order: Smallest to largest</option><option value="order-desc">Order: Largest to smallest</option></select></label>
            <NumberField label="Questions (1–32)" value={compareSettings.count} min={1} max={32} onChange={value => updateCompare('count', value)} />
            <div className="two-fields">
              <NumberField label="Min (0–100)" value={compareSettings.min} min={0} max={100} onChange={value => updateCompare('min', value)} />
              <NumberField label="Max (1–100)" value={compareSettings.max} min={1} max={100} onChange={value => updateCompare('max', value)} />
            </div>
            {compareSettings.mode === 'symbols' && <Check checked={compareSettings.allowEqual} onChange={value => updateCompare('allowEqual', value)}>Include equal pairs (=)</Check>}
          </section> : isBonds ? <section className="settings-section"><h3>Number bonds &amp; ten frames</h3>
            <label className="number-field"><span>Mode</span><select value={bondsSettings.mode} onChange={event => updateBonds('mode', event.target.value as BondsMode)}><option value="number-bonds">Number bonds (diagram)</option><option value="ten-frames">Ten frames (make 10)</option></select></label>
            <NumberField label="Questions (1–16)" value={bondsSettings.count} min={1} max={16} onChange={value => updateBonds('count', value)} />
            {bondsSettings.mode === 'number-bonds' && <>
              <NumberField label="Target whole (2–20)" value={bondsSettings.target} min={2} max={20} onChange={value => updateBonds('target', value)} />
              <label className="number-field"><span>Missing value</span><select value={bondsSettings.missing} onChange={event => updateBonds('missing', event.target.value as BondsMissing)}><option value="part">Missing part</option><option value="whole">Missing whole</option><option value="mixed">Mixed (1 missing)</option></select></label>
              <Check checked={bondsSettings.fixedTarget} onChange={value => updateBonds('fixedTarget', value)}>Fixed target whole (e.g. all make {bondsSettings.target})</Check>
            </>}
            <Check checked={bondsSettings.allowZero} onChange={value => updateBonds('allowZero', value)}>Allow zero parts</Check>
          </section> : isWordSearch ? <section className="settings-section"><h3>Word search</h3>
            <label className="number-field"><span>Quick theme</span><select value="" onChange={event => { if (event.target.value) updateWordSearch('wordsText', wordSearchThemes[event.target.value as WordSearchThemeId].words) }}><option value="">Choose a theme…</option>{(Object.keys(wordSearchThemes) as WordSearchThemeId[]).map(id => <option key={id} value={id}>{wordSearchThemes[id].label}</option>)}</select></label>
            <label className="number-field"><span>Words (comma or space separated, max 30)</span><input type="text" value={wordSearchSettings.wordsText} onChange={event => updateWordSearch('wordsText', event.target.value)} /></label>
            <div className="two-fields">
              <NumberField label="Grid size (6–16)" value={wordSearchSettings.gridSize} min={6} max={16} onChange={value => updateWordSearch('gridSize', value)} />
              <label className="number-field"><span>Case</span><select value={wordSearchSettings.letterCase} onChange={event => updateWordSearch('letterCase', event.target.value as WordSearchCase)}><option value="upper">UPPERCASE</option><option value="lower">lowercase</option></select></label>
            </div>
            <Check checked={wordSearchSettings.allowDiagonal} onChange={value => updateWordSearch('allowDiagonal', value)}>Allow diagonal words</Check>
            <Check checked={wordSearchSettings.allowReverse} onChange={value => updateWordSearch('allowReverse', value)}>Allow backwards words</Check>
            <p className="pool-info">{wordSearchResult.wordCount} words placed</p>
          </section> : isSudoku ? <section className="settings-section"><h3>Sudoku</h3>
            <label className="number-field"><span>Grid size</span><select value={sudokuSettings.size} onChange={event => {
              const nextSize = Number(event.target.value) as SudokuSize
              setSudokuSettings(prev => ({
                ...prev,
                size: nextSize,
                symbolMode: nextSize === 9 ? 'numbers' : prev.symbolMode,
                count: nextSize === 9 ? 1 : prev.count,
              }))
            }}><option value={4}>4×4 (2×2 boxes)</option><option value={6}>6×6 (2×3 boxes)</option><option value={9}>9×9 (3×3 boxes)</option></select></label>
            {sudokuSettings.size !== 9 && <label className="number-field"><span>Symbols</span><select value={sudokuSettings.symbolMode} onChange={event => updateSudoku('symbolMode', event.target.value as SudokuSymbolMode)}><option value="icons">Pictures (B&amp;W icons)</option><option value="numbers">Numbers (1–{sudokuSettings.size})</option></select></label>}
            {sudokuSettings.size !== 9 && sudokuSettings.symbolMode === 'icons' && <>
              <label className="number-field"><span>Icon set</span><select value={sudokuSettings.iconTheme} onChange={event => updateSudoku('iconTheme', event.target.value as SudokuIconTheme)}>{(Object.keys(sudokuIconThemes) as SudokuIconTheme[]).map(id => <option key={id} value={id}>{sudokuIconThemes[id].label}</option>)}</select></label>
              <Check checked={sudokuSettings.showCutPaste} onChange={value => updateSudoku('showCutPaste', value)}>Include cut &amp; paste tiles at bottom</Check>
            </>}
            <div className="two-fields">
              <label className="number-field"><span>Difficulty</span><select value={sudokuSettings.difficulty} onChange={event => updateSudoku('difficulty', event.target.value as SudokuDifficulty)}><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>
              <NumberField label="Puzzles (1–4)" value={sudokuSettings.count} min={1} max={4} onChange={value => updateSudoku('count', value)} />
            </div>
            <p className="pool-info">Verified unique solution</p>
          </section> : isPatterns ? <section className="settings-section"><h3>Pattern recognition</h3>
            <label className="number-field"><span>Type</span><select value={patternsSettings.mode} onChange={event => updatePatterns('mode', event.target.value as PatternMode)}><option value="shapes">Picture patterns</option><option value="numbers">Number patterns</option></select></label>
            {patternsSettings.mode === 'shapes' && <label className="number-field"><span>Pattern rule</span><select value={patternsSettings.rule} onChange={event => updatePatterns('rule', event.target.value as PatternRule)}><option value="mixed">Mixed (AB, AAB, ABC…)</option><option value="AB">AB (2-step)</option><option value="AAB">AAB</option><option value="ABB">ABB</option><option value="ABC">ABC (3-step)</option><option value="AABB">AABB</option></select></label>}
            <div className="two-fields">
              <NumberField label="Rows (1–20)" value={patternsSettings.count} min={1} max={20} onChange={value => updatePatterns('count', value)} />
              <label className="number-field"><span>Blanks</span><select value={patternsSettings.missingCount} onChange={event => updatePatterns('missingCount', Number(event.target.value) as 1 | 2)}><option value={1}>Last 1</option><option value={2}>Last 2</option></select></label>
            </div>
          </section> : isMaze ? <section className="settings-section"><h3>Maze</h3>
            <label className="number-field"><span>Difficulty / size</span><select value={mazeSettings.size} onChange={event => updateMaze('size', Number(event.target.value) as MazeSize)}><option value={8}>8×8 (Preschool)</option><option value={10}>10×10 (Easy)</option><option value={14}>14×14 (Medium)</option><option value={18}>18×18 (Challenge)</option></select></label>
            <label className="number-field"><span>Mazes per page</span><select value={mazeSettings.count} onChange={event => updateMaze('count', Number(event.target.value) as 1 | 2)}><option value={1}>1 large maze</option><option value={2}>2 mazes</option></select></label>
            <p className="pool-info">Verified unique path from GO to ★</p>
          </section> : isControl ? <section className="settings-section"><h3>Pen control &amp; scissors</h3>
            <label className="number-field"><span>Activity</span><select value={controlSettings.mode} onChange={event => updateControl('mode', event.target.value as ControlMode)}><option value="pen-trace">Pen tracing</option><option value="scissor-cut">Scissor cutting</option></select></label>
            <label className="number-field"><span>Line pattern</span><select value={controlSettings.pattern} onChange={event => updateControl('pattern', event.target.value as ControlPattern)}><option value="mixed">Mixed patterns</option><option value="straight">Straight lines</option><option value="wave">Gentle waves</option><option value="zigzag">Zigzag lines</option><option value="bumps">Scalloped bumps</option><option value="castle">Castle steps</option></select></label>
            <div className="two-fields">
              <NumberField label="Lines (3–10)" value={controlSettings.rows} min={3} max={10} onChange={value => updateControl('rows', value)} />
              <label className="number-field"><span>Style</span><select value={controlSettings.strokeStyle} onChange={event => updateControl('strokeStyle', event.target.value as ControlStrokeStyle)}><option value="dashed">Dashed</option><option value="dotted">Dotted</option><option value="gray">Light gray</option></select></label>
            </div>
          </section> : isCharts ? <section className="settings-section"><h3>Reference chart</h3>
            <label className="number-field"><span>Chart type</span><select value={chartsSettings.chartType} onChange={event => updateCharts('chartType', event.target.value as ChartType)}><option value="hundred-chart">Number chart (1–100)</option><option value="multiplication">Multiplication table</option><option value="alphabet">Alphabet chart (A–Z)</option></select></label>
            {chartsSettings.chartType === 'hundred-chart' && <label className="number-field"><span>Range</span><select value={chartsSettings.maxNumber} onChange={event => updateCharts('maxNumber', Number(event.target.value) as 50 | 100 | 120)}><option value={50}>1–50</option><option value={100}>1–100</option><option value={120}>1–120</option></select></label>}
            {chartsSettings.chartType === 'multiplication' && <label className="number-field"><span>Size</span><select value={chartsSettings.multMax} onChange={event => updateCharts('multMax', Number(event.target.value) as 10 | 12)}><option value={10}>1–10 × 1–10</option><option value={12}>1–12 × 1–12</option></select></label>}
            {chartsSettings.chartType === 'alphabet' && <label className="number-field"><span>Case</span><select value={chartsSettings.alphabetCase} onChange={event => updateCharts('alphabetCase', event.target.value as 'both' | 'upper' | 'lower')}><option value="both">Aa – Zz</option><option value="upper">A – Z</option><option value="lower">a – z</option></select></label>}
          </section> : isPaper ? <section className="settings-section"><h3>Blank practice paper</h3>
            <label className="number-field"><span>Paper type</span><select value={paperSettings.paperType} onChange={event => {
              const next = event.target.value as PaperType
              setPaperSettings({ paperType: next, cellMm: next === 'graph' ? 10 : next === 'four-line' ? 16 : 16 })
            }}><option value="tianzige">田字格 (Chinese grid)</option><option value="mizige">米字格 (Chinese grid)</option><option value="four-line">Four-line handwriting</option><option value="graph">Graph paper (方格纸)</option></select></label>
            <NumberField
              label={paperSettings.paperType === 'four-line' ? 'Row height (12–25 mm)' : paperSettings.paperType === 'graph' ? 'Grid size (5–20 mm)' : 'Box size (10–25 mm)'}
              value={paperSettings.cellMm}
              min={paperSettings.paperType === 'graph' ? 5 : paperSettings.paperType === 'four-line' ? 12 : 10}
              max={paperSettings.paperType === 'graph' ? 20 : 25}
              onChange={value => updatePaper('cellMm', value)}
            />
            <p className="pool-info">Exact physical mm size when printed at 100%</p>
          </section> : isCalcudoku ? <section className="settings-section"><h3>Calcudoku (算术数独)</h3>
            <label className="number-field"><span>Operations</span><select value={calcudokuSettings.ops} onChange={event => updateCalcudoku('ops', event.target.value as CalcudokuOps)}><option value="add">Addition (+)</option><option value="add-sub">Add &amp; Subtract (+, −)</option><option value="super">Super (+, −, ×, ÷)</option></select></label>
            <div className="two-fields">
              <label className="number-field"><span>Grid size</span><select value={calcudokuSettings.size} onChange={event => updateCalcudoku('size', Number(event.target.value) as CalcudokuSize)}><option value={4}>4×4 (1–4)</option><option value={5}>5×5 (1–5)</option><option value={6}>6×6 (1–6)</option></select></label>
              <label className="number-field"><span>Difficulty</span><select value={calcudokuSettings.difficulty} onChange={event => updateCalcudoku('difficulty', event.target.value as CalcudokuDifficulty)}><option value="easy">Easy (1–2 cells)</option><option value="medium">Medium (2–3 cells)</option><option value="hard">Hard (2–4 cells)</option></select></label>
            </div>
            <NumberField label="Puzzles (1–4)" value={calcudokuSettings.count} min={1} max={4} onChange={value => updateCalcudoku('count', value)} />
            <p className="pool-info">Each row &amp; column uses 1–{calcudokuSettings.size} once</p>
          </section> : isCrossSum ? <section className="settings-section"><h3>Cross-Sum Grid (数格和)</h3>
            <div className="two-fields">
              <label className="number-field"><span>Digits</span><select value={crossSumSettings.digitMax} onChange={event => updateCrossSum('digitMax', Number(event.target.value) as CrossSumDigits)}><option value={3}>Use 1–3</option><option value={4}>Use 1–4</option><option value={5}>Use 1–5</option></select></label>
              <label className="number-field"><span>Max sum</span><select value={crossSumSettings.maxSum} onChange={event => updateCrossSum('maxSum', Number(event.target.value) as CrossSumMaxSum)}><option value={0}>Any sum</option><option value={50}>Within 50</option><option value={80}>Within 80</option><option value={100}>Within 100</option><option value={150}>Within 150</option><option value={200}>Within 200</option></select></label>
            </div>
            <div className="two-fields">
              <label className="number-field"><span>Difficulty</span><select value={crossSumSettings.difficulty} onChange={event => updateCrossSum('difficulty', event.target.value as CrossSumDifficulty)}><option value="easy">Easy (starter digits)</option><option value="medium">Medium</option><option value="hard">Hard (fewer clues)</option></select></label>
              <NumberField label="Puzzles (1–4)" value={crossSumSettings.count} min={1} max={4} onChange={value => updateCrossSum('count', value)} />
            </div>
            <p className="pool-info">Adjacent digits form multi-digit numbers; outer numbers show their sum.</p>
          </section> : isMatching ? <section className="settings-section"><h3>Matching lines</h3>
            <label className="number-field"><span>Match type</span><select value={matchingSettings.mode} onChange={event => updateMatching('mode', event.target.value as MatchingMode)}><option value="case">Uppercase ↔ lowercase</option><option value="picture-word">Picture ↔ word</option><option value="count-number">Count ↔ number</option><option value="equation-answer">Addition ↔ answer</option></select></label>
            <NumberField label="Pairs (4–10)" value={matchingSettings.count} min={4} max={10} onChange={value => updateMatching('count', value)} />
            <p className="pool-info">Unambiguous 1-to-1 matching pairs</p>
          </section> : isRecognition ? <section className="settings-section"><h3>中文识字与拼音</h3>
            <label className="number-field"><span>题型</span><select value={recognitionSettings.mode} onChange={event => {
              const nextMode = event.target.value as RecognitionMode
              setRecognitionSettings(prev => ({
                ...prev,
                mode: nextMode,
                count: nextMode === 'pinyin-to-hanzi' ? Math.min(Math.max(prev.count, 2), 16) : Math.min(Math.max(prev.count, 4), 10),
              }))
            }}><option value="pinyin-to-hanzi">看拼音写汉字</option><option value="hanzi-pinyin-match">汉字 ↔ 拼音连线</option><option value="picture-hanzi-match">看图识字连线</option></select></label>
            {recognitionSettings.mode !== 'picture-hanzi-match' && <>
              <label className="number-field"><span>快速词库</span><select value="" onChange={event => { if (event.target.value) updateRecognition('wordsText', recognitionThemes[event.target.value as RecognitionThemeId].words) }}><option value="">选择预设词库…</option>{(Object.keys(recognitionThemes) as RecognitionThemeId[]).map(id => <option key={id} value={id}>{recognitionThemes[id].label}</option>)}</select></label>
              <label className="number-field"><span>词语/汉字 (空格分隔)</span><input type="text" value={recognitionSettings.wordsText} onChange={event => updateRecognition('wordsText', event.target.value)} /></label>
            </>}
            <NumberField
              label={recognitionSettings.mode === 'pinyin-to-hanzi' ? '题数 (2–16)' : '配对数 (4–10)'}
              value={recognitionSettings.count}
              min={recognitionSettings.mode === 'pinyin-to-hanzi' ? 2 : 4}
              max={recognitionSettings.mode === 'pinyin-to-hanzi' ? 16 : 10}
              onChange={value => updateRecognition('count', value)}
            />
            {recognitionSettings.mode === 'pinyin-to-hanzi' && <label className="number-field"><span>格型</span><select value={recognitionSettings.gridStyle} onChange={event => updateRecognition('gridStyle', event.target.value as RecognitionGridStyle)}><option value="tian">田字格</option><option value="mi">米字格</option></select></label>}
            {recognitionSettings.mode === 'picture-hanzi-match' && <Check checked={recognitionSettings.showPinyinHint} onChange={value => updateRecognition('showPinyinHint', value)}>右侧词语附带拼音提示</Check>}
            <p className="pool-info">自动标注标准声调 · {recognitionResult.wordCount} 词</p>
          </section> : isFractions ? <section className="settings-section"><h3>Fractions</h3>
            <label className="number-field"><span>Mode</span><select value={fractionsSettings.mode} onChange={event => updateFractions('mode', event.target.value as FractionMode)}><option value="identify">Read shaded fraction</option><option value="compare">Compare fractions (&lt;, &gt;, =)</option><option value="arithmetic">Add &amp; subtract fractions</option></select></label>
            <div className="two-fields">
              <NumberField label="Max denom (2–12)" value={fractionsSettings.maxDenom} min={2} max={12} onChange={value => updateFractions('maxDenom', value)} />
              <NumberField label="Questions (2–24)" value={fractionsSettings.count} min={2} max={24} onChange={value => updateFractions('count', value)} />
            </div>
            {fractionsSettings.mode === 'identify' && <label className="number-field"><span>Visual model</span><select value={fractionsSettings.shape} onChange={event => updateFractions('shape', event.target.value as FractionShape)}><option value="mixed">Mixed (pies &amp; bars)</option><option value="pie">Pie circles</option><option value="bar">Fraction bars</option></select></label>}
            {fractionsSettings.mode === 'compare' && <Check checked={fractionsSettings.showVisuals} onChange={value => updateFractions('showVisuals', value)}>Show pie visual hints</Check>}
            {fractionsSettings.mode === 'arithmetic' && <label className="number-field"><span>Denominators</span><select value={fractionsSettings.denomRule} onChange={event => updateFractions('denomRule', event.target.value as FractionDenomRule)}><option value="same">Same denominator</option><option value="unlike">Unlike denominators (simplified)</option></select></label>}
          </section> : isTime ? <section className="settings-section"><h3>Time &amp; clock</h3>
            <label className="number-field"><span>Activity</span><select value={timeSettings.mode} onChange={event => updateTime('mode', event.target.value as TimeMode)}><option value="read">Read the clock</option><option value="draw">Draw the hands</option></select></label>
            <label className="number-field"><span>Interval</span><select value={timeSettings.precision} onChange={event => updateTime('precision', event.target.value as TimePrecision)}><option value="hour">O&apos;clock (:00)</option><option value="half">Half hours (:00, :30)</option><option value="quarter">Quarter hours (15 min)</option><option value="five">5-minute intervals</option><option value="one">Any minute (1 min)</option></select></label>
            <label className="number-field"><span>AM / PM</span><select value={timeSettings.amPm} onChange={event => updateTime('amPm', event.target.value as TimeAmPmMode)}><option value="am-pm">Mixed AM &amp; PM (with cue)</option><option value="am-only">AM only (Morning)</option><option value="pm-only">PM only (Afternoon / Night)</option><option value="none">12-hour (no AM/PM)</option></select></label>
            <NumberField label="Clocks (2–18)" value={timeSettings.count} min={2} max={18} onChange={value => updateTime('count', value)} />
            <p className="pool-info">Continuous hour hand movement</p>
          </section> : isPlace ? <section className="settings-section"><h3>Place value</h3>
            <label className="number-field"><span>Mode</span><select value={placeSettings.mode} onChange={event => {
              const nextMode = event.target.value as PlaceValueMode
              setPlaceSettings(prev => ({
                ...prev,
                mode: nextMode,
                digits: nextMode === 'blocks' && prev.digits === 4 ? 3 : prev.digits,
                count: nextMode === 'blocks' ? Math.min(prev.count, 12) : prev.count,
              }))
            }}><option value="blocks">Base-10 blocks → number</option><option value="expand">Expanded form (345 = □+□+□)</option><option value="compose">Build the number (300+40+5 = □)</option></select></label>
            <div className="two-fields">
              <label className="number-field"><span>Digits</span><select value={placeSettings.digits} onChange={event => updatePlace('digits', Number(event.target.value) as PlaceValueDigits)}><option value={2}>2-digit (10–99)</option><option value={3}>3-digit (100–999)</option>{placeSettings.mode !== 'blocks' && <option value={4}>4-digit (1000–9999)</option>}</select></label>
              <NumberField label="Questions (2–20)" value={placeSettings.count} min={2} max={20} onChange={value => updatePlace('count', value)} />
            </div>
          </section> : isMoney ? <section className="settings-section"><h3>Australian money (AUD)</h3>
            <label className="number-field"><span>Activity</span><select value={moneySettings.mode} onChange={event => updateMoney('mode', event.target.value as MoneyMode)}><option value="count">Count coins &amp; notes</option><option value="change">Calculate change</option></select></label>
            <label className="number-field"><span>Denominations</span><select value={moneySettings.level} onChange={event => updateMoney('level', event.target.value as MoneyLevel)}><option value="coins-small">Coins under $2 (5c–$1)</option><option value="coins-all">All AUD coins (5c–$2)</option><option value="notes-coins">Notes &amp; coins (up to $50)</option></select></label>
            <NumberField label="Questions (2–12)" value={moneySettings.count} min={2} max={12} onChange={value => updateMoney('count', value)} />
            <p className="pool-info">Exact Australian cash rounding (5c steps)</p>
          </section> : isSymmetry ? <section className="settings-section"><h3>Symmetry &amp; rotations</h3>
            <label className="number-field"><span>Activity</span><select value={symmetrySettings.mode} onChange={event => {
              const nextMode = event.target.value as SymmetryMode
              setSymmetrySettings(prev => ({
                ...prev,
                mode: nextMode,
                count: nextMode === 'rotate-dots' ? Math.min(prev.count, 3) : Math.max(prev.count, 6),
              }))
            }}><option value="reflect-grid">Mirror reflections (shade grid)</option><option value="rotate-dots">Dot-grid rotations (spins)</option></select></label>
            {symmetrySettings.mode === 'reflect-grid' && <div className="two-fields">
              <label className="number-field"><span>Mirror line</span><select value={symmetrySettings.axis} onChange={event => updateSymmetry('axis', event.target.value as MirrorAxis)}><option value="mixed">Mixed</option><option value="vertical">Vertical</option><option value="horizontal">Horizontal</option></select></label>
              <label className="number-field"><span>Grid</span><select value={symmetrySettings.gridSize} onChange={event => updateSymmetry('gridSize', Number(event.target.value) as GridDim)}><option value={4}>4×4</option><option value={6}>6×6</option></select></label>
            </div>}
            <NumberField
              label={symmetrySettings.mode === 'reflect-grid' ? 'Puzzles (1–12)' : 'Puzzles (1–6)'}
              value={symmetrySettings.count}
              min={1}
              max={symmetrySettings.mode === 'reflect-grid' ? 12 : 6}
              onChange={value => updateSymmetry('count', value)}
            />
          </section> : isPirateAdd ? <section className="settings-section"><h3>Symbol place value (X•)</h3>
            <label className="number-field"><span>Activity</span><select value={pirateAddSettings.mode} onChange={event => updatePirateAdd('mode', event.target.value as PirateMode)}><option value="add">Add symbol numbers (regrouping)</option><option value="convert">Read symbol numbers → digits</option></select></label>
            {pirateAddSettings.mode === 'add' && <label className="number-field"><span>Regrouping (10 • → 1 X)</span><select value={pirateAddSettings.regroup} onChange={event => updatePirateAdd('regroup', event.target.value as PirateRegroup)}><option value="with">With regrouping</option><option value="any">Mixed</option><option value="without">Without regrouping</option></select></label>}
            <NumberField label="Questions (2–16)" value={pirateAddSettings.count} min={2} max={16} onChange={value => updatePirateAdd('count', value)} />
            <Check checked={pirateAddSettings.includeHundreds} onChange={value => updatePirateAdd('includeHundreds', value)}>Include hundreds (□ = 100)</Check>
          </section> : isWordProblems ? <section className="settings-section"><h3>Word problems (应用题)</h3>
            <label className="number-field"><span>Language (语言)</span><select value={wordProblemsSettings.lang} onChange={event => updateWordProblems('lang', event.target.value as WordProblemLang)}><option value="zh">中文应用题</option><option value="en">English (Australian)</option></select></label>
            <label className="number-field"><span>Steps</span><select value={wordProblemsSettings.problemType} onChange={event => updateWordProblems('problemType', event.target.value as WordProblemType)}><option value="two-step">Two-step (□ ○ □ ○ □ = □)</option><option value="one-step">One-step (□ ○ □ = □)</option><option value="mixed">Mixed</option></select></label>
            <div className="two-fields">
              <label className="number-field"><span>Range</span><select value={wordProblemsSettings.maxSum} onChange={event => updateWordProblems('maxSum', Number(event.target.value) as WordProblemRange)}><option value={20}>Within 20</option><option value={100}>Within 100</option></select></label>
              <NumberField label="Questions (1–10)" value={wordProblemsSettings.count} min={1} max={10} onChange={value => updateWordProblems('count', value)} />
            </div>
          </section> : isGraphs ? <section className="settings-section"><h3>Data &amp; graphs (NAPLAN)</h3>
            <label className="number-field"><span>Language (语言)</span><select value={graphsSettings.lang} onChange={event => updateGraphs('lang', event.target.value as GraphLang)}><option value="en">English (Australian)</option><option value="zh">中文版</option></select></label>
            <label className="number-field"><span>Chart type</span><select value={graphsSettings.chartType} onChange={event => updateGraphs('chartType', event.target.value as GraphType)}><option value="bar">Column graph (柱状图)</option><option value="pictograph">Picture graph (象形统计图)</option></select></label>
            <label className="number-field"><span>Scale (1 unit / icon =)</span><select value={graphsSettings.scale} onChange={event => updateGraphs('scale', Number(event.target.value) as GraphScale)}><option value={1}>1 (Year 1–2)</option><option value={2}>2 (Year 2–3)</option><option value={5}>5 (Year 3–4)</option></select></label>
            <p className="pool-info">5 NAPLAN-style questions · unique max &amp; min</p>
          </section> : isMeasurement ? <section className="settings-section"><h3>Measurement (测量与面积)</h3>
            <label className="number-field"><span>Language (语言)</span><select value={measurementSettings.lang} onChange={event => updateMeasurement('lang', event.target.value as MeasurementLang)}><option value="en">English (Australian)</option><option value="zh">中文版</option></select></label>
            <label className="number-field"><span>Activity</span><select value={measurementSettings.mode} onChange={event => {
              const next = event.target.value as MeasurementMode
              setMeasurementSettings(prev => ({ ...prev, mode: next, count: next === 'ruler' ? 5 : 6 }))
            }}><option value="ruler">Read the ruler (读直尺)</option><option value="area-perimeter">Area &amp; perimeter (面积与周长)</option></select></label>
            <NumberField
              label={measurementSettings.mode === 'ruler' ? 'Questions (1–10)' : 'Questions (1–12)'}
              value={measurementSettings.count}
              min={1}
              max={measurementSettings.mode === 'ruler' ? 10 : 12}
              onChange={value => updateMeasurement('count', value)}
            />
            {measurementSettings.mode === 'ruler' && <>
              <Check checked={measurementSettings.nonZeroStart} onChange={value => updateMeasurement('nonZeroStart', value)}>Non-zero start (NAPLAN style)</Check>
              <Check checked={measurementSettings.halfCm} onChange={value => updateMeasurement('halfCm', value)}>Include half cm (0.5 cm)</Check>
            </>}
          </section> : isCoordinates ? <section className="settings-section"><h3>Grid &amp; directions (NAPLAN)</h3>
            <label className="number-field"><span>Language (语言)</span><select value={coordinatesSettings.lang} onChange={event => updateCoordinates('lang', event.target.value as CoordLang)}><option value="en">English (Australian)</option><option value="zh">中文版</option></select></label>
            <label className="number-field"><span>Grid size</span><select value={coordinatesSettings.gridSize} onChange={event => updateCoordinates('gridSize', Number(event.target.value) as CoordGridSize)}><option value={5}>5×5 (A1–E5)</option><option value={6}>6×6 (A1–F6)</option></select></label>
            <p className="pool-info">5 NAPLAN / ICAS compass &amp; grid questions</p>
          </section> : <section className="settings-section"><h3>Question settings</h3><label className="field-label">Number of questions</label><NumberField label="Total (1–200)" value={settings.count} min={1} max={200} onChange={value => updateSetting('count', value)} />
            <div className="range-heading"><strong>{operation === 'division' ? 'Divisor range' : operation === 'multiplication' ? 'Factor range' : 'Operand range'}</strong><small>{operation === 'division' ? 'Numbers to divide by (non-zero)' : operation === 'multiplication' ? 'Numbers multiplied together' : 'Numbers used in each calculation'}</small></div><div className="two-fields"><NumberField label="Min" value={settings.operandMin} min={operation === 'division' ? 1 : rangeMinimum} max={100} onChange={value => updateSetting('operandMin', value)} /><NumberField label="Max" value={settings.operandMax} min={operation === 'division' ? 1 : rangeMinimum} max={100} onChange={value => updateSetting('operandMax', value)} /></div>
            <div className="range-heading"><strong>{operation === 'division' ? 'Quotient (answer) range' : 'Answer range'}</strong><small>{operation === 'division' ? 'Exact whole-number result' : `Result of each ${operation}`}</small></div><div className="two-fields"><NumberField label="Min" value={settings.answerMin} min={rangeMinimum} max={operation === 'multiplication' ? 1000 : 100} onChange={value => updateSetting('answerMin', value)} /><NumberField label="Max" value={settings.answerMax} min={rangeMinimum} max={operation === 'multiplication' ? 1000 : 100} onChange={value => updateSetting('answerMax', value)} /></div>
            <p className="pool-info">{arithmeticResult.available} available {(operation === 'addition' || operation === 'multiplication') && settings.equivalentPairs ? 'unique pairs' : 'ordered pairs'}</p>
          </section>}
          {!isWordSearch && !isMaze && !isControl && !isCharts && !isPaper && !isMatching && !isRecognition && !isGraphs && !isCoordinates && <section className="settings-section"><h3>Worksheet layout</h3>
            {isDotNumber ? <>
              <NumberField label="Label size (pt)" min={8} max={24} value={dotNumberSettings.labelSize} onChange={value => updateDotNumber('labelSize', value)} />
              <Check checked={dotNumberSettings.showDetails} onChange={value => updateDotNumber('showDetails', value)}>Show scene &amp; details</Check>
              <Check checked={dotNumberSettings.showGuide} onChange={value => updateDotNumber('showGuide', value)}>Show faint guide outline</Check>
            </> : isDotLetter ? <>
              <NumberField label="Label size (pt)" min={8} max={24} value={dotLetterSettings.labelSize} onChange={value => updateDotLetter('labelSize', value)} />
              <Check checked={dotLetterSettings.showDetails} onChange={value => updateDotLetter('showDetails', value)}>Show scene &amp; details</Check>
              <Check checked={dotLetterSettings.showGuide} onChange={value => updateDotLetter('showGuide', value)}>Show faint guide outline</Check>
            </> : isLetterTrace ? <>
              <label className="number-field"><span>Trace style</span><select value={letterTraceSettings.traceStyle} onChange={event => updateLetterTrace('traceStyle', event.target.value as TraceStrokeStyle)}><option value="dashed">Dashed guide</option><option value="gray">Light gray</option><option value="hollow">Hollow outline</option><option value="center">Dotted center path</option></select></label>
              <label className="number-field"><span>Grid lines</span><select value={letterTraceSettings.gridStyle} onChange={event => updateLetterTrace('gridStyle', event.target.value as TraceGridStyle)}><option value="four-line">4-line (with descender)</option><option value="three-line">3-line (top/mid/base)</option><option value="blank">Baseline only</option></select></label>
              <NumberField label="Copies / row (2–8)" min={2} max={8} value={letterTraceSettings.practiceCopies} onChange={value => updateLetterTrace('practiceCopies', value)} />
              <Check checked={letterTraceSettings.showStrokeOrder} onChange={value => updateLetterTrace('showStrokeOrder', value)}>Show stroke order numbers</Check>
            </> : isNumberTrace ? <>
              <label className="number-field"><span>Trace style</span><select value={numberTraceSettings.traceStyle} onChange={event => updateNumberTrace('traceStyle', event.target.value as TraceStrokeStyle)}><option value="dashed">Dashed guide</option><option value="gray">Light gray</option><option value="hollow">Hollow outline</option><option value="center">Dotted center path</option></select></label>
              <label className="number-field"><span>Grid lines</span><select value={numberTraceSettings.gridStyle} onChange={event => updateNumberTrace('gridStyle', event.target.value as TraceGridStyle)}><option value="three-line">3-line (top/mid/base)</option><option value="four-line">4-line (with descender)</option><option value="blank">Baseline only</option></select></label>
              <NumberField label="Copies / row (2–8)" min={2} max={8} value={numberTraceSettings.practiceCopies} onChange={value => updateNumberTrace('practiceCopies', value)} />
              <Check checked={numberTraceSettings.showStrokeOrder} onChange={value => updateNumberTrace('showStrokeOrder', value)}>Show stroke order numbers</Check>
            </> : isHanzi ? <>
              <label className="number-field"><span>格型</span><select value={hanziSettings.gridStyle} onChange={event => updateHanzi('gridStyle', event.target.value as HanziGridStyle)}><option value="tian">田字格</option><option value="mi">米字格</option><option value="blank">方格</option></select></label>
              <label className="number-field"><span>描红样式</span><select value={hanziSettings.traceStyle} onChange={event => updateHanzi('traceStyle', event.target.value as HanziTraceStyle)}><option value="gray">浅灰描红</option><option value="hollow">空心描红</option><option value="blank">空白临摹</option></select></label>
              <NumberField label="每行格数 (4–12)" min={4} max={12} value={hanziSettings.boxesPerRow} onChange={value => updateHanzi('boxesPerRow', value)} />
              <Check checked={hanziSettings.showStrokeOrder} onChange={value => updateHanzi('showStrokeOrder', value)}>显示逐笔笔顺</Check>
              <Check checked={hanziSettings.showPinyin} onChange={value => updateHanzi('showPinyin', value)}>显示拼音与笔画数</Check>
            </> : isCounting ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : isCompare ? <>
              <NumberField label="Font (pt, 16–32)" min={16} max={32} value={page.fontSize} onChange={value => updatePage('fontSize', value)} />
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : isBonds ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : isFractions ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : isTime ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show clock numbers</Check>
            </> : isPlace ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : isMoney ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : isSymmetry ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show puzzle numbers</Check>
            </> : isPirateAdd ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : isWordProblems ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : isMeasurement ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : isPatterns ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : isCrossSum ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show puzzle numbers</Check>
            </> : isCalcudoku ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show puzzle numbers</Check>
            </> : isSudoku ? <>
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show puzzle numbers</Check>
            </> : isWordSearch ? null : isNumberLine || isLineArithmetic ? <>
              <NumberField label="Font (pt)" min={12} max={24} value={page.fontSize} onChange={value => updatePage('fontSize', value)} />
              <Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check>
            </> : <>
              <div className="two-fields"><NumberField label="Font (pt)" min={16} max={40} value={page.fontSize} onChange={value => updatePage('fontSize', value)} /><label className="number-field"><span>Columns</span><select value={page.columns} onChange={event => updatePage('columns', Number(event.target.value))}>{(isMissing ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3]).map(value => <option key={value}>{value}</option>)}</select></label></div>
              {isMissing ? <NumberField label="Max cells per page (0 = auto)" min={0} max={200} value={missingSettings.cellsPerPage} onChange={value => updateMissing('cellsPerPage', value)} /> : <><label className="number-field"><span>Answer space</span><select value={page.answerStyle} onChange={event => updatePage('answerStyle', event.target.value as PageSettings['answerStyle'])}><option value="line">Writing line</option><option value="box">Box</option><option value="blank">Blank space</option></select></label><Check checked={page.showNumbers} onChange={value => updatePage('showNumbers', value)}>Show question numbers</Check></>}
            </>}
          </section>}
          <details className="settings-section advanced"><summary>Advanced settings</summary><div className="advanced-content">
            {isMissing ? <Check checked={missingSettings.keepEndpoints} onChange={value => updateMissing('keepEndpoints', value)}>Keep the first and last numbers visible</Check> : isNumberLine ? <>
              <Check checked={numberLineSettings.allowNegative} onChange={value => updateNumberLine('allowNegative', value)}>Allow negative numbers</Check>
              <Check checked={numberLineSettings.showArrows} onChange={value => updateNumberLine('showArrows', value)}>Show arrows at ends</Check>
              {numberLineSettings.mode === 'missing' && <Check checked={numberLineSettings.keepEndpoints} onChange={value => updateNumberLine('keepEndpoints', value)}>Keep the first and last numbers visible</Check>}
            </> : isLineArithmetic ? <>
              <Check checked={lineArithmeticSettings.showStartDot} onChange={value => updateLineArithmetic('showStartDot', value)}>Show starting dot</Check>
              <Check checked={lineArithmeticSettings.showArrows} onChange={value => updateLineArithmetic('showArrows', value)}>Show arrows at ends</Check>
              <Check checked={lineArithmeticSettings.allowZero} onChange={value => updateLineArithmetic('allowZero', value)}>Allow zero jumps</Check>
              <Check checked={lineArithmeticSettings.allowRepeats} onChange={value => updateLineArithmetic('allowRepeats', value)}>Allow repeated questions</Check>
            </> : isDotNumber ? <>
              <Check checked={dotNumberSettings.closed} onChange={value => updateDotNumber('closed', value)}>Close outline on answer key</Check>
            </> : isDotLetter ? <>
              <Check checked={dotLetterSettings.closed} onChange={value => updateDotLetter('closed', value)}>Close outline on answer key</Check>
            </> : (isLetterTrace || isNumberTrace || isHanzi || isCounting || isCompare || isBonds || isWordSearch || isSudoku || isPatterns || isMaze || isControl || isCharts || isPaper || isCalcudoku || isCrossSum || isMatching || isRecognition || isFractions || isTime || isPlace || isMoney || isSymmetry || isPirateAdd || isWordProblems || isGraphs || isMeasurement || isCoordinates) ? null : <><Check checked={settings.allowZero} onChange={value => updateSetting('allowZero', value)}>{operation === 'division' ? 'Allow zero quotient' : 'Allow zero operands'}</Check>{(operation === 'addition' || operation === 'subtraction') && <Check checked={settings.allowNegative} onChange={value => updateSetting('allowNegative', value)}>Allow negative numbers</Check>}<Check checked={settings.allowRepeats} onChange={value => updateSetting('allowRepeats', value)}>Allow repeated questions</Check>{(operation === 'addition' || operation === 'multiplication') && <Check checked={settings.equivalentPairs} onChange={value => updateSetting('equivalentPairs', value)}>{operation === 'multiplication' ? 'Treat 3 × 4 and 4 × 3 as duplicates' : 'Treat 2 + 3 and 3 + 2 as duplicates'}</Check>}{(operation === 'addition' || operation === 'subtraction') && <label className="number-field"><span>{operation === 'addition' ? 'Carrying' : 'Borrowing'}</span><select value={settings.regrouping} onChange={event => updateSetting('regrouping', event.target.value as Regrouping)}><option value="any">Any</option><option value="without">Without {operations[operation].regrouping}</option><option value="with">With {operations[operation].regrouping}</option></select></label>}</>}
            <div className="two-fields"><NumberField label="Margin (mm)" min={10} max={25} value={page.margin} onChange={value => updatePage('margin', value)} />{!isMissing && !isNumberLine && !isLineArithmetic && !isDotToDot && !isLetterTrace && !isNumberTrace && !isHanzi && !isCounting && !isCompare && !isBonds && !isWordSearch && !isSudoku && !isPatterns && !isMaze && !isControl && !isCharts && !isPaper && !isCalcudoku && !isCrossSum && !isMatching && !isRecognition && !isFractions && !isTime && !isPlace && !isMoney && !isSymmetry && !isPirateAdd && !isWordProblems && !isGraphs && !isMeasurement && !isCoordinates && <NumberField label="Answer (mm)" min={20} max={45} value={page.answerWidth} onChange={value => updatePage('answerWidth', value)} />}</div>
            <Check checked={page.showTitle} onChange={value => updatePage('showTitle', value)}>Show title</Check>
            {page.showTitle && <label className="number-field"><span>Worksheet title</span><input type="text" value={worksheetTitle} maxLength={55} onChange={event => setCustomTitles(previous => ({ ...previous, [tool]: event.target.value }))} /></label>}
            <Check checked={page.showName} onChange={value => updatePage('showName', value)}>Name field</Check>
            <Check checked={page.showDate} onChange={value => updatePage('showDate', value)}>Date field</Check>
            <p className="seed">Seed: {seed}</p>
          </div></details>
          <section className="settings-section"><h3>Save preset</h3>
            <label className="number-field"><span>Preset name</span><input type="text" value={presetName} maxLength={50} placeholder={worksheetTitle} onChange={event => setPresetName(event.target.value)} /></label>
            <label className="number-field"><span>Save mode</span><select value={presetKind} onChange={event => setPresetKind(event.target.value as PresetKind)}><option value="template">Reusable settings (new questions)</option><option value="exact">Exact worksheet (lock seed)</option></select></label>
            <div className="preset-save-row"><button className="button" onClick={handleSavePreset} disabled={!!error}>Save to My Presets</button></div>
          </section>
          <section className="settings-section"><h3>Print options</h3>
            {supportsPack && <label className="number-field"><span>Practice pack (batch days)</span><select value={packDays} onChange={event => setPackDays(Number(event.target.value) as 1 | 3 | 5 | 7 | 10)}><option value={1}>Single worksheet (1 version)</option><option value={3}>3-day pack (Day 1–3)</option><option value={5}>5-day pack (Mon–Fri)</option><option value={7}>7-day pack (Full week)</option><option value={10}>10-day pack (2 weeks)</option></select></label>}
            {effectivePackDays > 1 && <p className="pool-info">{effectivePackDays} unique daily versions · {packEntries.reduce((sum, e) => sum + e.layout.pages.length, 0)} worksheet pages</p>}
            <label className="number-field"><span>Pages to print</span><select value={printMode} onChange={event => setPrintMode(event.target.value as typeof printMode)}><option value="worksheet">Worksheet only</option><option value="both">Worksheet &amp; answer key</option><option value="answers">Answer key only</option></select></label><p className="print-note">A4 portrait · Actual size (100%)</p></section>
        </aside>
      </div>
    </div>
    {!error && <div className="print-pages">{printMode !== 'answers' && renderPages(false)}{printMode !== 'worksheet' && renderPages(true)}</div>}
  </>
}
export default App
