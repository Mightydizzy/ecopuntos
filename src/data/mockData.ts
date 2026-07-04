import type { AccommodationType } from './accommodationBaselines'
import { getBaseline, kwhToPoints, litersToPoints } from './accommodationBaselines'

export interface DayConsumption {
  day: number
  label: string
  waterLiters: number
  energyKwh: number
  closed: boolean
}

export interface TimelineEvent {
  time: string
  label: string
  resource: 'water' | 'energy'
}

export interface Reward {
  id: string
  name: string
  description: string
  cost: number
  emoji: string
}

export interface DemoUser {
  name: string
  email: string
  stayCode: string
  accommodation: AccommodationType
  guests: number
  totalNights: number
  currentDay: number
}

export const demoUser: DemoUser = {
  name: 'María López',
  email: 'maria.lopez@email.com',
  stayCode: 'CF-2847',
  accommodation: 'cabana_familiar',
  guests: 4,
  totalNights: 3,
  currentDay: 2,
}

export const consumptionHistory: DayConsumption[] = [
  {
    day: 1,
    label: 'Día 1',
    waterLiters: 168,
    energyKwh: 6.7,
    closed: true,
  },
  {
    day: 2,
    label: 'Hoy',
    waterLiters: 145,
    energyKwh: 7.2,
    closed: false,
  },
]

export const todayTimeline: TimelineEvent[] = [
  { time: '08:30', label: 'Duchas matutinas', resource: 'water' },
  { time: '14:00', label: 'Regreso de la playa — duchas', resource: 'water' },
  { time: '17:30', label: 'Lavado de traje de baño', resource: 'water' },
  { time: '20:00', label: 'Iluminación y carga de celulares', resource: 'energy' },
  { time: '22:30', label: 'Luces exteriores apagadas', resource: 'energy' },
]

export const rewardsCatalog: Reward[] = [
  {
    id: 'bebida',
    name: 'Bebida en tienda',
    description: 'Jugo natural o agua con gas del complejo',
    cost: 30,
    emoji: '🥤',
  },
  {
    id: 'snack',
    name: 'Snack local',
    description: 'Barra de cereal o frutos secos de la tienda',
    cost: 45,
    emoji: '🥜',
  },
  {
    id: 'descuento',
    name: 'Descuento próxima visita',
    description: '10% en tu próxima estadía en el complejo',
    cost: 80,
    emoji: '🏷️',
  },
  {
    id: 'recuerdo',
    name: 'Recuerdo sustentable',
    description: 'Bolsa de tela reutilizable del complejo',
    cost: 50,
    emoji: '♻️',
  },
]

export function dayConsumptionPoints(day: DayConsumption): number {
  return litersToPoints(day.waterLiters) + kwhToPoints(day.energyKwh)
}

export function daySavings(day: DayConsumption, accommodation: AccommodationType): number {
  const baseline = getBaseline(accommodation)
  return Math.max(0, baseline.pointsPerDay - dayConsumptionPoints(day))
}

export function getClosedDaysSavings(
  history: DayConsumption[],
  accommodation: AccommodationType,
): number {
  return history
    .filter((d) => d.closed)
    .reduce((sum, d) => sum + daySavings(d, accommodation), 0)
}

export function getStayTotalConsumption(history: DayConsumption[]): number {
  return history.reduce((sum, d) => sum + dayConsumptionPoints(d), 0)
}

export function getStayTotalBaseline(accommodation: AccommodationType, nights: number): number {
  return getBaseline(accommodation).pointsPerDay * nights
}
