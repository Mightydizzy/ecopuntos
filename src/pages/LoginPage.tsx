import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Leaf } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { APP_NAME } from '../constants/appVersion'

export function LoginPage() {
  const { user, login, loginAsDemo } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [stayCode, setStayCode] = useState('')

  if (user) {
    return <Navigate to="/" replace />
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    login(email, stayCode)
    navigate('/')
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-6 py-12">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-oasis-500 text-white">
          <Leaf className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-bold text-stone-800">{APP_NAME}</h1>
        <p className="mt-1 text-sm text-stone-500">Estadía sostenible</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-stone-600">
            Correo
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            className="min-h-11 w-full rounded-xl border border-sand-200 bg-white px-4 text-stone-800 outline-none focus:border-oasis-500 focus:ring-2 focus:ring-oasis-500/20"
          />
        </div>
        <div>
          <label htmlFor="stayCode" className="mb-1 block text-sm font-medium text-stone-600">
            Código de estadía
          </label>
          <input
            id="stayCode"
            type="text"
            value={stayCode}
            onChange={(e) => setStayCode(e.target.value)}
            placeholder="CF-2847"
            className="min-h-11 w-full rounded-xl border border-sand-200 bg-white px-4 text-stone-800 outline-none focus:border-oasis-500 focus:ring-2 focus:ring-oasis-500/20"
          />
        </div>
        <button
          type="submit"
          className="min-h-12 w-full rounded-xl bg-oasis-500 font-semibold text-white transition-colors hover:bg-oasis-600"
        >
          Iniciar sesión
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-sand-200" />
        <span className="text-xs text-stone-400">o</span>
        <div className="h-px flex-1 bg-sand-200" />
      </div>

      <button
        type="button"
        onClick={() => {
          loginAsDemo()
          navigate('/')
        }}
        className="min-h-12 w-full rounded-xl border-2 border-oasis-500 font-semibold text-oasis-600 transition-colors hover:bg-oasis-50"
      >
        Entrar como demo (María López)
      </button>

      <p className="mt-6 text-center text-xs text-stone-400">
        Prototipo — cualquier correo y código son válidos
      </p>
    </div>
  )
}
