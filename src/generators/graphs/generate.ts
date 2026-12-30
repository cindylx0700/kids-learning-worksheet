import { seededRandom } from '../../core/random'

export type GraphType = 'bar' | 'pictograph'
export type GraphScale = 1 | 2 | 5
export type GraphLang = 'en' | 'zh'

export interface GraphsSettings {
  lang: GraphLang
  chartType: GraphType
  scale: GraphScale
}

export interface GraphSubQuestion {
  prompt: string
  answer: string
}

export interface GraphQuestion {
  kind: 'graphs'
  lang: GraphLang
  chartType: GraphType
  scale: GraphScale
  chartTitle: string
  yLabel: string
  unit: string
  categories: string[]
  values: number[] // exact values (multiples of scale)
  maxAxis: number
  subQuestions: GraphSubQuestion[]
}

export const defaultGraphs: GraphsSettings = {
  lang: 'en',
  chartType: 'bar',
  scale: 2,
}

const THEMES = [
  {
    title: 'Favourite Sports in Year 3',
    yLabel: 'Number of students',
    unit: 'students',
    categories: ['Soccer', 'Swimming', 'Cricket', 'Tennis', 'Netball'],
  },
  {
    title: 'Favourite Fruits',
    yLabel: 'Number of children',
    unit: 'children',
    categories: ['Apple', 'Banana', 'Mango', 'Orange', 'Strawberry'],
  },
  {
    title: 'Pets at Home',
    yLabel: 'Number of pets',
    unit: 'pets',
    categories: ['Dog', 'Cat', 'Fish', 'Bird', 'Rabbit'],
  },
  {
    title: 'Books Read This Week',
    yLabel: 'Number of books',
    unit: 'books',
    categories: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  },
  {
    title: 'How We Travel to School',
    yLabel: 'Number of students',
    unit: 'students',
    categories: ['Walk', 'Car', 'Bus', 'Bike', 'Train'],
  },
]

const ZH_THEMES = [
  {
    title: '同学们最喜欢的运动',
    yLabel: '人数',
    unit: '人',
    categories: ['足球', '游泳', '篮球', '网球', '乒乓球'],
  },
  {
    title: '小朋友最喜欢的水果',
    yLabel: '人数',
    unit: '人',
    categories: ['苹果', '香蕉', '芒果', '橘子', '草莓'],
  },
  {
    title: '家里养的宠物统计',
    yLabel: '数量（只）',
    unit: '只',
    categories: ['小狗', '小猫', '小鱼', '小鸟', '兔子'],
  },
  {
    title: '本周每天读书数量',
    yLabel: '本数',
    unit: '本',
    categories: ['周一', '周二', '周三', '周四', '周五'],
  },
  {
    title: '同学们上学的方式',
    yLabel: '人数',
    unit: '人',
    categories: ['步行', '开车', '公交', '骑车', '火车'],
  },
]

export function generateGraphs(settings: GraphsSettings, seed: number) {
  const { lang, chartType, scale } = settings
  const random = seededRandom(seed)
  const pool = lang === 'zh' ? ZH_THEMES : THEMES
  const theme = pool[Math.floor(random() * pool.length)]

  // Pick 5 distinct step counts in [1..7] so max & min are strictly unique!
  const stepPool = [1, 2, 3, 4, 5, 6, 7]
  for (let i = stepPool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[stepPool[i], stepPool[j]] = [stepPool[j], stepPool[i]]
  }
  const steps = stepPool.slice(0, theme.categories.length)
  const values = steps.map(s => s * scale)
  const maxStep = Math.max(...steps)
  const maxAxis = (maxStep + 1) * scale

  const maxIdx = values.indexOf(Math.max(...values))
  const minIdx = values.indexOf(Math.min(...values))
  const midIdx = [0, 1, 2, 3, 4].find(i => i !== maxIdx && i !== minIdx) ?? 0
  const total = values.reduce((a, b) => a + b, 0)
  const diff = values[maxIdx] - values[minIdx]

  const subQuestions: GraphSubQuestion[] = lang === 'zh' ? [
    {
      prompt: `图中“${theme.categories[midIdx]}”有多少${theme.unit}？`,
      answer: String(values[midIdx]),
    },
    {
      prompt: `哪一项数量最多？`,
      answer: theme.categories[maxIdx],
    },
    {
      prompt: `哪一项数量最少？`,
      answer: theme.categories[minIdx],
    },
    {
      prompt: `“${theme.categories[maxIdx]}”比“${theme.categories[minIdx]}”多多少${theme.unit}？`,
      answer: String(diff),
    },
    {
      prompt: `全部一共有多少${theme.unit}？`,
      answer: String(total),
    },
  ] : [
    {
      prompt: `How many ${theme.unit} are shown for ${theme.categories[midIdx]}?`,
      answer: String(values[midIdx]),
    },
    {
      prompt: `Which category has the most ${theme.unit}?`,
      answer: theme.categories[maxIdx],
    },
    {
      prompt: `Which category has the fewest ${theme.unit}?`,
      answer: theme.categories[minIdx],
    },
    {
      prompt: `How many more ${theme.unit} are in ${theme.categories[maxIdx]} than ${theme.categories[minIdx]}?`,
      answer: String(diff),
    },
    {
      prompt: `How many ${theme.unit} are there altogether?`,
      answer: String(total),
    },
  ]

  const question: GraphQuestion = {
    kind: 'graphs',
    lang,
    chartType,
    scale,
    chartTitle: theme.title,
    yLabel: theme.yLabel,
    unit: theme.unit,
    categories: theme.categories,
    values,
    maxAxis,
    subQuestions,
  }

  return { questions: [question], error: '' }
}
