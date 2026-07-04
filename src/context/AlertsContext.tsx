import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  defaultAlertSettings,
  loadAlertSettings,
  saveAlertSettings,
  type ConsumptionAlertSettings,
} from '../types/alerts'

interface AlertsContextValue {
  settings: ConsumptionAlertSettings
  updateSettings: (patch: Partial<ConsumptionAlertSettings>) => void
}

const AlertsContext = createContext<AlertsContextValue | null>(null)

export function AlertsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<ConsumptionAlertSettings>(loadAlertSettings)

  const updateSettings = useCallback((patch: Partial<ConsumptionAlertSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch }
      saveAlertSettings(next)
      return next
    })
  }, [])

  const value = useMemo(() => ({ settings, updateSettings }), [settings, updateSettings])

  return <AlertsContext.Provider value={value}>{children}</AlertsContext.Provider>
}

export function useConsumptionAlerts() {
  const ctx = useContext(AlertsContext)
  if (!ctx) throw new Error('useConsumptionAlerts must be used within AlertsProvider')
  return ctx
}

export { defaultAlertSettings }
