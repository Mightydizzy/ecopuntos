import { useConsumptionAlerts } from '../context/AlertsContext'
import { computeAlertStatus, usePoints } from '../hooks/usePoints'
import {
  buildChartData,
  EnergyChart,
  SavingsChart,
  WaterEnergyChart,
} from '../components/charts/ConsumptionChart'

export function StatsPage() {
  const points = usePoints()
  const { settings } = useConsumptionAlerts()

  if (!points) return null

  const chartData = buildChartData(
    points.historyWithSavings,
    points.baseline.waterLitersPerDay,
    points.baseline.energyKwhPerDay,
  )

  const alertStatus = computeAlertStatus(points, settings)
  const staySavings = points.stayTotalBaseline - points.stayTotalConsumption

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-xl font-bold text-stone-800">Estadísticas</h1>
        <p className="text-sm text-stone-500">
          Tu consumo refleja hábitos reales de una familia en cabaña costera
        </p>
      </header>

      <div className="rounded-2xl border border-oasis-100 bg-oasis-50 p-4">
        <p className="text-sm font-medium text-oasis-700">Resumen de estadía</p>
        <div className="mt-2 grid grid-cols-2 gap-3 text-center">
          <div className="rounded-xl bg-white p-3">
            <p className="text-xs text-stone-500">Consumo acumulado</p>
            <p className="text-lg font-bold text-stone-800">{points.stayTotalConsumption} pts</p>
          </div>
          <div className="rounded-xl bg-white p-3">
            <p className="text-xs text-stone-500">Promedio esperado</p>
            <p className="text-lg font-bold text-stone-800">{points.stayTotalBaseline} pts</p>
          </div>
        </div>
        {staySavings > 0 && (
          <p className="mt-2 text-center text-sm text-oasis-600">
            {staySavings} pts bajo el promedio acumulado de la estadía
          </p>
        )}
      </div>

      {settings.enabled && settings.scope === 'stay' && alertStatus.status !== 'off' && (
        <div className="rounded-xl border border-sand-200 bg-white px-3 py-2 text-sm text-stone-600">
          Meta de estadía activa: {alertStatus.message}
        </div>
      )}

      <WaterEnergyChart data={chartData} />
      <EnergyChart data={chartData} />
      <SavingsChart data={points.historyWithSavings} />

      <section className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm">
        <h3 className="border-b border-sand-100 px-4 py-3 text-sm font-semibold text-stone-700">
          Historial diario
        </h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-sand-50 text-left text-xs text-stone-500">
              <th className="px-4 py-2">Día</th>
              <th className="px-2 py-2">Consumo</th>
              <th className="px-2 py-2">Cupo</th>
              <th className="px-4 py-2">Ahorro</th>
            </tr>
          </thead>
          <tbody>
            {points.historyWithSavings.map((day) => (
              <tr key={day.day} className="border-t border-sand-100">
                <td className="px-4 py-2.5 font-medium">{day.label}</td>
                <td className="px-2 py-2.5">{day.consumptionPts}</td>
                <td className="px-2 py-2.5 text-stone-400">{day.baselinePts}</td>
                <td className="px-4 py-2.5 font-medium text-oasis-600">
                  +{day.savingsPts}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
