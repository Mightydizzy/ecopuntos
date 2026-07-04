import { Clock, Moon } from 'lucide-react'
import { getBaseline } from '../data/accommodationBaselines'
import { todayTimeline } from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import { useConsumptionAlerts } from '../context/AlertsContext'
import { computeAlertStatus, usePoints } from '../hooks/usePoints'
import { AlertBadge } from '../components/alerts/AlertBadge'
import { ResourceCard } from '../components/consumption/ResourceCard'
import { DailyConsumptionCard } from '../components/points/DailyConsumptionCard'
import { SavedPointsCard } from '../components/points/SavedPointsCard'

export function HomePage() {
  const { user, bankPoints, closeDay } = useAuth()
  const { settings } = useConsumptionAlerts()
  const points = usePoints()

  if (!user || !points) return null

  const baseline = getBaseline(user.accommodation)
  const alertStatus = computeAlertStatus(points, settings)

  return (
    <div className="space-y-5">
      <header>
        <p className="text-sm text-stone-500">
          Día {user.currentDay} de {user.totalNights} · {baseline.label}
        </p>
        <h1 className="text-xl font-bold text-stone-800">Hola, {user.name.split(' ')[0]}</h1>
        <p className="text-sm text-stone-500">{user.guests} huéspedes</p>
      </header>

      <AlertBadge status={alertStatus.status} message={alertStatus.message} />

      <SavedPointsCard points={bankPoints} />

      <DailyConsumptionCard
        consumed={points.todayTotalPts}
        baseline={points.baseline.pointsPerDay}
        savings={points.todaySavings}
        consumptionPercent={points.consumptionPercent}
      />

      <div className="grid gap-3">
        <ResourceCard
          type="water"
          value={points.today.waterLiters}
          unit="L"
          points={points.todayWaterPts}
          baselineValue={baseline.waterLitersPerDay}
          baselinePoints={points.waterBaselinePts}
          percentBelow={points.waterPercentBelow}
        />
        <ResourceCard
          type="energy"
          value={points.today.energyKwh}
          unit="kWh"
          points={points.todayEnergyPts}
          baselineValue={baseline.energyKwhPerDay}
          baselinePoints={points.energyBaselinePts}
          percentBelow={points.energyPercentBelow}
        />
      </div>

      <section className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-stone-700">
          <Clock className="h-4 w-4" />
          Actividad de hoy
        </h3>
        <ul className="space-y-2">
          {todayTimeline.map((event) => (
            <li key={`${event.time}-${event.label}`} className="flex gap-3 text-sm">
              <span className="w-12 shrink-0 font-mono text-xs text-stone-400">
                {event.time}
              </span>
              <span className="text-stone-600">{event.label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-center gap-1 text-xs text-stone-400">
          <Moon className="h-3 w-3" />
          Picos post-playa (tarde) y uso nocturno de luz/carga
        </p>
      </section>

      <button
        type="button"
        onClick={closeDay}
        className="min-h-11 w-full rounded-xl border border-dashed border-oasis-300 bg-oasis-50 text-sm font-medium text-oasis-700"
      >
        Simular cierre de día (demo)
      </button>
    </div>
  )
}
