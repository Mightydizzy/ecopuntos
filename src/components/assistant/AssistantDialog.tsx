import { X } from 'lucide-react'
import type { AssistantMessage } from '../../data/assistantMessages'
import { AssistantAvatar } from './AssistantAvatar'

interface AssistantDialogProps {
  message: AssistantMessage
  onClose: () => void
  onNext: () => void
}

export function AssistantDialog({ message, onClose, onNext }: AssistantDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 pb-28">
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl"
        role="dialog"
        aria-labelledby="assistant-title"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <AssistantAvatar mood={message.mood} />
            <div>
              <p className="text-xs font-medium text-oasis-600">Asistente EcoPuntos</p>
              <h2 id="assistant-title" className="font-semibold text-stone-800">
                {message.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-stone-400 hover:bg-sand-100"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-stone-600">{message.body}</p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onNext}
            className="min-h-11 flex-1 rounded-xl bg-sand-100 text-sm font-medium text-stone-700"
          >
            Otro consejo
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 flex-1 rounded-xl bg-oasis-500 text-sm font-medium text-white"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  )
}
