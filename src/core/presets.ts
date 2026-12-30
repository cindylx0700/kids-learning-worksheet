import type { PageSettings } from '../worksheet/layout'

export type PresetKind = 'template' | 'exact'

export interface WorksheetPreset {
  id: string
  name: string
  tool: string
  kind: PresetKind
  settings: unknown
  page: PageSettings
  customTitle?: string
  seed?: number
  createdAt: number
}

const STORAGE_KEY = 'worksheet-studio.presets.v1'

export function loadPresets(): WorksheetPreset[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function savePresets(presets: WorksheetPreset[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(presets))
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function createPresetId() {
  return `preset-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}
