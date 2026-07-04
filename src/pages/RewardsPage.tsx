import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { rewardsCatalog } from '../data/mockData'

export function RewardsPage() {
  const { bankPoints } = useAuth()
  const [redeemed, setRedeemed] = useState<string[]>([])
  const [toast, setToast] = useState<string | null>(null)

  function handleRedeem(id: string, name: string, cost: number) {
    if (bankPoints < cost || redeemed.includes(id)) return
    setRedeemed((prev) => [...prev, id])
    setToast(`¡Canjeaste "${name}"! (simulado)`)
    setTimeout(() => setToast(null), 3000)
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-xl font-bold text-stone-800">Canjear premios</h1>
        <p className="text-sm text-stone-500">
          Tienes <span className="font-semibold text-oasis-600">{bankPoints} pts</span> disponibles
        </p>
      </header>

      <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900">
        Solo puedes canjear puntos ahorrados de días anteriores. El cupo de hoy aún no está
        cerrado.
      </div>

      {toast && (
        <div className="rounded-xl bg-oasis-500 px-4 py-3 text-sm font-medium text-white">
          {toast}
        </div>
      )}

      <ul className="space-y-3">
        {rewardsCatalog.map((reward) => {
          const canAfford = bankPoints >= reward.cost
          const alreadyRedeemed = redeemed.includes(reward.id)

          return (
            <li
              key={reward.id}
              className="flex items-center gap-4 rounded-2xl border border-sand-200 bg-white p-4 shadow-sm"
            >
              <span className="text-3xl" aria-hidden>
                {reward.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-stone-800">{reward.name}</h3>
                <p className="text-xs text-stone-500">{reward.description}</p>
                <p className="mt-1 text-sm font-medium text-oasis-600">{reward.cost} pts</p>
              </div>
              <button
                type="button"
                disabled={!canAfford || alreadyRedeemed}
                onClick={() => handleRedeem(reward.id, reward.name, reward.cost)}
                className="min-h-11 shrink-0 rounded-xl px-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 bg-oasis-500 text-white hover:bg-oasis-600 disabled:bg-stone-300"
              >
                {alreadyRedeemed ? 'Canjeado' : canAfford ? 'Canjear' : 'Insuficiente'}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
