import { LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getBaseline } from '../data/accommodationBaselines'
import { useAuth } from '../context/AuthContext'
import { ConsumptionAlertSettings } from '../components/alerts/ConsumptionAlertSettings'

export function ProfilePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) return null

  const baseline = getBaseline(user.accommodation)

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-xl font-bold text-stone-800">Perfil</h1>
        <p className="text-sm text-stone-500">Tu estadía y configuración</p>
      </header>

      <section className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
        <h3 className="mb-3 font-semibold text-stone-800">{user.name}</h3>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-stone-500">Correo</dt>
            <dd className="text-stone-700">{user.email}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-stone-500">Código</dt>
            <dd className="font-mono text-stone-700">{user.stayCode}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-stone-500">Alojamiento</dt>
            <dd className="text-stone-700">{baseline.label}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-stone-500">Huéspedes</dt>
            <dd className="text-stone-700">{user.guests}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-stone-500">Estadía</dt>
            <dd className="text-stone-700">
              {user.totalNights} noches (día {user.currentDay})
            </dd>
          </div>
        </dl>
      </section>

      <ConsumptionAlertSettings />

      <section className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
        <h3 className="mb-3 font-semibold text-stone-800">¿Cómo funciona?</h3>
        <ul className="space-y-3 text-sm text-stone-600">
          <li className="flex gap-2">
            <span className="font-bold text-oasis-600">1.</span>
            Cada día recibes un cupo igual al consumo promedio de tu alojamiento (ej. 300 pts
            en cabaña familiar).
          </li>
          <li className="flex gap-2">
            <span className="font-bold text-oasis-600">2.</span>
            Si consumes menos que ese promedio, el sobrante se guarda en tu banco al cerrar el
            día.
          </li>
          <li className="flex gap-2">
            <span className="font-bold text-oasis-600">3.</span>
            Los puntos acumulados se canjean por beneficios en la tienda del complejo. Consumir
            en el promedio no castiga — simplemente no genera puntos extra.
          </li>
        </ul>
      </section>

      <button
        type="button"
        onClick={handleLogout}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-red-200 text-sm font-medium text-red-600 hover:bg-red-50"
      >
        <LogOut className="h-4 w-4" />
        Cerrar sesión
      </button>
    </div>
  )
}
