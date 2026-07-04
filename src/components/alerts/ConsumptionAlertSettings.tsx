import { useConsumptionAlerts } from '../../context/AlertsContext'
import {
  getDailyThreshold,
  getStayThreshold,
  usePoints,
} from '../../hooks/usePoints'
import type { AlertResource, AlertScope, SavingsTarget } from '../../types/alerts'

export function ConsumptionAlertSettings() {
  const { settings, updateSettings } = useConsumptionAlerts()
  const points = usePoints()

  if (!points) return null

  const previewThreshold =
    settings.scope === 'daily'
      ? getDailyThreshold(points.baseline.pointsPerDay, settings.targetPercent)
      : getStayThreshold(points.stayTotalBaseline, settings.targetPercent)

  return (
    <section className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-stone-800">Alertas de consumo</h3>
          <p className="text-xs text-stone-500">
            Avisos para ayudarte a alcanzar tu meta de ahorro
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={settings.enabled}
          onClick={() => updateSettings({ enabled: !settings.enabled })}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
            settings.enabled ? 'bg-oasis-500' : 'bg-stone-300'
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
              settings.enabled ? 'translate-x-5' : ''
            }`}
          />
        </button>
      </div>

      <div className={`space-y-4 ${settings.enabled ? '' : 'pointer-events-none opacity-40'}`}>
        <div>
          <label className="mb-2 block text-xs font-medium text-stone-600">
            Alcance de la meta
          </label>
          <div className="flex gap-2">
            {(['daily', 'stay'] as AlertScope[]).map((scope) => (
              <button
                key={scope}
                type="button"
                onClick={() => updateSettings({ scope })}
                className={`min-h-11 flex-1 rounded-xl text-sm font-medium transition-colors ${
                  settings.scope === scope
                    ? 'bg-oasis-500 text-white'
                    : 'bg-sand-100 text-stone-600'
                }`}
              >
                {scope === 'daily' ? 'Por día' : 'Por estadía'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-stone-600">
            Objetivo de ahorro
          </label>
          <div className="flex gap-2">
            {([10, 15, 20] as SavingsTarget[]).map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => updateSettings({ targetPercent: pct })}
                className={`min-h-11 flex-1 rounded-xl text-sm font-medium transition-colors ${
                  settings.targetPercent === pct
                    ? 'bg-oasis-500 text-white'
                    : 'bg-sand-100 text-stone-600'
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-stone-600">Recurso</label>
          <div className="flex gap-2">
            {(
              [
                ['both', 'Ambos'],
                ['water', 'Agua'],
                ['energy', 'Energía'],
              ] as [AlertResource, string][]
            ).map(([resource, label]) => (
              <button
                key={resource}
                type="button"
                onClick={() => updateSettings({ resource })}
                className={`min-h-11 flex-1 rounded-xl text-sm font-medium transition-colors ${
                  settings.resource === resource
                    ? 'bg-oasis-500 text-white'
                    : 'bg-sand-100 text-stone-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-oasis-50 px-3 py-2.5 text-sm text-oasis-700">
          <p className="font-medium">Vista previa del umbral</p>
          <p className="mt-1 text-xs text-oasis-600">
            {settings.scope === 'daily'
              ? `Consumir hasta ${previewThreshold} pts/día (${settings.targetPercent}% bajo el promedio de ${points.baseline.pointsPerDay} pts)`
              : `Consumir hasta ${previewThreshold} pts en ${points.stayTotalBaseline / points.baseline.pointsPerDay} noches (${settings.targetPercent}% bajo ${points.stayTotalBaseline} pts)`}
          </p>
        </div>
      </div>
    </section>
  )
}
