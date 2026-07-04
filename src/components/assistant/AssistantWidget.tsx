import { useMemo, useState } from 'react'
import { assistantMessages, type AssistantMessage } from '../../data/assistantMessages'
import { useConsumptionAlerts } from '../../context/AlertsContext'
import { computeAlertStatus, usePoints } from '../../hooks/usePoints'
import { AssistantAvatar } from './AssistantAvatar'
import { AssistantDialog } from './AssistantDialog'

function pickContextualMessage(
  points: NonNullable<ReturnType<typeof usePoints>>,
  alertStatus: ReturnType<typeof computeAlertStatus>,
): AssistantMessage {
  if (alertStatus.status === 'warning' || alertStatus.status === 'over') {
    return (
      assistantMessages.find((m) => m.id === 'water-alert') ??
      assistantMessages[0]
    )
  }

  if (points.todaySavings > 50) {
    return assistantMessages.find((m) => m.id === 'on-track') ?? assistantMessages[0]
  }

  if (points.bankPoints > 0) {
    return assistantMessages.find((m) => m.id === 'redeem-tip') ?? assistantMessages[0]
  }

  return assistantMessages.find((m) => m.id === 'neutral-range') ?? assistantMessages[0]
}

export function AssistantWidget() {
  const points = usePoints()
  const { settings } = useConsumptionAlerts()
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const alertStatus = useMemo(
    () => (points ? computeAlertStatus(points, settings) : { status: 'off' as const, message: '' }),
    [points, settings],
  )

  const defaultMessage = useMemo(
    () => (points ? pickContextualMessage(points, alertStatus) : assistantMessages[0]),
    [points, alertStatus],
  )

  const currentMessage = open
    ? assistantMessages[index % assistantMessages.length]
    : defaultMessage

  const mood =
    alertStatus.status === 'warning' || alertStatus.status === 'over'
      ? 'alert'
      : currentMessage.mood

  if (!points) return null

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIndex(assistantMessages.findIndex((m) => m.id === defaultMessage.id))
          setOpen(true)
        }}
        className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-4 z-30 flex items-center gap-2 rounded-full border border-sand-200 bg-white py-1.5 pl-1.5 pr-4 shadow-lg transition-transform active:scale-95"
        aria-label="Abrir asistente virtual"
      >
        <AssistantAvatar mood={mood} size="sm" />
        <span className="max-w-[120px] truncate text-xs font-medium text-stone-600">
          {mood === 'alert' ? 'Tengo un aviso' : '¿Un consejo?'}
        </span>
      </button>

      {open && (
        <AssistantDialog
          message={currentMessage}
          onClose={() => setOpen(false)}
          onNext={() => setIndex((i) => (i + 1) % assistantMessages.length)}
        />
      )}
    </>
  )
}
