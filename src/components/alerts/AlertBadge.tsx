import { Bell, CheckCircle, AlertTriangle } from 'lucide-react'

interface AlertBadgeProps {
  status: 'off' | 'ok' | 'warning' | 'over'
  message: string
}

export function AlertBadge({ status, message }: AlertBadgeProps) {
  if (status === 'off') return null

  const styles = {
    ok: 'border-oasis-200 bg-oasis-50 text-oasis-700',
    warning: 'border-sun-400/40 bg-sun-400/10 text-amber-800',
    over: 'border-stone-200 bg-stone-50 text-stone-600',
  }

  const Icon = status === 'ok' ? CheckCircle : status === 'warning' ? AlertTriangle : Bell

  return (
    <div
      className={`flex items-start gap-2 rounded-xl border px-3 py-2.5 text-sm ${styles[status]}`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{message}</span>
    </div>
  )
}
