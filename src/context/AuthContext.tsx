import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  consumptionHistory,
  daySavings,
  demoUser,
  getClosedDaysSavings,
  type DemoUser,
} from '../data/mockData'

interface AuthContextValue {
  user: DemoUser | null
  bankPoints: number
  login: (email: string, stayCode: string) => void
  loginAsDemo: () => void
  logout: () => void
  closeDay: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const AUTH_KEY = 'ecopuntos-auth'
const BANK_KEY = 'ecopuntos-bank'
const HISTORY_KEY = 'ecopuntos-history'

function loadUser(): DemoUser | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw ? (JSON.parse(raw) as DemoUser) : null
  } catch {
    return null
  }
}

function loadBank(): number {
  const stored = localStorage.getItem(BANK_KEY)
  if (stored) return Number(stored)
  return getClosedDaysSavings(consumptionHistory, demoUser.accommodation)
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(loadUser)
  const [bankPoints, setBankPoints] = useState<number>(loadBank)

  const login = useCallback((email: string, stayCode: string) => {
    const loggedUser: DemoUser = {
      ...demoUser,
      email: email.trim() || demoUser.email,
      stayCode: stayCode.trim() || demoUser.stayCode,
    }
    localStorage.setItem(AUTH_KEY, JSON.stringify(loggedUser))
    setUser(loggedUser)
    const bank = getClosedDaysSavings(consumptionHistory, loggedUser.accommodation)
    localStorage.setItem(BANK_KEY, String(bank))
    setBankPoints(bank)
  }, [])

  const loginAsDemo = useCallback(() => {
    login(demoUser.email, demoUser.stayCode)
  }, [login])

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY)
    localStorage.removeItem(BANK_KEY)
    localStorage.removeItem(HISTORY_KEY)
    setUser(null)
    setBankPoints(0)
  }, [])

  const closeDay = useCallback(() => {
    if (!user) return
    const today = consumptionHistory.find((d) => !d.closed)
    if (!today) return
    const savings = daySavings(today, user.accommodation)
    const newBank = bankPoints + savings
    setBankPoints(newBank)
    localStorage.setItem(BANK_KEY, String(newBank))
  }, [user, bankPoints])

  const value = useMemo(
    () => ({ user, bankPoints, login, loginAsDemo, logout, closeDay }),
    [user, bankPoints, login, loginAsDemo, logout, closeDay],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
