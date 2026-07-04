export type AlertScope = 'daily' | 'stay'
export type AlertResource = 'water' | 'energy' | 'both'
export type SavingsTarget = 10 | 15 | 20

export interface ConsumptionAlertSettings {
  enabled: boolean
  scope: AlertScope
  targetPercent: SavingsTarget
  resource: AlertResource
}

export const defaultAlertSettings: ConsumptionAlertSettings = {
  enabled: false,
  scope: 'daily',
  targetPercent: 15,
  resource: 'both',
}

const STORAGE_KEY = 'ecopuntos-alerts'

export function loadAlertSettings(): ConsumptionAlertSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultAlertSettings
    return { ...defaultAlertSettings, ...JSON.parse(raw) }
  } catch {
    return defaultAlertSettings
  }
}

export function saveAlertSettings(settings: ConsumptionAlertSettings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
}
