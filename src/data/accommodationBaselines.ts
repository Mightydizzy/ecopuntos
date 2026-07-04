export type AccommodationType =
  | 'camping_basico'
  | 'camping_mar'
  | 'cabana_matrimonial'
  | 'cabana_familiar'
  | 'casa_grande'

export interface AccommodationBaseline {
  id: AccommodationType
  label: string
  waterLitersPerDay: number
  energyKwhPerDay: number
  pointsPerDay: number
}

const ENERGY_POINTS_PER_KWH = 10

export function litersToPoints(liters: number): number {
  return Math.round(liters)
}

export function kwhToPoints(kwh: number): number {
  return Math.round(kwh * ENERGY_POINTS_PER_KWH)
}

export function pointsToKwh(points: number): number {
  return points / ENERGY_POINTS_PER_KWH
}

export const accommodationBaselines: Record<AccommodationType, AccommodationBaseline> = {
  camping_basico: {
    id: 'camping_basico',
    label: 'Camping básico',
    waterLitersPerDay: 80,
    energyKwhPerDay: 3,
    pointsPerDay: 80 + 3 * ENERGY_POINTS_PER_KWH,
  },
  camping_mar: {
    id: 'camping_mar',
    label: 'Camping frente al mar',
    waterLitersPerDay: 100,
    energyKwhPerDay: 4,
    pointsPerDay: 100 + 4 * ENERGY_POINTS_PER_KWH,
  },
  cabana_matrimonial: {
    id: 'cabana_matrimonial',
    label: 'Cabaña matrimonial',
    waterLitersPerDay: 120,
    energyKwhPerDay: 6,
    pointsPerDay: 120 + 6 * ENERGY_POINTS_PER_KWH,
  },
  cabana_familiar: {
    id: 'cabana_familiar',
    label: 'Cabaña familiar',
    waterLitersPerDay: 200,
    energyKwhPerDay: 10,
    pointsPerDay: 200 + 10 * ENERGY_POINTS_PER_KWH,
  },
  casa_grande: {
    id: 'casa_grande',
    label: 'Casa grande (6+ pers.)',
    waterLitersPerDay: 280,
    energyKwhPerDay: 14,
    pointsPerDay: 280 + 14 * ENERGY_POINTS_PER_KWH,
  },
}

export function getBaseline(type: AccommodationType): AccommodationBaseline {
  return accommodationBaselines[type]
}
