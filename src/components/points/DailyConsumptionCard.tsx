interface DailyConsumptionCardProps {
  consumed: number
  baseline: number
  savings: number
  consumptionPercent: number
}

export function DailyConsumptionCard({
  consumed,
  baseline,
  savings,
  consumptionPercent,
}: DailyConsumptionCardProps) {
  const isBelowAverage = consumed < baseline

  return (
    <div className="rounded-2xl border border-oasis-100 bg-oasis-50 p-4">
      <h3 className="mb-1 text-sm font-medium text-oasis-700">Cupo de hoy</h3>
      <p className="mb-3 text-xs text-stone-600">
        {baseline} pts = consumo promedio esperado para tu alojamiento
      </p>

      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-2xl font-bold text-stone-800">
          {consumed}
          <span className="text-base font-normal text-stone-500"> / {baseline} pts</span>
        </span>
        <span className="text-sm text-stone-500">{consumptionPercent}% del promedio</span>
      </div>

      <div className="relative mb-3 h-3 overflow-hidden rounded-full bg-white">
        <div
          className={`h-full rounded-full transition-all ${
            isBelowAverage ? 'bg-oasis-500' : 'bg-sun-400'
          }`}
          style={{ width: `${Math.min(100, consumptionPercent)}%` }}
        />
        <div
          className="absolute top-0 h-full w-0.5 bg-stone-400/60"
          style={{ left: '100%', transform: 'translateX(-100%)' }}
          title="Promedio esperado"
        />
      </div>

      {isBelowAverage ? (
        <p className="rounded-xl bg-white px-3 py-2 text-sm font-medium text-oasis-700">
          +{savings} pts de ahorro hoy — se sumarán al banco al cerrar el día
        </p>
      ) : (
        <p className="rounded-xl bg-white px-3 py-2 text-sm text-stone-600">
          Consumo en o sobre el promedio. Sin castigo — hoy no generas puntos extra.
        </p>
      )}
    </div>
  )
}
