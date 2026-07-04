import { NavLink } from 'react-router-dom'
import { BarChart3, Eye, Gift, Home, User } from 'lucide-react'

const tabs = [
  { to: '/', label: 'Inicio', icon: Home },
  { to: '/estadisticas', label: 'Stats', icon: BarChart3 },
  { to: '/canjear', label: 'Canjear', icon: Gift },
  { to: '/vision', label: 'Visión', icon: Eye },
  { to: '/perfil', label: 'Perfil', icon: User },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-sand-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1 pb-[env(safe-area-inset-bottom)] pt-1">
        {tabs.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-2 text-[10px] font-medium transition-colors ${
                isActive
                  ? 'text-oasis-600'
                  : 'text-stone-400 hover:text-stone-600'
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
            <span className="truncate">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
