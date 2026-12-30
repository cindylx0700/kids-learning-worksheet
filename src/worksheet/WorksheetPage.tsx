import type { CSSProperties } from 'react'
import { formatEquation } from '../generators/arithmetic/generate'
import type { ArithmeticQuestion } from '../generators/arithmetic/generate'
import type { MissingNumberCell } from '../generators/missing/generate'
import { formatSigned } from '../generators/numberLine/generate'
import type { NumberLineQuestion } from '../generators/numberLine/generate'
import type { LineArithmeticQuestion } from '../generators/lineArithmetic/generate'
import type { DotToDotQuestion } from '../generators/dotToDot/generate'
import type { TraceGroupQuestion } from '../generators/tracing/generate'
import type { HanziQuestion } from '../generators/hanzi/generate'
import type { CountingIcon, CountingQuestion } from '../generators/counting/generate'
import type { CompareQuestion } from '../generators/compare/generate'
import type { BondsQuestion } from '../generators/bonds/generate'
import type { WordSearchQuestion } from '../generators/wordSearch/generate'
import type { SudokuIcon, SudokuQuestion } from '../generators/sudoku/generate'
import type { PatternQuestion } from '../generators/patterns/generate'
import type { MazeQuestion } from '../generators/maze/generate'
import type { ControlRowQuestion } from '../generators/control/generate'
import type { ChartQuestion, PaperQuestion } from '../generators/chartsPaper/generate'
import type { CalcudokuQuestion } from '../generators/calcudoku/generate'
import type { CrossSumQuestion } from '../generators/crossSum/generate'
import type { MatchingQuestion } from '../generators/matching/generate'
import type { RecognitionQuestion } from '../generators/recognition/generate'
import type { FractionQuestion, FractionValue } from '../generators/fractions/generate'
import type { TimeQuestion } from '../generators/time/generate'
import type { PlaceValueQuestion } from '../generators/placeValue/generate'
import { formatAud, formatAudDollarValue } from '../generators/money/generate'
import type { AudDenom, MoneyQuestion } from '../generators/money/generate'
import type { SymmetryQuestion } from '../generators/symmetry/generate'
import type { PirateAddQuestion } from '../generators/pirateAdd/generate'
import type { WordProblemQuestion } from '../generators/wordProblems/generate'
import type { GraphQuestion } from '../generators/graphs/generate'
import type { MeasurementQuestion } from '../generators/measurement/generate'
import type { CoordinatesQuestion } from '../generators/coordinates/generate'
import type { PageSettings } from './layout'
import './worksheet.scss'

interface Props {
  questions: ArithmeticQuestion[] | MissingNumberCell[] | NumberLineQuestion[] | LineArithmeticQuestion[] | DotToDotQuestion[] | TraceGroupQuestion[] | HanziQuestion[] | CountingQuestion[] | CompareQuestion[] | BondsQuestion[] | WordSearchQuestion[] | SudokuQuestion[] | PatternQuestion[] | MazeQuestion[] | ControlRowQuestion[] | ChartQuestion[] | PaperQuestion[] | CalcudokuQuestion[] | CrossSumQuestion[] | MatchingQuestion[] | RecognitionQuestion[] | FractionQuestion[] | TimeQuestion[] | PlaceValueQuestion[] | MoneyQuestion[] | SymmetryQuestion[] | PirateAddQuestion[] | WordProblemQuestion[] | GraphQuestion[] | MeasurementQuestion[] | CoordinatesQuestion[]
  settings: PageSettings
  title: string
  answers: boolean
  offset: number
  columns?: number
  fontSize?: number
  hanziBoxSize?: number
  dayLabel?: string
}

function NumberLineItem({ question, index, offset, showNumbers, answers, fontSize }: {
  question: NumberLineQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
  fontSize: number
}) {
  const { ticks, showArrows, prompt } = question
  const viewWidth = 640
  const padX = showArrows ? 34 : 22
  const lineY = prompt ? 46 : 32
  const viewHeight = lineY + 56
  const usableWidth = viewWidth - padX * 2
  const stepX = ticks.length > 1 ? usableWidth / (ticks.length - 1) : 0
  const fontPx = fontSize * 1.15
  const boxWidth = Math.min(Math.max(24, stepX - 6), 44)
  const boxHeight = Math.max(24, fontPx + 10)

  return <div className="number-line-item">
    <div className="number-line-header">
      {showNumbers && <small className="number-line-num">{offset + index + 1}.</small>}
      {prompt && <span className="number-line-prompt">{prompt}</span>}
    </div>
    <svg className="number-line-svg" viewBox={`0 0 ${viewWidth} ${viewHeight}`} role="img" aria-label={prompt || 'Number line'}>
      <line x1={showArrows ? 10 : padX} y1={lineY} x2={showArrows ? viewWidth - 10 : viewWidth - padX} y2={lineY} stroke="#111" strokeWidth="2.2" />
      {showArrows && <>
        <polyline points={`18,${lineY - 6} 9,${lineY} 18,${lineY + 6}`} fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={`${viewWidth - 18},${lineY - 6} ${viewWidth - 9},${lineY} ${viewWidth - 18},${lineY + 6}`} fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </>}
      {ticks.map((tick, tickIndex) => {
        const x = padX + tickIndex * stepX
        const label = formatSigned(tick.value)
        const showTargetAnswer = answers && tick.isTarget
        return <g key={tickIndex}>
          <line x1={x} y1={lineY - 8} x2={x} y2={lineY + 8} stroke="#111" strokeWidth={tick.isAnchor ? '2.6' : '2'} />
          {showTargetAnswer && <circle cx={x} cy={lineY} r="5.5" fill="#111" />}
          {tick.blank ? <>
            <rect
              x={x - boxWidth / 2}
              y={lineY + 14}
              width={boxWidth}
              height={boxHeight}
              rx="3"
              fill="white"
              stroke="#222"
              strokeWidth="1.5"
            />
            {answers && <text
              x={x}
              y={lineY + 14 + boxHeight / 2 + fontPx * 0.34}
              textAnchor="middle"
              fontSize={fontPx}
              fontWeight="700"
              textDecoration="underline"
              fill="#111"
            >{label}</text>}
          </> : (tick.labelVisible || showTargetAnswer) && <text
            x={x}
            y={lineY + 18 + fontPx * 0.85}
            textAnchor="middle"
            fontSize={fontPx}
            fontWeight={tick.isAnchor || showTargetAnswer ? '700' : '400'}
            textDecoration={showTargetAnswer ? 'underline' : undefined}
            fill="#111"
          >{label}</text>}
        </g>
      })}
    </svg>
  </div>
}

function LineArithmeticItem({ question, index, offset, showNumbers, answers, fontSize }: {
  question: LineArithmeticQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
  fontSize: number
}) {
  const { operation, left, right, answer, ticks, taskMode, jumpStyle, showStartDot, showArrows } = question
  const symbol = operation === 'addition' ? '+' : '−'
  const showJumps = answers || taskMode === 'find-end' || taskMode === 'write-equation' || taskMode === 'example'
  const showEnd = answers || taskMode === 'example'
  const showEquationValues = answers || taskMode !== 'write-equation'
  const showAnswerValue = answers || taskMode === 'example'

  const viewWidth = 640
  const padX = showArrows ? 34 : 22
  const lineY = 58
  const viewHeight = lineY + 42
  const usableWidth = viewWidth - padX * 2
  const stepX = ticks.length > 1 ? usableWidth / (ticks.length - 1) : 0
  const fontPx = fontSize * 1.15
  const minTick = ticks[0]
  const xFor = (value: number) => padX + (value - minTick) * stepX
  const dir = operation === 'addition' ? 1 : -1

  const renderArc = (fromVal: number, toVal: number, arcHeight: number, key: string, label?: string) => {
    const x1 = xFor(fromVal)
    const x2 = xFor(toVal)
    const midX = (x1 + x2) / 2
    const controlY = lineY - arcHeight * 2
    const apexY = lineY - arcHeight
    const arrowDx = dir * 6
    const arrowY = lineY - 7
    return <g key={key}>
      <path d={`M ${x1} ${lineY - 4} Q ${midX} ${controlY} ${x2} ${lineY - 4}`} fill="none" stroke="#111" strokeWidth="2" />
      <polyline
        points={`${x2 - arrowDx - dir * 1},${arrowY - 3} ${x2},${lineY - 4} ${x2 - arrowDx + dir * 2},${arrowY + 2}`}
        fill="none"
        stroke="#111"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {label && <text x={midX} y={apexY - 5} textAnchor="middle" fontSize={Math.max(12, fontPx * 0.85)} fontWeight="700" fill="#111">{label}</text>}
    </g>
  }

  return <div className="number-line-item line-arithmetic-item">
    <div className="number-line-header line-arithmetic-equation">
      {showNumbers && <small className="number-line-num">{offset + index + 1}.</small>}
      {showEquationValues ? <>
        <span>{left} {symbol} {right} =</span>
        <span className={`line-blank ${showAnswerValue ? 'filled' : ''}`}>{showAnswerValue ? answer : ''}</span>
      </> : <>
        <span className={`line-blank ${answers ? 'filled' : ''}`}>{answers ? left : ''}</span>
        <span>{symbol}</span>
        <span className={`line-blank ${answers ? 'filled' : ''}`}>{answers ? right : ''}</span>
        <span>=</span>
        <span className={`line-blank ${answers ? 'filled' : ''}`}>{answers ? answer : ''}</span>
      </>}
    </div>
    <svg className="number-line-svg" viewBox={`0 0 ${viewWidth} ${viewHeight}`} role="img" aria-label={`${left} ${symbol} ${right}`}>
      <line x1={showArrows ? 10 : padX} y1={lineY} x2={showArrows ? viewWidth - 10 : viewWidth - padX} y2={lineY} stroke="#111" strokeWidth="2.2" />
      {showArrows && <>
        <polyline points={`18,${lineY - 6} 9,${lineY} 18,${lineY + 6}`} fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={`${viewWidth - 18},${lineY - 6} ${viewWidth - 9},${lineY} ${viewWidth - 18},${lineY + 6}`} fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </>}
      {showJumps && right > 0 && (jumpStyle === 'single'
        ? renderArc(left, answer, 30, 'single', `${symbol}${right}`)
        : Array.from({ length: right }, (_, stepIndex) => {
            const fromVal = left + stepIndex * dir
            const toVal = fromVal + dir
            return renderArc(fromVal, toVal, 22, `hop-${stepIndex}`)
          }))}
      {ticks.map((value, tickIndex) => {
        const x = padX + tickIndex * stepX
        const isStart = value === left && (showStartDot || showJumps)
        const isEnd = value === answer && showEnd
        return <g key={value}>
          <line x1={x} y1={lineY - 7} x2={x} y2={lineY + 7} stroke="#111" strokeWidth="2" />
          {isStart && <circle cx={x} cy={lineY} r="4.5" fill="white" stroke="#111" strokeWidth="2.2" />}
          {isEnd && <circle cx={x} cy={lineY} r="5.5" fill="#111" />}
          <text
            x={x}
            y={lineY + 18 + fontPx * 0.8}
            textAnchor="middle"
            fontSize={fontPx}
            fontWeight={isEnd ? '700' : '400'}
            textDecoration={isEnd ? 'underline' : undefined}
            fill="#111"
          >{value}</text>
        </g>
      })}
    </svg>
  </div>
}

function DotToDotItem({ question, answers }: { question: DotToDotQuestion; answers: boolean }) {
  const { points, closed, showGuide, showDetails, labelSize, details, shapeLabel } = question
  const pathPoints = points.map(point => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ')
  const pathD = points.length > 0
    ? `M ${points.map(point => `${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' L ')}${closed ? ' Z' : ''}`
    : ''
  const fontPx = labelSize * 1.55
  const dotRadius = points.length > 70 ? 4.5 : points.length > 40 ? 5.5 : 6.5

  return <div className="dot-to-dot-item">
    <svg className="dot-to-dot-svg" viewBox="0 0 1000 1000" role="img" aria-label={`Dot to dot ${shapeLabel}`}>
      {showDetails && details.map((detail, index) => {
        const stroke = detail.strokeWidth === 0 ? 'none' : '#777'
        const strokeWidth = detail.strokeWidth ?? 3.5
        const fill = detail.fill ?? 'none'
        if (detail.kind === 'circle') {
          return <circle key={index} cx={detail.cx} cy={detail.cy} r={detail.r} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
        }
        if (detail.kind === 'ellipse') {
          return <ellipse key={index} cx={detail.cx} cy={detail.cy} rx={detail.rx} ry={detail.ry} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
        }
        return <path key={index} d={detail.d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      })}
      {!answers && showGuide && pathD && <path d={pathD} fill="none" stroke="#bbb" strokeWidth="3" strokeDasharray="10 10" />}
      {answers && pathPoints && (closed
        ? <polygon points={pathPoints} fill="none" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
        : <polyline points={pathPoints} fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />)}
      {points.map((point, index) => <g key={index}>
        {index === 0 && <circle cx={point.x} cy={point.y} r={dotRadius + 6} fill="none" stroke="#111" strokeWidth="2.5" />}
        <circle cx={point.x} cy={point.y} r={dotRadius} fill="#111" />
        <text
          x={point.labelX}
          y={point.labelY + fontPx * 0.35}
          textAnchor="middle"
          fontSize={fontPx}
          fontWeight={index === 0 ? '700' : '600'}
          fill="#111"
        >{point.label}</text>
      </g>)}
    </svg>
  </div>
}

function LetterTraceItem({ question, answers, totalRowsOnPage, margin }: {
  question: TraceGroupQuestion
  answers: boolean
  totalRowsOnPage: number
  margin: number
}) {
  const { glyphs, rows, gridStyle, traceStyle, showStrokeOrder, practiceCopies } = question
  const rowHeight = 160
  const topOffset = 12
  // Compute SVG width from actual A4 printable aspect ratio so grid lines always span 100% width
  const printableWidthMm = 210 - margin * 2
  const approxRowHeightMm = Math.min(36, Math.max(18, (240 - margin * 2) / Math.max(1, totalRowsOnPage)))
  const viewWidth = Math.round(rowHeight * (printableWidthMm / approxRowHeightMm))
  const unitWidth = glyphs.reduce((sum, g) => sum + g.width, 0) + (glyphs.length > 1 ? 10 : 0)
  const usableWidth = viewWidth - 28
  const slotWidth = Math.max(unitWidth + 22, Math.floor(usableWidth / practiceCopies))

  const renderGlyph = (glyph: TraceGroupQuestion['glyphs'][number], offsetX: number, isModel: boolean, key: string) => {
    const strokeColor = isModel ? '#111' : traceStyle === 'gray' ? '#b8b8b8' : traceStyle === 'hollow' ? '#222' : '#777'
    const strokeWidth = isModel ? 8 : traceStyle === 'center' ? 3 : traceStyle === 'hollow' ? 12 : 7
    const dashArray = !isModel && traceStyle === 'dashed' ? '9 7' : !isModel && traceStyle === 'center' ? '2 7' : undefined

    return <g key={key} transform={`translate(${offsetX}, ${topOffset})`}>
      {glyph.strokes.map((stroke, strokeIndex) => {
        // Offset badge slightly if another earlier stroke starts at the exact same point
        const dupCount = glyph.strokes.slice(0, strokeIndex).filter(
          prev => Math.hypot(prev.start[0] - stroke.start[0], prev.start[1] - stroke.start[1]) < 12,
        ).length
        const badgeX = stroke.start[0] + dupCount * 16
        const badgeY = stroke.start[1] - dupCount * 4
        return <g key={strokeIndex}>
          <path
            d={stroke.d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={dashArray}
          />
          {!isModel && traceStyle === 'hollow' && <path
            d={stroke.d}
            fill="none"
            stroke="white"
            strokeWidth={strokeWidth - 4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />}
          {isModel && showStrokeOrder && <>
            {stroke.dir && (() => {
              const [dx, dy] = stroke.dir
              const len = Math.hypot(dx, dy) || 1
              const ux = dx / len
              const uy = dy / len
              const px = -uy
              const py = ux
              const startX = badgeX + ux * 10
              const startY = badgeY + uy * 10
              const tipX = badgeX + ux * 32
              const tipY = badgeY + uy * 32
              const headBaseX = badgeX + ux * 20
              const headBaseY = badgeY + uy * 20
              const headPoints = `${tipX},${tipY} ${headBaseX + px * 7},${headBaseY + py * 7} ${headBaseX - px * 7},${headBaseY - py * 7}`
              return <g>
                <line x1={startX} y1={startY} x2={headBaseX} y2={headBaseY} stroke="white" strokeWidth="6.5" strokeLinecap="round" />
                <polygon points={headPoints} fill="white" stroke="white" strokeWidth="3" strokeLinejoin="round" />
                <line x1={startX} y1={startY} x2={headBaseX} y2={headBaseY} stroke="#d9381e" strokeWidth="3.6" strokeLinecap="round" />
                <polygon points={headPoints} fill="#d9381e" />
              </g>
            })()}
            <circle cx={badgeX} cy={badgeY} r="10.5" fill="#d9381e" stroke="white" strokeWidth="2" />
            <text
              x={badgeX}
              y={badgeY + 4}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="white"
            >{strokeIndex + 1}</text>
          </>}
        </g>
      })}
    </g>
  }

  return <div className="trace-group">
    {Array.from({ length: rows }, (_, rowIndex) => {
      return <svg key={rowIndex} className="trace-row-svg" viewBox={`0 0 ${viewWidth} ${rowHeight}`} role="img" aria-label={`Tracing row for ${question.label}`}>
        {gridStyle !== 'blank' && <>
          <line x1="0" y1={topOffset} x2={viewWidth} y2={topOffset} stroke="#9aa7a0" strokeWidth="1.6" />
          <line x1="0" y1={topOffset + 50} x2={viewWidth} y2={topOffset + 50} stroke="#9aa7a0" strokeWidth="1.4" strokeDasharray="8 6" />
        </>}
        <line x1="0" y1={topOffset + 100} x2={viewWidth} y2={topOffset + 100} stroke="#444" strokeWidth="2" />
        {gridStyle === 'four-line' && <line x1="0" y1={topOffset + 140} x2={viewWidth} y2={topOffset + 140} stroke="#c3cdc7" strokeWidth="1.3" />}

        {Array.from({ length: practiceCopies }, (_, copyIndex) => {
          const isModel = answers || (rowIndex === 0 && copyIndex === 0)
          let cursorX = 14 + copyIndex * slotWidth
          if (cursorX + unitWidth > viewWidth - 6) return null
          return <g key={copyIndex}>
            {glyphs.map((glyph, glyphIndex) => {
              const node = renderGlyph(glyph, cursorX, isModel, `${copyIndex}-${glyphIndex}`)
              cursorX += glyph.width + 10
              return node
            })}
          </g>
        })}
      </svg>
    })}
  </div>
}

function HanziBox({ strokes, gridStyle, mode, highlightStroke }: {
  strokes: string[]
  gridStyle: HanziQuestion['gridStyle']
  mode: 'model' | 'gray' | 'hollow' | 'blank' | 'step'
  highlightStroke?: number
}) {
  return <svg className="hanzi-box-svg" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="1" y="1" width="98" height="98" fill="white" stroke="#444" strokeWidth="1.8" />
    {gridStyle !== 'blank' && <>
      <line x1="50" y1="1" x2="50" y2="99" stroke="#b8c4bc" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="1" y1="50" x2="99" y2="50" stroke="#b8c4bc" strokeWidth="1" strokeDasharray="4 4" />
    </>}
    {gridStyle === 'mi' && <>
      <line x1="1" y1="1" x2="99" y2="99" stroke="#cbd5ce" strokeWidth="0.9" strokeDasharray="4 4" />
      <line x1="99" y1="1" x2="1" y2="99" stroke="#cbd5ce" strokeWidth="0.9" strokeDasharray="4 4" />
    </>}
    <g transform="translate(5, 86) scale(0.088, -0.088)">
      {mode === 'step' && typeof highlightStroke === 'number' && strokes.slice(0, highlightStroke + 1).map((d, i) => (
        <path
          key={i}
          d={d}
          fill={i === highlightStroke ? '#d9381e' : '#111'}
        />
      ))}
      {mode !== 'step' && mode !== 'blank' && strokes.map((d, i) => (
        <path
          key={i}
          d={d}
          fill={mode === 'model' ? '#111' : mode === 'gray' ? '#c2c8c4' : 'none'}
          stroke={mode === 'hollow' ? '#444' : 'none'}
          strokeWidth={mode === 'hollow' ? 18 : 0}
        />
      ))}
    </g>
  </svg>
}

function HanziItem({ question, answers, boxSizeMm }: { question: HanziQuestion; answers: boolean; boxSizeMm?: number }) {
  const { char, pinyin, strokes, rows, boxesPerRow, gridStyle, traceStyle, showPinyin, showStrokeOrder } = question
  const boxStyle = boxSizeMm ? { gridTemplateColumns: `repeat(${boxesPerRow}, ${boxSizeMm.toFixed(2)}mm)` } : { gridTemplateColumns: `repeat(${boxesPerRow}, minmax(0, 1fr))` }
  return <div className="hanzi-block" aria-label={`Hanzi practice for ${char}`}>
    {(showPinyin || showStrokeOrder) && <div className="hanzi-meta">
      {showPinyin && <span className="hanzi-pinyin">{pinyin} <small>({strokes.length} 笔)</small></span>}
      {showStrokeOrder && <div className="hanzi-steps">
        {strokes.map((_, stepIndex) => <div className="hanzi-step-box" key={stepIndex}>
          <HanziBox strokes={strokes} gridStyle={gridStyle} mode="step" highlightStroke={stepIndex} />
        </div>)}
      </div>}
    </div>}
    <div className="hanzi-rows">
      {Array.from({ length: rows }, (_, rowIndex) => <div
        className="hanzi-row"
        key={rowIndex}
        style={boxStyle}
      >
        {Array.from({ length: boxesPerRow }, (_, colIndex) => {
          const isModel = answers || (rowIndex === 0 && colIndex === 0)
          const boxMode = isModel ? 'model' : traceStyle
          return <HanziBox key={colIndex} strokes={strokes} gridStyle={gridStyle} mode={boxMode} />
        })}
      </div>)}
    </div>
  </div>
}

function CountingIconGlyph({ icon, x, y, size }: { icon: CountingIcon | SudokuIcon; x: number; y: number; size: number }) {
  const s = size / 24
  return <g transform={`translate(${x - size / 2}, ${y - size / 2}) scale(${s})`}>
    {icon === 'apple' && <>
      <path d="M 12 6 C 8 4 4 7 4 12 C 4 17 7 21 10 21 C 11 21 11.5 20.5 12 20.5 C 12.5 20.5 13 21 14 21 C 17 21 20 17 20 12 C 20 7 16 4 12 6 Z" fill="#f2f4f2" stroke="#111" strokeWidth="1.8" />
      <path d="M 12 6 Q 13 2 16 2" fill="none" stroke="#111" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 12 5 Q 9 2 8 4" fill="none" stroke="#111" strokeWidth="1.4" strokeLinecap="round" />
    </>}
    {icon === 'star' && <polygon points="12,2 15,9 22,9.5 16.5,14 18.2,21 12,17.2 5.8,21 7.5,14 2,9.5 9,9" fill="#f2f4f2" stroke="#111" strokeWidth="1.8" strokeLinejoin="round" />}
    {icon === 'heart' && <path d="M 12 20 C 5 15 3 11 3 8 C 3 5 5.5 3 8 3 C 10 3 11.2 4.2 12 5.5 C 12.8 4.2 14 3 16 3 C 18.5 3 21 5 21 8 C 21 11 19 15 12 20 Z" fill="#f2f4f2" stroke="#111" strokeWidth="1.8" strokeLinejoin="round" />}
    {icon === 'fish' && <>
      <path d="M 21 12 C 17 7 10 6 6 12 C 10 18 17 17 21 12 Z" fill="#f2f4f2" stroke="#111" strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="6,12 2,8 2,16" fill="#f2f4f2" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="16.5" cy="10.8" r="1.3" fill="#111" />
    </>}
    {icon === 'flower' && <>
      <circle cx="12" cy="6" r="3.5" fill="#f2f4f2" stroke="#111" strokeWidth="1.5" />
      <circle cx="18" cy="10.5" r="3.5" fill="#f2f4f2" stroke="#111" strokeWidth="1.5" />
      <circle cx="15.5" cy="17.5" r="3.5" fill="#f2f4f2" stroke="#111" strokeWidth="1.5" />
      <circle cx="8.5" cy="17.5" r="3.5" fill="#f2f4f2" stroke="#111" strokeWidth="1.5" />
      <circle cx="6" cy="10.5" r="3.5" fill="#f2f4f2" stroke="#111" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3.2" fill="white" stroke="#111" strokeWidth="1.6" />
    </>}
    {icon === 'car' && <>
      <path d="M 3 15 L 3 11 L 6 10 L 8.5 6 L 15.5 6 L 18 10 L 21 11 L 21 15 Z" fill="#f2f4f2" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="7.5" cy="16" r="2.4" fill="white" stroke="#111" strokeWidth="1.6" />
      <circle cx="16.5" cy="16" r="2.4" fill="white" stroke="#111" strokeWidth="1.6" />
    </>}
    {icon === 'circle' && <circle cx="12" cy="12" r="8.5" fill="#f2f4f2" stroke="#111" strokeWidth="1.9" />}
    {icon === 'triangle' && <polygon points="12,3 21,19.5 3,19.5" fill="#f2f4f2" stroke="#111" strokeWidth="1.9" strokeLinejoin="round" />}
    {icon === 'square' && <rect x="4" y="4" width="16" height="16" rx="1.5" fill="#f2f4f2" stroke="#111" strokeWidth="1.9" />}
    {icon === 'diamond' && <polygon points="12,2.5 21,12 12,21.5 3,12" fill="#f2f4f2" stroke="#111" strokeWidth="1.9" strokeLinejoin="round" />}
    {icon === 'cross' && <path d="M 5 5 L 19 19 M 19 5 L 5 19" stroke="#111" strokeWidth="2.8" strokeLinecap="round" />}
    {icon === 'plus' && <path d="M 12 4 L 12 20 M 4 12 L 20 12" stroke="#111" strokeWidth="2.8" strokeLinecap="round" />}
    {icon === 'sun' && <>
      <circle cx="12" cy="12" r="4.8" fill="#f2f4f2" stroke="#111" strokeWidth="1.8" />
      <path d="M 12 2.5 L 12 5 M 12 19 L 12 21.5 M 2.5 12 L 5 12 M 19 12 L 21.5 12 M 5.2 5.2 L 7 7 M 17 17 L 18.8 18.8 M 18.8 5.2 L 17 7 M 7 17 L 5.2 18.8" stroke="#111" strokeWidth="1.7" strokeLinecap="round" />
    </>}
    {icon === 'moon' && <path d="M 15.5 3.5 C 10.5 4.2 7 8.2 7.5 13 C 8 17.8 12.2 21 17 20.5 C 13 19.2 11.2 15.5 11.8 11.5 C 12.2 8.2 13.6 5.5 15.5 3.5 Z" fill="#f2f4f2" stroke="#111" strokeWidth="1.8" strokeLinejoin="round" />}
    {icon === 'cloud' && <path d="M 6.5 18 L 18 18 C 20.2 18 21.5 16.4 21.5 14.5 C 21.5 12.6 20 11.2 18.2 11.2 C 17.8 8 15.2 6 12.2 6 C 9.4 6 7.2 8 6.8 10.8 C 4.5 11 3 12.8 3 14.8 C 3 16.6 4.5 18 6.5 18 Z" fill="#f2f4f2" stroke="#111" strokeWidth="1.7" strokeLinejoin="round" />}
    {icon === 'leaf' && <>
      <path d="M 19.5 4.5 C 12 4.5 5.5 9.5 5.5 17.5 C 13.5 17.5 19.5 12 19.5 4.5 Z" fill="#f2f4f2" stroke="#111" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M 5.5 17.5 L 14.5 9.5" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
    </>}
  </g>
}

function CountingItem({ question, index, offset, showNumbers, answers }: {
  question: CountingQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  const { mode, icon, leftPositions, rightPositions, answer, choices } = question
  const iconSize = leftPositions.length > 12 ? 14 : leftPositions.length > 8 ? 16.5 : 19

  if (mode === 'picture-add' && rightPositions) {
    return <div className="counting-card counting-add-card">
      {showNumbers && <small className="counting-num">{offset + index + 1}.</small>}
      <svg className="counting-svg counting-add-svg" viewBox="0 0 100 64" aria-label={`${leftPositions.length} ${icon}s`}>
        <rect x="1" y="1" width="98" height="62" rx="4" fill="white" stroke="#555" strokeWidth="1.2" />
        {leftPositions.map((p, i) => <CountingIconGlyph key={i} icon={icon} x={p.x} y={p.y * 0.62} size={15} />)}
      </svg>
      <span className="counting-op">+</span>
      <svg className="counting-svg counting-add-svg" viewBox="0 0 100 64" aria-label={`${rightPositions.length} ${icon}s`}>
        <rect x="1" y="1" width="98" height="62" rx="4" fill="white" stroke="#555" strokeWidth="1.2" />
        {rightPositions.map((p, i) => <CountingIconGlyph key={i} icon={icon} x={p.x} y={p.y * 0.62} size={15} />)}
      </svg>
      <span className="counting-op">=</span>
      <span className={`counting-box ${answers ? 'filled' : ''}`}>{answers ? answer : ''}</span>
    </div>
  }

  return <div className="counting-card">
    <div className="counting-card-top">
      {showNumbers && <small className="counting-num">{offset + index + 1}.</small>}
      <svg className="counting-svg" viewBox="0 0 100 76" aria-label={`${leftPositions.length} ${icon}s`}>
        <rect x="1" y="1" width="98" height="74" rx="5" fill="white" stroke="#555" strokeWidth="1.2" />
        {leftPositions.map((p, i) => <CountingIconGlyph key={i} icon={icon} x={p.x} y={p.y * 0.74} size={iconSize} />)}
      </svg>
    </div>
    {mode === 'count-circle' && choices ? <div className="counting-choices">
      {choices.map(choice => <span key={choice} className={`counting-choice ${answers && choice === answer ? 'correct' : ''}`}>{choice}</span>)}
    </div> : <div className="counting-write-row">
      <span className={`counting-box ${answers ? 'filled' : ''}`}>{answers ? answer : ''}</span>
    </div>}
  </div>
}

function CompareItem({ question, index, offset, showNumbers, answers }: {
  question: CompareQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  if (question.mode === 'symbols') {
    return <div className="compare-symbol-item">
      {showNumbers && <small className="compare-num">{offset + index + 1}.</small>}
      <div className="compare-row-box">
        <span className="compare-cell">{question.left}</span>
        <span className={`compare-cell compare-answer-cell ${answers ? 'filled' : ''}`}>{answers ? question.symbol : ''}</span>
        <span className="compare-cell">{question.right}</span>
      </div>
    </div>
  }

  const sep = question.mode === 'order-asc' ? '<' : '>'
  return <div className="compare-order-item">
    <div className="compare-order-given">
      {showNumbers && <small className="compare-num">{offset + index + 1}.</small>}
      {question.values?.map((val, i) => <span className="compare-pill" key={i}>{val}</span>)}
    </div>
    <div className="compare-order-slots">
      {question.sorted?.map((val, i) => <span className="compare-slot-wrap" key={i}>
        <span className={`compare-slot ${answers ? 'filled' : ''}`}>{answers ? val : ''}</span>
        {i < (question.sorted?.length ?? 0) - 1 && <span className="compare-sep">{sep}</span>}
      </span>)}
    </div>
  </div>
}

function BondsItem({ question, index, offset, showNumbers, answers }: {
  question: BondsQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  const { mode, whole, partA, partB, hidden } = question

  if (mode === 'ten-frames') {
    return <div className="bonds-card">
      <div className="bonds-top">
        {showNumbers && <small className="bonds-num">{offset + index + 1}.</small>}
        <svg className="ten-frame-svg" viewBox="0 0 210 86" role="img" aria-label={`Ten frame with ${partA} dots`}>
          {Array.from({ length: 10 }, (_, cell) => {
            const col = cell % 5
            const row = Math.floor(cell / 5)
            const x = 5 + col * 40
            const y = 3 + row * 40
            const isFilled = cell < partA
            const isAnswerDot = answers && !isFilled
            return <g key={cell}>
              <rect x={x} y={y} width="40" height="40" fill="white" stroke="#222" strokeWidth="2" />
              {isFilled && <circle cx={x + 20} cy={y + 20} r="13" fill="#111" />}
              {isAnswerDot && <circle cx={x + 20} cy={y + 20} r="12" fill="none" stroke="#111" strokeWidth="2.5" strokeDasharray="4 3" />}
            </g>
          })}
        </svg>
      </div>
      <div className="ten-frame-eq">
        <span>{partA} +</span>
        <span className={`bonds-blank ${answers ? 'filled' : ''}`}>{answers ? partB : ''}</span>
        <span>= {whole}</span>
      </div>
    </div>
  }

  const showWhole = hidden !== 'whole' || answers
  const showA = hidden !== 'partA' || answers
  const showB = hidden !== 'partB' || answers

  return <div className="bonds-card">
    {showNumbers && <small className="bonds-num">{offset + index + 1}.</small>}
    <svg className="bonds-svg" viewBox="0 0 200 132" role="img" aria-label={`Number bond for ${whole}`}>
      <line x1="86" y1="48" x2="54" y2="82" stroke="#222" strokeWidth="2.4" />
      <line x1="114" y1="48" x2="146" y2="82" stroke="#222" strokeWidth="2.4" />
      {/* Whole (top) */}
      <circle cx="100" cy="30" r="24" fill="white" stroke="#222" strokeWidth="2.4" />
      {showWhole && <text x="100" y="38" textAnchor="middle" fontSize="22" fontWeight={hidden === 'whole' ? '700' : '600'} textDecoration={hidden === 'whole' ? 'underline' : undefined} fill="#111">{whole}</text>}
      {/* Part A (bottom-left) */}
      <circle cx="42" cy="100" r="24" fill="white" stroke="#222" strokeWidth="2.4" />
      {showA && <text x="42" y="108" textAnchor="middle" fontSize="22" fontWeight={hidden === 'partA' ? '700' : '600'} textDecoration={hidden === 'partA' ? 'underline' : undefined} fill="#111">{partA}</text>}
      {/* Part B (bottom-right) */}
      <circle cx="158" cy="100" r="24" fill="white" stroke="#222" strokeWidth="2.4" />
      {showB && <text x="158" y="108" textAnchor="middle" fontSize="22" fontWeight={hidden === 'partB' ? '700' : '600'} textDecoration={hidden === 'partB' ? 'underline' : undefined} fill="#111">{partB}</text>}
    </svg>
  </div>
}

function WordSearchItem({ question, answers }: { question: WordSearchQuestion; answers: boolean }) {
  const { grid, words, placements } = question
  const size = grid.length
  const highlighted = new Set<string>()
  if (answers) {
    for (const p of placements) {
      for (const [r, c] of p.cells) highlighted.add(`${r},${c}`)
    }
  }
  const cellFontPt = size <= 8 ? 24 : size <= 10 ? 20 : size <= 12 ? 17 : size <= 14 ? 14.5 : 13
  const bankCols = words.length > 15 ? 4 : 3

  return <div className="word-search-wrap">
    <div
      className="word-search-board"
      style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`, fontSize: `${cellFontPt}pt` }}
      role="grid"
      aria-label="Word search grid"
    >
      {grid.flatMap((row, r) => row.map((ch, c) => (
        <div key={`${r}-${c}`} className={`word-search-cell ${highlighted.has(`${r},${c}`) ? 'found' : ''}`}>
          {ch}
        </div>
      )))}
    </div>
    <div className="word-search-bank">
      <h3>Find these words:</h3>
      <div className={`word-search-list ${words.length > 15 ? 'dense' : ''}`} style={{ gridTemplateColumns: `repeat(${bankCols}, minmax(0, 1fr))` }}>
        {words.map(word => <span key={word} className="word-search-word">{word}</span>)}
      </div>
    </div>
  </div>
}

function SudokuItem({ question, index, offset, showNumbers, answers, pageCount }: {
  question: SudokuQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
  pageCount: number
}) {
  const { size, boxRows, boxCols, symbolMode, puzzle, solution, icons, cutTiles } = question
  const board = answers ? solution : puzzle
  const hasCut = !answers && Boolean(cutTiles && cutTiles.length > 0)
  const fontPt = size === 4 ? 28 : size === 6 ? (pageCount > 2 ? 17 : 21) : 19
  const maxBoardMm = size === 4
    ? (pageCount === 1 ? '145mm' : pageCount === 2 ? '88mm' : hasCut ? '84mm' : '88mm')
    : size === 6
      ? (pageCount === 1 ? '148mm' : pageCount === 2 ? '88mm' : hasCut ? '78mm' : '86mm')
      : '186mm'

  return <div className="sudoku-card">
    {showNumbers && <div className="sudoku-card-head"><small className="sudoku-num">{offset + index + 1}.</small></div>}
    <div
      className="sudoku-board"
      style={{
        gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${size}, minmax(0, 1fr))`,
        maxWidth: maxBoardMm,
        fontSize: `${fontPt}pt`,
      }}
      role="grid"
      aria-label={`${size} by ${size} Sudoku`}
    >
      {board.flatMap((row, r) => row.map((val, c) => {
        const isGiven = puzzle[r][c] !== 0
        const thickRight = (c + 1) % boxCols === 0 && c < size - 1
        const thickBottom = (r + 1) % boxRows === 0 && r < size - 1
        const cls = `sudoku-cell ${!isGiven && answers ? 'solved' : ''} ${thickRight ? 'box-r' : ''} ${thickBottom ? 'box-b' : ''}`
        return <div key={`${r}-${c}`} className={cls}>
          {val !== 0 && (symbolMode === 'icons'
            ? <svg className="sudoku-cell-icon" viewBox="0 0 24 24"><CountingIconGlyph icon={icons[val - 1]} x={12} y={12} size={19} /></svg>
            : val)}
        </div>
      }))}
    </div>
  </div>
}

function PatternsItem({ question, index, offset, showNumbers, answers }: {
  question: PatternQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  return <div className="pattern-row">
    {showNumbers && <small className="pattern-num">{offset + index + 1}.</small>}
    <div className="pattern-strip" style={{ gridTemplateColumns: `repeat(${question.cells.length}, minmax(0, 1fr))` }}>
      {question.cells.map((cell, i) => {
        const showContent = !cell.hidden || answers
        return <div key={i} className={`pattern-cell ${cell.hidden ? 'blank' : ''} ${cell.hidden && answers ? 'revealed' : ''}`}>
          {showContent && (cell.icon
            ? <svg className="pattern-icon" viewBox="0 0 24 24"><CountingIconGlyph icon={cell.icon} x={12} y={12} size={19} /></svg>
            : <span>{cell.value}</span>)}
        </div>
      })}
    </div>
  </div>
}

function MazeItem({ question, answers, compact }: { question: MazeQuestion; answers: boolean; compact: boolean }) {
  const { size, cells, solution } = question
  const cellPx = 40
  const padX = 48
  const padY = 20
  const boardPx = size * cellPx
  const viewW = boardPx + padX * 2
  const viewH = boardPx + padY * 2

  const wallLines: Array<[number, number, number, number]> = []
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const x = padX + c * cellPx
      const y = padY + r * cellPx
      const cell = cells[r][c]
      if (cell.top) wallLines.push([x, y, x + cellPx, y])
      if (cell.left) wallLines.push([x, y, x, y + cellPx])
      if (r === size - 1 && cell.bottom) wallLines.push([x, y + cellPx, x + cellPx, y + cellPx])
      if (c === size - 1 && cell.right) wallLines.push([x + cellPx, y, x + cellPx, y + cellPx])
    }
  }

  const solutionPoints = [
    `${padX - 18},${padY + cellPx / 2}`,
    ...solution.map(([r, c]) => `${padX + c * cellPx + cellPx / 2},${padY + r * cellPx + cellPx / 2}`),
    `${padX + boardPx + 18},${padY + (size - 1) * cellPx + cellPx / 2}`,
  ].join(' ')

  return <div className="maze-item">
    <svg className={`maze-svg ${compact ? 'compact' : ''}`} viewBox={`0 0 ${viewW} ${viewH}`} role="img" aria-label={`${size} by ${size} maze`}>
      {/* Start arrow on left */}
      <text x={padX - 24} y={padY + cellPx / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#246b57">GO</text>
      <polyline points={`${padX - 10},${padY + cellPx / 2 - 5} ${padX - 3},${padY + cellPx / 2} ${padX - 10},${padY + cellPx / 2 + 5}`} fill="none" stroke="#246b57" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Finish star on right */}
      <polygon
        points={`${padX + boardPx + 24},${padY + (size - 1) * cellPx + cellPx / 2 - 12} ${padX + boardPx + 28},${padY + (size - 1) * cellPx + cellPx / 2 - 4} ${padX + boardPx + 37},${padY + (size - 1) * cellPx + cellPx / 2 - 3} ${padX + boardPx + 30},${padY + (size - 1) * cellPx + cellPx / 2 + 3} ${padX + boardPx + 32},${padY + (size - 1) * cellPx + cellPx / 2 + 12} ${padX + boardPx + 24},${padY + (size - 1) * cellPx + cellPx / 2 + 7} ${padX + boardPx + 16},${padY + (size - 1) * cellPx + cellPx / 2 + 12} ${padX + boardPx + 18},${padY + (size - 1) * cellPx + cellPx / 2 + 3} ${padX + boardPx + 11},${padY + (size - 1) * cellPx + cellPx / 2 - 3} ${padX + boardPx + 20},${padY + (size - 1) * cellPx + cellPx / 2 - 4}`}
        fill="#f2f4f2"
        stroke="#111"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Solution path on answer key */}
      {answers && <polyline points={solutionPoints} fill="none" stroke="#d9381e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />}
      {/* Maze walls */}
      {wallLines.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#111" strokeWidth="3.5" strokeLinecap="square" />
      ))}
    </svg>
  </div>
}

function ControlItem({ question, answers }: { question: ControlRowQuestion; answers: boolean }) {
  const { mode, pathD, strokeStyle, endIcon } = question
  const strokeColor = answers ? '#111' : strokeStyle === 'gray' ? '#b8b8b8' : '#333'
  const strokeWidth = answers ? 5 : strokeStyle === 'gray' ? 7 : 3.8
  const dashArray = answers ? undefined : strokeStyle === 'dashed' ? '14 10' : strokeStyle === 'dotted' ? '2 11' : undefined
  const startY = question.pattern === 'bumps' || question.pattern === 'castle' ? 70 : 50

  return <div className="control-row">
    <svg className="control-svg" viewBox="0 0 1000 100" role="img" aria-label={`${mode} ${question.pattern} line`}>
      {mode === 'scissor-cut' ? (
        <text x="30" y={startY + 12} textAnchor="middle" fontSize="34" fill="#222">✂</text>
      ) : (
        <circle cx="36" cy={startY} r="10" fill="#111" />
      )}
      <path
        d={pathD}
        fill="none"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashArray}
      />
      <CountingIconGlyph icon={endIcon} x={958} y={startY} size={46} />
    </svg>
  </div>
}

function ChartItem({ question }: { question: ChartQuestion }) {
  const { chartType, columns, cells } = question
  const fontPt = chartType === 'alphabet' ? 24 : columns >= 13 ? 12 : columns >= 11 ? 14 : 16
  return <div
    className={`ref-chart-board ${chartType}`}
    style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, fontSize: `${fontPt}pt` }}
  >
    {cells.map((cell, i) => (
      <div key={i} className={`ref-chart-cell ${cell.isHeader ? 'header' : ''}`}>{cell.text}</div>
    ))}
  </div>
}

function PaperItem({ question }: { question: PaperQuestion }) {
  const { paperType, cellMm, cols, rows } = question
  if (paperType === 'four-line') {
    return <div className="paper-four-line-wrap">
      {Array.from({ length: rows }, (_, i) => (
        <svg key={i} className="paper-four-line-svg" style={{ height: `${cellMm}mm` }} viewBox="0 0 1000 140" preserveAspectRatio="none">
          <line x1="0" y1="2" x2="1000" y2="2" stroke="#8d9b92" strokeWidth="2" />
          <line x1="0" y1="48" x2="1000" y2="48" stroke="#8d9b92" strokeWidth="1.6" strokeDasharray="10 8" />
          <line x1="0" y1="98" x2="1000" y2="98" stroke="#333" strokeWidth="2.4" />
          <line x1="0" y1="138" x2="1000" y2="138" stroke="#b8c4bc" strokeWidth="1.6" />
        </svg>
      ))}
    </div>
  }

  if (paperType === 'graph') {
    const totalW = cols * cellMm
    const totalH = rows * cellMm
    return <svg
      className="paper-graph-svg"
      style={{ width: `${totalW}mm`, height: `${totalH}mm` }}
      viewBox={`0 0 ${totalW} ${totalH}`}
    >
      {Array.from({ length: cols + 1 }, (_, c) => (
        <line key={`v-${c}`} x1={c * cellMm} y1={0} x2={c * cellMm} y2={totalH} stroke={c % 5 === 0 ? '#666' : '#bbb'} strokeWidth={c % 5 === 0 ? 0.35 : 0.2} />
      ))}
      {Array.from({ length: rows + 1 }, (_, r) => (
        <line key={`h-${r}`} x1={0} y1={r * cellMm} x2={totalW} y2={r * cellMm} stroke={r % 5 === 0 ? '#666' : '#bbb'} strokeWidth={r % 5 === 0 ? 0.35 : 0.2} />
      ))}
    </svg>
  }

  const gridStyle = paperType === 'mizige' ? 'mi' : 'tian'
  return <div
    className="paper-hanzi-grid"
    style={{ gridTemplateColumns: `repeat(${cols}, ${cellMm}mm)`, gridTemplateRows: `repeat(${rows}, ${cellMm}mm)` }}
  >
    {Array.from({ length: cols * rows }, (_, i) => (
      <HanziBox key={i} strokes={[]} gridStyle={gridStyle} mode="blank" />
    ))}
  </div>
}

function CalcudokuItem({ question, index, offset, showNumbers, answers, pageCount }: {
  question: CalcudokuQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
  pageCount: number
}) {
  const { size, solution, cageIds, cages } = question
  const anchorMap = new Map<string, string>()
  for (const cage of cages) {
    anchorMap.set(`${cage.anchor[0]},${cage.anchor[1]}`, cage.clue)
  }
  const maxBoardMm = pageCount === 1 ? '145mm' : '86mm'
  const valFontPt = size === 4 ? (pageCount === 1 ? 30 : 22) : size === 5 ? (pageCount === 1 ? 26 : 18) : (pageCount === 1 ? 22 : 16)
  const clueFontPt = size === 6 && pageCount > 1 ? 7.5 : 9

  return <div className="sudoku-card">
    {showNumbers && <div className="sudoku-card-head"><small className="sudoku-num">{offset + index + 1}.</small></div>}
    <div
      className="calcudoku-board"
      style={{
        gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${size}, minmax(0, 1fr))`,
        maxWidth: maxBoardMm,
      }}
      role="grid"
      aria-label={`${size} by ${size} Calcudoku`}
    >
      {solution.flatMap((row, r) => row.map((val, c) => {
        const id = cageIds[r][c]
        const wallR = c < size - 1 && cageIds[r][c + 1] !== id
        const wallB = r < size - 1 && cageIds[r + 1][c] !== id
        const clue = anchorMap.get(`${r},${c}`)
        return <div
          key={`${r}-${c}`}
          className={`calcudoku-cell ${id % 2 === 1 ? 'tinted' : ''} ${wallR ? 'cage-r' : ''} ${wallB ? 'cage-b' : ''}`}
        >
          {clue && <span className="calcudoku-clue" style={{ fontSize: `${clueFontPt}pt` }}>{clue}</span>}
          {answers && <span className="calcudoku-val" style={{ fontSize: `${valFontPt}pt` }}>{val}</span>}
        </div>
      }))}
    </div>
  </div>
}

function CrossSumItem({ question, index, offset, showNumbers, answers, pageCount }: {
  question: CrossSumQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
  pageCount: number
}) {
  const { digitMax, gridSize, solution, givens, rowSums, colSums } = question
  const cellMm = pageCount === 1 ? (gridSize <= 5 ? 24 : 21) : (gridSize <= 4 ? 17 : gridSize === 5 ? 14 : 12)
  const fontPt = pageCount === 1 ? 20 : gridSize <= 5 ? 15 : 13

  return <div className="cross-sum-card">
    <div className="cross-sum-head">
      {showNumbers && <small className="sudoku-num">{offset + index + 1}.</small>}
      <span>Use 1–{digitMax}</span>
    </div>
    <div
      className="cross-sum-table"
      style={{
        gridTemplateColumns: `repeat(${gridSize}, ${cellMm}mm) 11mm`,
        gridTemplateRows: `repeat(${gridSize}, ${cellMm}mm) 9mm`,
        fontSize: `${fontPt}pt`,
      }}
      role="grid"
      aria-label={`Cross sum grid 1 to ${digitMax}`}
    >
      {solution.flatMap((row, r) => [
        ...row.map((val, c) => {
          const isGiven = givens[r][c] > 0
          return <div key={`${r}-${c}`} className={`cross-sum-cell ${val === 0 ? 'shaded' : ''} ${isGiven ? 'given' : ''}`}>
            {val > 0 && (answers || isGiven) ? val : ''}
          </div>
        }),
        <div key={`rsum-${r}`} className="cross-sum-clue row-clue">
          {rowSums[r] ?? ''}
        </div>,
      ])}
      {colSums.map((sum, c) => (
        <div key={`csum-${c}`} className="cross-sum-clue col-clue">
          {sum ?? ''}
        </div>
      ))}
      <div className="cross-sum-corner" />
    </div>
  </div>
}

function MatchingItem({ question, answers }: { question: MatchingQuestion; answers: boolean }) {
  const { left, right } = question
  const n = left.length
  const rightIndexById = new Map(right.map((item, idx) => [item.id, idx]))

  const renderContent = (item: MatchingQuestion['left'][number]) => {
    if (item.icon && item.iconCount) {
      const count = item.iconCount
      const size = count > 6 ? 15 : count > 3 ? 18 : 22
      return <div className="matching-icons">
        {Array.from({ length: count }, (_, i) => (
          <svg key={i} style={{ width: `${size}px`, height: `${size}px` }} viewBox="0 0 24 24">
            <CountingIconGlyph icon={item.icon!} x={12} y={12} size={20} />
          </svg>
        ))}
      </div>
    }
    return <span className="matching-text">{item.text}</span>
  }

  return <div className="matching-board">
    <div className="matching-col" style={{ gridTemplateRows: `repeat(${n}, minmax(0, 1fr))` }}>
      {left.map((item, i) => (
        <div key={i} className="matching-card left">
          {renderContent(item)}
          <span className="matching-dot" />
        </div>
      ))}
    </div>
    <div className="matching-middle">
      {answers && <svg className="matching-lines-svg" viewBox={`0 0 100 ${n * 100}`} preserveAspectRatio="none" aria-hidden="true">
        {left.map((item, li) => {
          const ri = rightIndexById.get(item.id) ?? 0
          return <line
            key={item.id}
            x1="0"
            y1={li * 100 + 50}
            x2="100"
            y2={ri * 100 + 50}
            stroke="#246b57"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        })}
      </svg>}
    </div>
    <div className="matching-col" style={{ gridTemplateRows: `repeat(${n}, minmax(0, 1fr))` }}>
      {right.map((item, i) => (
        <div key={i} className="matching-card right">
          <span className="matching-dot" />
          {renderContent(item)}
        </div>
      ))}
    </div>
  </div>
}

function RecognitionItem({ question, answers }: { question: RecognitionQuestion; answers: boolean }) {
  if (question.mode === 'pinyin-to-hanzi' && question.items) {
    const items = question.items
    const maxLen = Math.max(...items.map(it => it.chars.length))
    const cols = maxLen >= 3 ? 2 : maxLen === 1 && items.length >= 9 ? 4 : 2
    const rows = Math.ceil(items.length / cols)
    const maxBoxByWidth = Math.floor((184 - (cols - 1) * 6 - cols * (maxLen - 1) * 2) / (cols * maxLen))
    const maxBoxByHeight = Math.floor((242 - (rows - 1) * 3) / rows - 11)
    const boxMm = Math.max(18, Math.min(44, maxBoxByWidth, maxBoxByHeight))
    const pinyinPt = boxMm >= 34 ? 24 : boxMm >= 26 ? 21 : 18
    const answerMm = Math.round(boxMm * 0.78)
    return <div className="recog-pinyin-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map((item, idx) => (
        <div key={idx} className="recog-word-block">
          <div className="recog-char-row">
            {item.chars.map((ch, ci) => (
              <div key={ci} className="recog-char-cell">
                <div className="recog-pinyin-label" style={{ fontSize: `${pinyinPt}pt` }}>{item.pinyins[ci] ?? ''}</div>
                <div className="recog-box" style={{ width: `${boxMm}mm`, height: `${boxMm}mm` }}>
                  <svg className="recog-box-bg" viewBox="0 0 100 100" aria-hidden="true">
                    <rect x="1" y="1" width="98" height="98" fill="none" stroke="#333" strokeWidth="2" />
                    <line x1="50" y1="0" x2="50" y2="100" stroke="#bbb" strokeWidth="1" strokeDasharray="4 4" />
                    <line x1="0" y1="50" x2="100" y2="50" stroke="#bbb" strokeWidth="1" strokeDasharray="4 4" />
                    {question.gridStyle === 'mi' && <>
                      <line x1="0" y1="0" x2="100" y2="100" stroke="#ccc" strokeWidth="1" strokeDasharray="4 4" />
                      <line x1="100" y1="0" x2="0" y2="100" stroke="#ccc" strokeWidth="1" strokeDasharray="4 4" />
                    </>}
                  </svg>
                  {answers && <span className="recog-box-answer" style={{ fontSize: `${answerMm}mm` }}>{ch}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  }

  const left = question.left ?? []
  const right = question.right ?? []
  const answerMap = question.answerMap ?? []
  const n = left.length
  return <div className="matching-item">
    <div className="matching-col" style={{ gridTemplateRows: `repeat(${n}, minmax(0, 1fr))` }}>
      {left.map((item, i) => (
        <div key={i} className="matching-card left">
          <div className="matching-content">
            {item.icon ? <svg className="matching-icon-lg" viewBox="0 0 24 24"><CountingIconGlyph icon={item.icon} x={12} y={12} size={20} /></svg>
              : <span className="matching-text recog-hanzi-text">{item.text}</span>}
          </div>
          <span className="matching-dot" />
        </div>
      ))}
    </div>
    <div className="matching-middle">
      {answers && <svg className="matching-lines-svg" viewBox={`0 0 100 ${n * 100}`} preserveAspectRatio="none">
        {answerMap.map((ri, li) => (
          <line key={li} x1="0" y1={li * 100 + 50} x2="100" y2={ri * 100 + 50} stroke="#246b57" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>}
    </div>
    <div className="matching-col" style={{ gridTemplateRows: `repeat(${n}, minmax(0, 1fr))` }}>
      {right.map((item, i) => (
        <div key={i} className="matching-card right">
          <span className="matching-dot" />
          <div className="matching-content recog-right-content">
            <span className="matching-text">{item.text}</span>
            {item.subtext && <span className="recog-subtext">{item.subtext}</span>}
          </div>
        </div>
      ))}
    </div>
  </div>
}

function FractionVisual({ value, shape, small = false }: { value: FractionValue; shape: 'pie' | 'bar'; small?: boolean }) {
  const { n, d } = value
  if (shape === 'bar') {
    const w = 120
    const h = 38
    const segW = w / d
    return <svg className={`frac-svg frac-bar ${small ? 'small' : ''}`} viewBox={`0 0 ${w + 4} ${h + 4}`} aria-hidden="true">
      {Array.from({ length: d }, (_, i) => (
        <rect
          key={i}
          x={2 + i * segW}
          y={2}
          width={segW}
          height={h}
          fill={i < n ? '#b8c4c0' : '#fff'}
          stroke="#111"
          strokeWidth="1.8"
        />
      ))}
    </svg>
  }
  const cx = 50
  const cy = 50
  const r = 45
  return <svg className={`frac-svg frac-pie ${small ? 'small' : ''}`} viewBox="0 0 100 100" aria-hidden="true">
    {Array.from({ length: d }, (_, i) => {
      const a0 = (i / d) * Math.PI * 2 - Math.PI / 2
      const a1 = ((i + 1) / d) * Math.PI * 2 - Math.PI / 2
      const x0 = cx + r * Math.cos(a0)
      const y0 = cy + r * Math.sin(a0)
      const x1 = cx + r * Math.cos(a1)
      const y1 = cy + r * Math.sin(a1)
      const largeArc = (1 / d) > 0.5 ? 1 : 0
      const path = `M ${cx} ${cy} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`
      return <path key={i} d={path} fill={i < n ? '#b8c4c0' : '#fff'} stroke="#111" strokeWidth="1.8" strokeLinejoin="round" />
    })}
  </svg>
}

function StackedFrac({ value, blank = false, answers = false }: { value: FractionValue; blank?: boolean; answers?: boolean }) {
  return <span className={`frac-stack ${blank ? 'blank' : ''}`}>
    <span className={`frac-num ${blank ? 'box' : ''} ${blank && answers ? 'revealed' : ''}`}>{!blank || answers ? value.n : ''}</span>
    <span className="frac-vinculum" />
    <span className={`frac-den ${blank ? 'box' : ''} ${blank && answers ? 'revealed' : ''}`}>{!blank || answers ? value.d : ''}</span>
  </span>
}

function FractionItem({ question, index, offset, showNumbers, answers }: {
  question: FractionQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  if (question.mode === 'identify' && question.value && question.shape) {
    return <div className="frac-item identify">
      {showNumbers && <small className="frac-qnum">{offset + index + 1}.</small>}
      <FractionVisual value={question.value} shape={question.shape} />
      <span className="frac-eq">=</span>
      <StackedFrac value={question.value} blank answers={answers} />
    </div>
  }
  if (question.mode === 'compare' && question.left && question.right) {
    return <div className="frac-item compare">
      {showNumbers && <small className="frac-qnum">{offset + index + 1}.</small>}
      <div className="frac-side">
        <StackedFrac value={question.left} />
        {question.showVisuals && <FractionVisual value={question.left} shape="pie" small />}
      </div>
      <span className={`frac-cmp-box ${answers ? 'revealed' : ''}`}>{answers ? question.compareAnswer : ''}</span>
      <div className="frac-side">
        <StackedFrac value={question.right} />
        {question.showVisuals && <FractionVisual value={question.right} shape="pie" small />}
      </div>
    </div>
  }
  if (question.mode === 'arithmetic' && question.left && question.right && question.answerFrac) {
    return <div className="frac-item arithmetic">
      {showNumbers && <small className="frac-qnum">{offset + index + 1}.</small>}
      <StackedFrac value={question.left} />
      <span className="frac-op">{question.op}</span>
      <StackedFrac value={question.right} />
      <span className="frac-eq">=</span>
      <StackedFrac value={question.answerFrac} blank answers={answers} />
    </div>
  }
  return null
}

function TimeItem({ question, index, offset, showNumbers, answers, compact }: {
  question: TimeQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
  compact: boolean
}) {
  const { mode, hour, minute, period } = question
  const showHands = mode === 'read' || answers
  const handColor = mode === 'draw' && answers ? '#246b57' : '#111'
  // Continuous hour hand: 3:30 is halfway between 3 and 4
  const hourDeg = ((hour % 12) + minute / 60) * 30 - 90
  const minDeg = minute * 6 - 90
  const hourRad = (hourDeg * Math.PI) / 180
  const minRad = (minDeg * Math.PI) / 180
  const hx = 100 + 44 * Math.cos(hourRad)
  const hy = 100 + 44 * Math.sin(hourRad)
  const mx = 100 + 68 * Math.cos(minRad)
  const my = 100 + 68 * Math.sin(minRad)
  const minStr = String(minute).padStart(2, '0')

  return <div className={`time-item ${compact ? 'compact' : ''}`}>
    {showNumbers && <small className="time-qnum">{offset + index + 1}.</small>}
    {period && <div className="time-period-badge">{period === 'AM' ? '☀ Morning (AM)' : '☾ Afternoon / Night (PM)'}</div>}
    <svg className="time-clock-svg" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="94" fill="#fff" stroke="#111" strokeWidth="3" />
      {Array.from({ length: 60 }, (_, i) => {
        const a = ((i * 6 - 90) * Math.PI) / 180
        const isHour = i % 5 === 0
        const r1 = isHour ? 82 : 88
        const r2 = 93
        return <line
          key={i}
          x1={100 + r1 * Math.cos(a)}
          y1={100 + r1 * Math.sin(a)}
          x2={100 + r2 * Math.cos(a)}
          y2={100 + r2 * Math.sin(a)}
          stroke="#111"
          strokeWidth={isHour ? 2.6 : 1.1}
        />
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const num = i === 0 ? 12 : i
        const a = ((i * 30 - 90) * Math.PI) / 180
        const tx = 100 + 69 * Math.cos(a)
        const ty = 100 + 69 * Math.sin(a)
        return <text key={num} x={tx} y={ty} textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="700" fill="#111">{num}</text>
      })}
      {showHands && <>
        <line x1="100" y1="100" x2={mx} y2={my} stroke={handColor} strokeWidth="3.2" strokeLinecap="round" />
        <line x1="100" y1="100" x2={hx} y2={hy} stroke={handColor} strokeWidth="5.4" strokeLinecap="round" />
      </>}
      <circle cx="100" cy="100" r="4.5" fill={handColor} />
    </svg>
    {mode === 'read' ? <div className="time-answer-row">
      <span className={`time-box ${answers ? 'revealed' : ''}`}>{answers ? hour : ''}</span>
      <span className="time-colon">:</span>
      <span className={`time-box ${answers ? 'revealed' : ''}`}>{answers ? minStr : ''}</span>
      {period && <span className="time-period-suffix">{period}</span>}
    </div> : <div className="time-digital-prompt">{hour} : {minStr}{period ? ` ${period}` : ''}</div>}
  </div>
}

function Base10BlocksSvg({ hundreds, tens, ones }: { hundreds: number; tens: number; ones: number }) {
  const unit = 5.5
  const flatSize = unit * 10
  const pad = 4
  let cursorX = pad
  const elems: React.ReactNode[] = []

  // 100-flats
  for (let h = 0; h < hundreds; h++) {
    const x0 = cursorX
    const y0 = pad
    elems.push(
      <g key={`h-${h}`}>
        <rect x={x0} y={y0} width={flatSize} height={flatSize} fill="#eef2f0" stroke="#111" strokeWidth="1.4" />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            <line x1={x0 + (i + 1) * unit} y1={y0} x2={x0 + (i + 1) * unit} y2={y0 + flatSize} stroke="#888" strokeWidth="0.6" />
            <line x1={x0} y1={y0 + (i + 1) * unit} x2={x0 + flatSize} y2={y0 + (i + 1) * unit} stroke="#888" strokeWidth="0.6" />
          </g>
        ))}
      </g>,
    )
    cursorX += flatSize + 6
  }
  if (hundreds > 0 && (tens > 0 || ones > 0)) cursorX += 6

  // 10-rods
  for (let t = 0; t < tens; t++) {
    const x0 = cursorX
    const y0 = pad
    elems.push(
      <g key={`t-${t}`}>
        <rect x={x0} y={y0} width={unit} height={flatSize} fill="#d7e2dd" stroke="#111" strokeWidth="1.2" />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={x0} y1={y0 + (i + 1) * unit} x2={x0 + unit} y2={y0 + (i + 1) * unit} stroke="#555" strokeWidth="0.6" />
        ))}
      </g>,
    )
    cursorX += unit + 3.5
  }
  if (tens > 0 && ones > 0) cursorX += 7

  // 1-cubes (stacked in columns of up to 5)
  for (let o = 0; o < ones; o++) {
    const col = Math.floor(o / 5)
    const row = o % 5
    const x0 = cursorX + col * (unit + 3.5)
    const y0 = pad + flatSize - (row + 1) * (unit + 2.5) + 2.5
    elems.push(
      <rect key={`o-${o}`} x={x0} y={y0} width={unit} height={unit} fill="#fff" stroke="#111" strokeWidth="1.3" />,
    )
  }
  const onesCols = Math.ceil(ones / 5)
  const totalW = Math.max(120, cursorX + onesCols * (unit + 3.5) + pad)
  const totalH = flatSize + pad * 2

  return <svg className="pv-blocks-svg" viewBox={`0 0 ${totalW} ${totalH}`} aria-hidden="true">{elems}</svg>
}

function PlaceValueItem({ question, index, offset, showNumbers, answers }: {
  question: PlaceValueQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  if (question.mode === 'blocks') {
    return <div className="pv-item blocks">
      {showNumbers && <small className="pv-qnum">{offset + index + 1}.</small>}
      <div className="pv-blocks-wrap">
        <Base10BlocksSvg hundreds={question.hundreds} tens={question.tens} ones={question.ones} />
      </div>
      <span className="pv-eq">=</span>
      <span className={`pv-box wide ${answers ? 'revealed' : ''}`}>{answers ? question.value : ''}</span>
    </div>
  }
  if (question.mode === 'expand') {
    return <div className="pv-item expand">
      {showNumbers && <small className="pv-qnum">{offset + index + 1}.</small>}
      <span className="pv-num">{question.value}</span>
      <span className="pv-eq">=</span>
      {question.parts.map((part, i) => (
        <span key={i} className="pv-part-group">
          {i > 0 && <span className="pv-plus">+</span>}
          <span className={`pv-box ${answers ? 'revealed' : ''}`}>{answers ? part : ''}</span>
        </span>
      ))}
    </div>
  }
  // compose
  return <div className="pv-item compose">
    {showNumbers && <small className="pv-qnum">{offset + index + 1}.</small>}
    <span className="pv-expr">{question.parts.join(' + ')}</span>
    <span className="pv-eq">=</span>
    <span className={`pv-box wide ${answers ? 'revealed' : ''}`}>{answers ? question.value : ''}</span>
  </div>
}

function AudPieceSvg({ denom }: { denom: AudDenom }) {
  if (denom >= 500) {
    const label = `$${denom / 100}`
    return <svg className="aud-note-svg" viewBox="0 0 110 56" aria-hidden="true">
      <rect x="2" y="2" width="106" height="52" rx="4" fill="#f3f5f4" stroke="#111" strokeWidth="2.2" />
      <rect x="7" y="7" width="96" height="42" rx="2" fill="none" stroke="#666" strokeWidth="1" strokeDasharray="3 2" />
      <text x="16" y="22" fontSize="14" fontWeight="800" fill="#111">{label}</text>
      <text x="94" y="45" textAnchor="end" fontSize="14" fontWeight="800" fill="#111">{label}</text>
      <text x="55" y="33" textAnchor="middle" fontSize="22" fontWeight="800" fill="#111">{label}</text>
    </svg>
  }
  if (denom === 50) {
    // Authentic Australian 12-sided (dodecagon) 50c coin
    const pts = Array.from({ length: 12 }, (_, i) => {
      const a = ((i * 30 - 90) * Math.PI) / 180
      return `${(32 + 29 * Math.cos(a)).toFixed(1)},${(32 + 29 * Math.sin(a)).toFixed(1)}`
    }).join(' ')
    return <svg className="aud-coin-svg c50" viewBox="0 0 64 64" aria-hidden="true">
      <polygon points={pts} fill="#f4f4f4" stroke="#111" strokeWidth="2.2" />
      <text x="32" y="33" textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="800" fill="#111">50c</text>
    </svg>
  }
  const isGold = denom === 100 || denom === 200
  const label = denom < 100 ? `${denom}c` : `$${denom / 100}`
  const sizeClass = denom === 5 ? 'c5' : denom === 10 ? 'c10' : denom === 20 ? 'c20' : denom === 100 ? 'd1' : 'd2'
  return <svg className={`aud-coin-svg ${sizeClass}`} viewBox="0 0 60 60" aria-hidden="true">
    <circle cx="30" cy="30" r="27" fill={isGold ? '#e4e0d5' : '#f4f4f4'} stroke="#111" strokeWidth="2.2" />
    {isGold && <circle cx="30" cy="30" r="22" fill="none" stroke="#555" strokeWidth="1.2" />}
    <text x="30" y="31" textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="800" fill="#111">{label}</text>
  </svg>
}

function MoneyItem({ question, index, offset, showNumbers, answers }: {
  question: MoneyQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  if (question.mode === 'count' && question.denoms) {
    return <div className="money-item count">
      {showNumbers && <small className="money-qnum">{offset + index + 1}.</small>}
      <div className="money-pieces">
        {question.denoms.map((d, i) => <AudPieceSvg key={i} denom={d} />)}
      </div>
      <div className="money-answer-wrap">
        <span className="money-eq">=</span>
        <span className="money-dollar">$</span>
        <span className={`money-box ${answers ? 'revealed' : ''}`}>{answers ? formatAudDollarValue(question.totalCents) : ''}</span>
      </div>
    </div>
  }
  // change mode
  return <div className="money-item change">
    {showNumbers && <small className="money-qnum">{offset + index + 1}.</small>}
    <div className="money-change-prompt">
      <div className="money-change-text">
        <strong>{question.itemName}</strong> costs <strong>{formatAud(question.priceCents ?? 0)}</strong>. Paid with:
      </div>
      {question.paidDenom && <AudPieceSvg denom={question.paidDenom} />}
    </div>
    <div className="money-answer-wrap">
      <span className="money-change-label">Change =</span>
      <span className="money-dollar">$</span>
      <span className={`money-box ${answers ? 'revealed' : ''}`}>{answers ? formatAudDollarValue(question.changeCents ?? 0) : ''}</span>
    </div>
  </div>
}

function SymmetryItem({ question, index, offset, showNumbers, answers }: {
  question: SymmetryQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  if (question.mode === 'reflect-grid' && question.gridSize && question.givenCells && question.answerCells) {
    const n = question.gridSize
    const pad = 12
    const cell = 28
    const size = n * cell
    const total = size + pad * 2
    const givenSet = new Set(question.givenCells.map(([r, c]) => `${r},${c}`))
    const ansSet = new Set(question.answerCells.map(([r, c]) => `${r},${c}`))
    const mid = pad + size / 2

    return <div className="sym-item reflect">
      {showNumbers && <small className="sym-qnum">{offset + index + 1}.</small>}
      <svg className="sym-reflect-svg" viewBox={`0 0 ${total} ${total}`} aria-hidden="true">
        {Array.from({ length: n }, (_, r) =>
          Array.from({ length: n }, (_, c) => {
            const key = `${r},${c}`
            const isGiven = givenSet.has(key)
            const isAns = answers && ansSet.has(key)
            return <rect
              key={key}
              x={pad + c * cell}
              y={pad + r * cell}
              width={cell}
              height={cell}
              fill={isGiven ? '#6b8fa3' : isAns ? '#4c9a80' : '#fff'}
              stroke="#444"
              strokeWidth="1.2"
            />
          }),
        )}
        {question.axis === 'vertical'
          ? <line x1={mid} y1={2} x2={mid} y2={total - 2} stroke="#111" strokeWidth="2.8" strokeDasharray="6 4" />
          : <line x1={2} y1={mid} x2={total - 2} y2={mid} stroke="#111" strokeWidth="2.8" strokeDasharray="6 4" />}
      </svg>
    </div>
  }

  // rotate-dots
  const orig = question.originalPoly ?? []
  const rot = question.rotatedPoly ?? []
  const deg = question.rotationDeg ?? 90
  const label = deg === 90 ? 'Rotate 90° clockwise (↻)' : deg === 270 ? 'Rotate 90° counter-clockwise (↺)' : 'Rotate 180° (↻)'
  const pad = 16
  const step = 30
  const total = pad * 2 + step * 4
  const toSvgPoints = (pts: Array<[number, number]>) => pts.map(([x, y]) => `${pad + x * step},${pad + y * step}`).join(' ')

  const renderDotGrid = (poly?: Array<[number, number]>, color?: string) => (
    <svg className="sym-dotgrid-svg" viewBox={`0 0 ${total} ${total}`} aria-hidden="true">
      {poly && poly.length > 0 && (
        <polygon points={toSvgPoints(poly)} fill={color === '#246b57' ? 'rgba(36, 107, 87, 0.14)' : 'rgba(59, 108, 140, 0.14)'} stroke={color} strokeWidth="3" strokeLinejoin="round" />
      )}
      {Array.from({ length: 5 }, (_, r) =>
        Array.from({ length: 5 }, (_, c) => (
          <circle key={`${r}-${c}`} cx={pad + c * step} cy={pad + r * step} r="3.4" fill="#c05536" />
        )),
      )}
    </svg>
  )

  return <div className="sym-item rotate">
    <div className="sym-rotate-prompt">
      {showNumbers && <small className="sym-qnum-inline">{offset + index + 1}.</small>}
      <span>Connect the dots to draw the <strong>{question.shapeName}</strong>: <strong>{label}</strong></span>
    </div>
    <div className="sym-rotate-pair">
      {renderDotGrid(orig, '#2b5d7c')}
      <span className="sym-rotate-arrow">{deg === 90 ? '↻' : deg === 270 ? '↺' : '⟲'}</span>
      {renderDotGrid(answers ? rot : undefined, '#246b57')}
    </div>
  </div>
}

function PirateAddItem({ question, index, offset, showNumbers, answers }: {
  question: PirateAddQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  return <div className="pirate-item">
    {showNumbers && <small className="pirate-qnum">{offset + index + 1}.</small>}
    <div className="pirate-expr">
      <span className="pirate-symbols">{question.leftSymbols}</span>
      {question.mode === 'add' && <>
        <span className="pirate-op">+</span>
        <span className="pirate-symbols">{question.rightSymbols}</span>
      </>}
    </div>
    <div className="pirate-ans-wrap">
      <span className="pirate-eq">=</span>
      {question.mode === 'add' ? (
        <span className={`pirate-line ${answers ? 'revealed' : ''}`}>
          {answers ? `${question.answerSymbols} (${question.answerValue})` : ''}
        </span>
      ) : (
        <span className={`pirate-box ${answers ? 'revealed' : ''}`}>
          {answers ? question.answerValue : ''}
        </span>
      )}
    </div>
  </div>
}

function WordProblemItem({ question, index, offset, showNumbers, answers }: {
  question: WordProblemQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  return <div className="wp-item">
    <div className="wp-prompt">
      {showNumbers && <strong className="wp-num">{offset + index + 1}. </strong>}
      <span>{question.prompt}</span>
    </div>
    <div className="wp-equation-row">
      {question.operands.map((num, i) => (
        <span key={i} className="wp-eq-chunk">
          {i > 0 && <span className={`wp-op-circle ${answers ? 'revealed' : ''}`}>{answers ? question.ops[i - 1] : ''}</span>}
          <span className={`wp-num-box ${answers ? 'revealed' : ''}`}>{answers ? num : ''}</span>
        </span>
      ))}
      <span className="wp-eq-sign">=</span>
      <span className={`wp-num-box wide ${answers ? 'revealed' : ''}`}>{answers ? question.answer : ''}</span>
      <span className="wp-unit">({question.unit})</span>
    </div>
    <div className="wp-answer-line">
      <span>{question.answerSentenceBefore}</span>
      <span className={`wp-blank-line ${answers ? 'revealed' : ''}`}>{answers ? question.answer : ''}</span>
      <span>{question.answerSentenceAfter}</span>
    </div>
  </div>
}

function GraphItem({ question, answers }: { question: GraphQuestion; answers: boolean }) {
  const { chartType, scale, chartTitle, yLabel, unit, categories, values, maxAxis, subQuestions } = question

  const renderBarChart = () => {
    const svgW = 560
    const svgH = 260
    const leftPad = 68
    const rightPad = 20
    const topPad = 18
    const bottomPad = 42
    const plotW = svgW - leftPad - rightPad
    const plotH = svgH - topPad - bottomPad
    const ticks = Math.round(maxAxis / scale)
    const barSlot = plotW / categories.length
    const barW = Math.min(54, barSlot * 0.56)

    return <svg className="graph-bar-svg" viewBox={`0 0 ${svgW} ${svgH}`} aria-hidden="true">
      {Array.from({ length: ticks + 1 }, (_, i) => {
        const val = i * scale
        const y = topPad + plotH - (val / maxAxis) * plotH
        return <g key={i}>
          <line x1={leftPad} y1={y} x2={svgW - rightPad} y2={y} stroke={i === 0 ? '#111' : '#ccc'} strokeWidth={i === 0 ? 2 : 1} />
          <text x={leftPad - 10} y={y} textAnchor="end" dominantBaseline="central" fontSize="13" fontWeight="600" fill="#222">{val}</text>
        </g>
      })}
      <line x1={leftPad} y1={topPad} x2={leftPad} y2={topPad + plotH} stroke="#111" strokeWidth="2" />
      <text x={18} y={topPad + plotH / 2} textAnchor="middle" fontSize="13" fontWeight="700" fill="#222" transform={`rotate(-90 18 ${topPad + plotH / 2})`}>{yLabel}</text>
      {categories.map((cat, i) => {
        const cx = leftPad + barSlot * (i + 0.5)
        const h = (values[i] / maxAxis) * plotH
        const y = topPad + plotH - h
        return <g key={cat}>
          <rect x={cx - barW / 2} y={y} width={barW} height={h} fill="#9eb4ad" stroke="#111" strokeWidth="1.8" />
          <text x={cx} y={topPad + plotH + 22} textAnchor="middle" fontSize="14" fontWeight="700" fill="#111">{cat}</text>
        </g>
      })}
    </svg>
  }

  const renderPictograph = () => (
    <div className="graph-picto-wrap">
      <table className="graph-picto-table">
        <tbody>
          {categories.map((cat, i) => {
            const iconsCount = Math.round(values[i] / scale)
            return <tr key={cat}>
              <th className="graph-picto-cat">{cat}</th>
              <td className="graph-picto-icons">
                {Array.from({ length: iconsCount }, (_, k) => (
                  <span key={k} className="graph-picto-star">★</span>
                ))}
              </td>
            </tr>
          })}
        </tbody>
      </table>
      <div className="graph-picto-key">{question.lang === 'zh' ? '图例：' : 'Key: '}<strong>★ = {scale} {unit}</strong></div>
    </div>
  )

  return <div className="graph-item">
    <h3 className="graph-chart-title">{chartTitle}</h3>
    {chartType === 'bar' ? renderBarChart() : renderPictograph()}
    <ol className="graph-questions">
      {subQuestions.map((sq, i) => (
        <li key={i} className="graph-q-row">
          <span className="graph-q-text">{sq.prompt}</span>
          <span className={`graph-q-box ${answers ? 'revealed' : ''}`}>{answers ? sq.answer : ''}</span>
        </li>
      ))}
    </ol>
  </div>
}

function MeasurementItem({ question, index, offset, showNumbers, answers }: {
  question: MeasurementQuestion
  index: number
  offset: number
  showNumbers: boolean
  answers: boolean
}) {
  if (question.mode === 'ruler' && question.startCm !== undefined && question.endCm !== undefined) {
    const startCm = question.startCm
    const endCm = question.endCm
    const padX = 24
    const cmPx = 42
    const svgW = padX * 2 + 12 * cmPx
    const svgH = 92
    const rulerY = 44
    const x1 = padX + startCm * cmPx
    const x2 = padX + endCm * cmPx

    return <div className="meas-item ruler">
      <div className="meas-ruler-top">
        {showNumbers && <small className="meas-qnum">{offset + index + 1}.</small>}
        <span className="meas-prompt">
          {question.lang === 'zh'
            ? `这根${question.objectLabel}有多长？`
            : `How long is the ${question.objectLabel?.toLowerCase()}?`}
        </span>
        <div className="meas-ans-wrap">
          <span className={`meas-box ${answers ? 'revealed' : ''}`}>{answers ? question.lengthCm : ''}</span>
          <span className="meas-unit">cm</span>
        </div>
      </div>
      <svg className="meas-ruler-svg" viewBox={`0 0 ${svgW} ${svgH}`} aria-hidden="true">
        {/* Object bar above ruler */}
        <rect x={x1} y={10} width={x2 - x1} height={22} rx={3} fill="#b8c4c0" stroke="#111" strokeWidth="1.8" />
        <line x1={x1} y1={32} x2={x1} y2={rulerY} stroke="#666" strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1={x2} y1={32} x2={x2} y2={rulerY} stroke="#666" strokeWidth="1.2" strokeDasharray="3 2" />
        {/* Ruler body */}
        <rect x={padX - 10} y={rulerY} width={12 * cmPx + 20} height={42} rx={2} fill="#fff" stroke="#111" strokeWidth="2" />
        {Array.from({ length: 25 }, (_, i) => {
          const cm = i / 2
          const x = padX + cm * cmPx
          const isWhole = i % 2 === 0
          return <g key={i}>
            <line x1={x} y1={rulerY} x2={x} y2={rulerY + (isWhole ? 16 : 10)} stroke="#111" strokeWidth={isWhole ? 1.8 : 1.1} />
            {isWhole && <text x={x} y={rulerY + 31} textAnchor="middle" fontSize="13" fontWeight="700" fill="#111">{cm}</text>}
          </g>
        })}
        <text x={padX + 12 * cmPx + 6} y={rulerY + 31} fontSize="11" fontWeight="700" fill="#444">cm</text>
      </svg>
    </div>
  }

  // area-perimeter
  const gw = question.gridW ?? 6
  const gh = question.gridH ?? 5
  const cell = 24
  const pad = 8
  const svgW = gw * cell + pad * 2
  const svgH = gh * cell + pad * 2
  const cellSet = new Set((question.cells ?? []).map(([r, c]) => `${r},${c}`))

  return <div className="meas-item area">
    {showNumbers && <small className="meas-qnum-abs">{offset + index + 1}.</small>}
    <svg className="meas-grid-svg" viewBox={`0 0 ${svgW} ${svgH}`} aria-hidden="true">
      {Array.from({ length: gh }, (_, r) =>
        Array.from({ length: gw }, (_, c) => {
          const filled = cellSet.has(`${r},${c}`)
          return <rect
            key={`${r}-${c}`}
            x={pad + c * cell}
            y={pad + r * cell}
            width={cell}
            height={cell}
            fill={filled ? '#9eb4ad' : '#fff'}
            stroke={filled ? '#111' : '#ccc'}
            strokeWidth={filled ? 1.6 : 0.9}
          />
        }),
      )}
    </svg>
    <div className="meas-ap-answers">
      <div className="meas-ap-row">
        <span>{question.lang === 'zh' ? '面积 =' : 'Area ='}</span>
        <span className={`meas-box sm ${answers ? 'revealed' : ''}`}>{answers ? question.area : ''}</span>
        <span className="meas-unit">cm²</span>
      </div>
      <div className="meas-ap-row">
        <span>{question.lang === 'zh' ? '周长 =' : 'Perimeter ='}</span>
        <span className={`meas-box sm ${answers ? 'revealed' : ''}`}>{answers ? question.perimeter : ''}</span>
        <span className="meas-unit">cm</span>
      </div>
    </div>
  </div>
}

function CoordinatesItem({ question, answers }: { question: CoordinatesQuestion; answers: boolean }) {
  const { lang, gridSize, items, subQuestions } = question
  const cell = 42
  const leftPad = 32
  const topPad = 12
  const bottomPad = 30
  const gridPx = gridSize * cell
  const svgW = leftPad + gridPx + 12
  const svgH = topPad + gridPx + bottomPad
  const itemMap = new Map(items.map(it => [`${it.row},${it.col}`, it]))

  return <div className="coord-item">
    <div className="coord-top-row">
      <svg className="coord-grid-svg" viewBox={`0 0 ${svgW} ${svgH}`} aria-hidden="true">
        {Array.from({ length: gridSize }, (_, displayRow) => {
          const row = gridSize - 1 - displayRow // top row is gridSize, bottom is 1
          const y = topPad + displayRow * cell
          return <g key={row}>
            <text x={leftPad - 12} y={y + cell / 2} textAnchor="end" dominantBaseline="central" fontSize="15" fontWeight="700" fill="#111">{row + 1}</text>
            {Array.from({ length: gridSize }, (_, col) => {
              const x = leftPad + col * cell
              const item = itemMap.get(`${row},${col}`)
              return <g key={col}>
                <rect x={x} y={y} width={cell} height={cell} fill="#fff" stroke="#333" strokeWidth="1.5" />
                {item && <CountingIconGlyph icon={item.icon} x={x + cell / 2} y={y + cell / 2} size={28} />}
              </g>
            })}
          </g>
        })}
        {Array.from({ length: gridSize }, (_, col) => (
          <text key={col} x={leftPad + col * cell + cell / 2} y={topPad + gridPx + 20} textAnchor="middle" fontSize="15" fontWeight="700" fill="#111">
            {String.fromCharCode(65 + col)}
          </text>
        ))}
      </svg>
      <svg className="coord-compass-svg" viewBox="0 0 110 110" aria-hidden="true">
        <circle cx="55" cy="55" r="34" fill="none" stroke="#ccc" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="55" y1="22" x2="55" y2="88" stroke="#111" strokeWidth="2.2" />
        <line x1="22" y1="55" x2="88" y2="55" stroke="#111" strokeWidth="2.2" />
        <polygon points="55,16 50,28 60,28" fill="#111" />
        <text x="55" y="11" textAnchor="middle" fontSize="14" fontWeight="800" fill="#111">{lang === 'zh' ? '北 N' : 'N'}</text>
        <text x="55" y="104" textAnchor="middle" fontSize="13" fontWeight="700" fill="#333">{lang === 'zh' ? '南 S' : 'S'}</text>
        <text x="100" y="59" textAnchor="middle" fontSize="13" fontWeight="700" fill="#333">{lang === 'zh' ? '东' : 'E'}</text>
        <text x="10" y="59" textAnchor="middle" fontSize="13" fontWeight="700" fill="#333">{lang === 'zh' ? '西' : 'W'}</text>
      </svg>
    </div>
    <ol className="graph-questions">
      {subQuestions.map((sq, i) => (
        <li key={i} className="graph-q-row">
          <span className="graph-q-text">{sq.prompt}</span>
          <span className={`graph-q-box ${answers ? 'revealed' : ''}`}>{answers ? sq.answer : ''}</span>
        </li>
      ))}
    </ol>
  </div>
}

export function WorksheetPage({ questions, settings, title, answers, offset, columns, fontSize, hanziBoxSize, dayLabel }: Props) {
  const isMissing = questions.length > 0 && 'value' in questions[0]
  const isLineArithmetic = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'line-arithmetic'
  const isDotToDot = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'dot-to-dot'
  const isLetterTrace = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'letter-trace'
  const isHanzi = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'hanzi'
  const isCounting = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'counting'
  const isCompare = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'compare'
  const isBonds = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'bonds'
  const isWordSearch = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'word-search'
  const isSudoku = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'sudoku'
  const isPatterns = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'patterns'
  const isMaze = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'maze'
  const isControl = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'control'
  const isChart = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'chart'
  const isPaper = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'paper'
  const isCalcudoku = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'calcudoku'
  const isCrossSum = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'cross-sum'
  const isMatching = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'matching'
  const isRecognition = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'recognition'
  const isPirateAdd = questions.length > 0 && 'kind' in questions[0] && questions[0].kind === 'pirate-add'
  const isNumberLine = questions.length > 0 && 'ticks' in questions[0] && !isLineArithmetic
  const resolvedColumns = isNumberLine || isLineArithmetic || isDotToDot || isLetterTrace || isHanzi || isWordSearch || isPatterns || isMaze || isControl || isChart || isPaper || isMatching || isRecognition ? 1 : (columns ?? settings.columns)
  const resolvedFontSize = fontSize ?? settings.fontSize
  const style = {
    '--paper-margin': `${settings.margin}mm`, '--equation-font': `${resolvedFontSize}pt`,
    '--columns': resolvedColumns, '--rows': Math.ceil(questions.length / resolvedColumns),
    '--answer-width': `${settings.answerWidth}mm`,
  } as CSSProperties
  return <article className="worksheet-page" style={style} aria-label={answers ? 'Answer key' : 'Worksheet'}>
    {(answers || settings.showTitle || settings.showName || settings.showDate) && <header className="worksheet-header">
      {(settings.showTitle || answers) && <h2>{answers ? (dayLabel ? `Answer key · ${dayLabel}` : 'Answer key') : (dayLabel ? `${title} · ${dayLabel}` : title)}</h2>}
      {!answers && (settings.showName || settings.showDate) && <div className="student-fields">
        {settings.showName && <span>Name <i /></span>}
        {settings.showDate && <span>Date <i /></span>}
      </div>}
    </header>}
    {isSudoku && (questions[0] as SudokuQuestion).symbolMode === 'icons' && <div className="sudoku-page-legend" aria-label="Symbols">
      <span>Symbols:</span>
      {(questions[0] as SudokuQuestion).icons.map(icon => <svg key={icon} className="sudoku-legend-icon" viewBox="0 0 24 24"><CountingIconGlyph icon={icon} x={12} y={12} size={20} /></svg>)}
    </div>}
    {isPirateAdd && <div className="pirate-legend">
      Key: {(questions[0] as PirateAddQuestion).includeHundreds && <><strong>□</strong> = 100 &nbsp;&nbsp; </>}<strong>X</strong> = 10 &nbsp;&nbsp; <strong>•</strong> = 1 &nbsp;&nbsp; (10 dots → 1 X)
    </div>}
    <div className={`question-grid ${isMissing ? 'missing-grid' : ''} ${isNumberLine || isLineArithmetic ? 'number-line-grid' : ''} ${isDotToDot ? 'dot-to-dot-grid' : ''} ${isLetterTrace ? 'trace-grid' : ''} ${isHanzi ? 'hanzi-grid' : ''} ${isCounting ? 'counting-grid' : ''} ${isCompare ? 'compare-grid' : ''} ${isBonds ? 'bonds-grid' : ''} ${isWordSearch ? 'word-search-grid' : ''} ${isSudoku || isCalcudoku || isCrossSum ? 'sudoku-grid' : ''} ${isPatterns ? 'patterns-grid' : ''} ${isMaze ? 'maze-grid' : ''} ${isControl ? 'control-grid' : ''} ${isChart || isPaper ? 'single-sheet-grid' : ''} ${isMatching ? 'matching-grid' : ''}`}>
      {questions.map((question, index) => 'kind' in question ? (question.kind === 'dot-to-dot' ? <DotToDotItem
        key={index}
        question={question}
        answers={answers}
      /> : question.kind === 'letter-trace' ? <LetterTraceItem
        key={index}
        question={question}
        answers={answers}
        totalRowsOnPage={questions.length * question.rows}
        margin={settings.margin}
      /> : question.kind === 'hanzi' ? <HanziItem
        key={index}
        question={question}
        answers={answers}
        boxSizeMm={hanziBoxSize}
      /> : question.kind === 'counting' ? <CountingItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'compare' ? <CompareItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'bonds' ? <BondsItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'word-search' ? <WordSearchItem
        key={index}
        question={question}
        answers={answers}
      /> : question.kind === 'sudoku' ? <SudokuItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
        pageCount={questions.length}
      /> : question.kind === 'patterns' ? <PatternsItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'maze' ? <MazeItem
        key={index}
        question={question}
        answers={answers}
        compact={questions.length > 1}
      /> : question.kind === 'control' ? <ControlItem
        key={index}
        question={question}
        answers={answers}
      /> : question.kind === 'chart' ? <ChartItem
        key={index}
        question={question}
      /> : question.kind === 'paper' ? <PaperItem
        key={index}
        question={question}
      /> : question.kind === 'calcudoku' ? <CalcudokuItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
        pageCount={questions.length}
      /> : question.kind === 'cross-sum' ? <CrossSumItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
        pageCount={questions.length}
      /> : question.kind === 'matching' ? <MatchingItem
        key={index}
        question={question}
        answers={answers}
      /> : question.kind === 'recognition' ? <RecognitionItem
        key={index}
        question={question}
        answers={answers}
      /> : question.kind === 'fractions' ? <FractionItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'time' ? <TimeItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
        compact={resolvedColumns >= 3}
      /> : question.kind === 'place' ? <PlaceValueItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'money' ? <MoneyItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'symmetry' ? <SymmetryItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'pirate-add' ? <PirateAddItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'word-problems' ? <WordProblemItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'graphs' ? <GraphItem
        key={index}
        question={question}
        answers={answers}
      /> : question.kind === 'measurement' ? <MeasurementItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
      /> : question.kind === 'coordinates' ? <CoordinatesItem
        key={index}
        question={question}
        answers={answers}
      /> : <LineArithmeticItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
        fontSize={resolvedFontSize}
      />) : 'ticks' in question ? <NumberLineItem
        key={index}
        question={question}
        index={index}
        offset={offset}
        showNumbers={settings.showNumbers}
        answers={answers}
        fontSize={resolvedFontSize}
      /> : 'value' in question ? <div className={`missing-cell ${answers && question.hidden ? 'revealed' : ''}`} key={index}>{!question.hidden || answers ? String(question.value).replace('-', '−') : ''}</div> : <div className="equation" key={index}>
        {settings.showNumbers && <small>{offset + index + 1}.</small>}
        <span>{formatEquation(question)}</span>
        <span className={`answer-space ${answers ? 'filled' : settings.answerStyle}`}>{answers ? String(question.answer).replace('-', '−') : ''}</span>
      </div>)}
    </div>
    {!answers && isSudoku && (() => {
      const tiles = (questions as SudokuQuestion[]).flatMap(q => q.cutTiles ?? [])
      if (tiles.length === 0) return null
      return <div className="sudoku-cut-strip">
        <div className="sudoku-cut-label">✂ Cut &amp; paste tiles ({tiles.length})</div>
        <div className={`sudoku-cut-grid ${tiles.length > 16 ? 'dense' : ''}`}>
          {tiles.map((icon, i) => <div className="sudoku-cut-tile" key={i}>
            <svg className="sudoku-cell-icon" viewBox="0 0 24 24"><CountingIconGlyph icon={icon} x={12} y={12} size={19} /></svg>
          </div>)}
        </div>
      </div>
    })()}
  </article>
}
