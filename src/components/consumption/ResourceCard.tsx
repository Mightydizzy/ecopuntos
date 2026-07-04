import { Droplets, Zap } from 'lucide-react'

interface ResourceCardProps {
  type: 'water' | 'energy'
  value: number
  unit: string
  points: number
  baselineValue: number
  baselinePoints: number
  percentBelow: number
}

export function ResourceCard({
  type,
  value,
  unit,
  points,
  baselineValue,
  baselinePoints,
  percentBelow,
}: ResourceCardProps) {
  const isWater = type === 'water'
  const Icon = isWater ? Droplets : Zap
  const colorClass = isWater ? 'text-water-500 bg-water-400/10' : 'text-sun-500 bg-sun-400/10'
  const barColor = isWater ? 'bg-water-400' : 'bg-sun-400'

  const usagePercent = Math.min(100, Math.round((points / baselinePoints) * 100))

  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <div className={`rounded-xl p-2 ${colorClass}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-medium text-stone-600">
            {isWater ? 'Agua' : 'Energía'}
          </p>
          <p className="text-lg font-bold text-stone-800">
            {value} {unit}
            <span className="ml-1 text-sm font-normal text-stone-400">
              ({points} pts)
            </span>
          </p>
        </div>
      </div>

      <div className="mb-1 h-2 overflow-hidden rounded-full bg-sand-100">
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{ width: `${usagePercent}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs">
        <span className="text-stone-500">
          Promedio: {baselineValue} {unit}
        </span>
        {percentBelow > 0 && (
          <span className="font-medium text-oasis-600">−{percentBelow}% vs promedio</span>
        )}
      </div>
    </div>
  )
}
