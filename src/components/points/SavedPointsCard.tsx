import { Coins } from 'lucide-react'

interface SavedPointsCardProps {
  points: number
}

export function SavedPointsCard({ points }: SavedPointsCardProps) {
  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-oasis-100 p-2.5 text-oasis-600">
          <Coins className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm text-stone-500">Banco acumulado (canjeable)</p>
          <p className="text-2xl font-bold text-oasis-600">{points} pts</p>
          <p className="text-xs text-stone-400">Solo puntos ahorrados de días anteriores</p>
        </div>
      </div>
    </div>
  )
}
