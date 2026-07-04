import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { AssistantWidget } from '../assistant/AssistantWidget'
import { BottomNav } from './BottomNav'

export function AppShell() {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col bg-sand-50 pb-36">
      <main className="flex-1 px-4 pt-4">
        <Outlet />
      </main>
      <AssistantWidget />
      <BottomNav />
    </div>
  )
}
