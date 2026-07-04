export type AssistantMood = 'neutral' | 'greeting' | 'alert' | 'congrats' | 'tip'

export interface AssistantMessage {
  id: string
  mood: AssistantMood
  title: string
  body: string
}

export const assistantMessages: AssistantMessage[] = [
  {
    id: 'welcome',
    mood: 'greeting',
    title: '¡Bienvenida!',
    body: 'Te acompaño a cuidar los recursos durante tu estadía. Tu cupo diario refleja un consumo normal; si usas menos, acumulas puntos para canjear.',
  },
  {
    id: 'shower-tip',
    mood: 'tip',
    title: 'Consejo de ducha',
    body: 'Una ducha breve ayuda a mantener buena presión para todos. Después de la playa, enjuaga primero la arena fuera de la cabina.',
  },
  {
    id: 'lights-tip',
    mood: 'tip',
    title: 'Apaga al salir',
    body: 'Recuerda apagar las luces al salir de la cabaña. La iluminación LED del complejo mantiene los caminos seguros sin gastar de más.',
  },
  {
    id: 'on-track',
    mood: 'congrats',
    title: 'Vas muy bien',
    body: 'Tu consumo de hoy está por debajo del promedio de tu cabaña. Tus hábitos ayudan a cuidar este lugar para todos.',
  },
  {
    id: 'neutral-range',
    mood: 'neutral',
    title: 'Dentro del rango',
    body: 'Tu consumo se mantiene dentro del rango esperado para una familia en cabaña costera.',
  },
  {
    id: 'water-alert',
    mood: 'alert',
    title: 'Consumo de agua',
    body: 'Ojo: hoy el uso de agua subió un poco. Una ducha más corta puede ayudarte a mantener tu meta de ahorro.',
  },
  {
    id: 'energy-alert',
    mood: 'alert',
    title: 'Uso de energía',
    body: 'El consumo eléctrico se acerca a tu meta. Revisa luces encendidas y cargadores conectados sin uso.',
  },
  {
    id: 'beach-hours',
    mood: 'tip',
    title: 'Horario pico',
    body: 'Entre las 14:00 y 18:00 hay más demanda en las duchas. Si puedes, dúchate un poco antes o después.',
  },
  {
    id: 'solar-context',
    mood: 'tip',
    title: 'Energía del lugar',
    body: 'El complejo usa energía solar. Cargar dispositivos de día aprovecha mejor la producción limpia.',
  },
  {
    id: 'redeem-tip',
    mood: 'congrats',
    title: 'Puntos acumulados',
    body: 'Los puntos que ahorraste ayer ya están en tu banco. Puedes canjearlos por beneficios en la tienda del complejo.',
  },
]
