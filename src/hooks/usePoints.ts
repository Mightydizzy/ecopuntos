import { useMemo } from 'react'
import { getBaseline, kwhToPoints, litersToPoints } from '../data/accommodationBaselines'
import {
  consumptionHistory,
  dayConsumptionPoints,
  daySavings,
  getStayTotalBaseline,
  getStayTotalConsumption,
} from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import type { ConsumptionAlertSettings } from '../types/alerts'

export function usePoints() {
  const { user, bankPoints } = useAuth()

  return useMemo(() => {
    if (!user) {
      return null
    }

    const baseline = getBaseline(user.accommodation)
    const today = consumptionHistory.find((d) => !d.closed) ?? consumptionHistory.at(-1)!
    const closedDays = consumptionHistory.filter((d) => d.closed)

    const todayWaterPts = litersToPoints(today.waterLiters)
    const todayEnergyPts = kwhToPoints(today.energyKwh)
    const todayTotalPts = dayConsumptionPoints(today)
    const todaySavings = daySavings(today, user.accommodation)

    const waterBaselinePts = litersToPoints(baseline.waterLitersPerDay)
    const energyBaselinePts = kwhToPoints(baseline.energyKwhPerDay)

    const waterPercentBelow = Math.round(
      ((baseline.waterLitersPerDay - today.waterLiters) / baseline.waterLitersPerDay) * 100,
    )
    const energyPercentBelow = Math.round(
      ((baseline.energyKwhPerDay - today.energyKwh) / baseline.energyKwhPerDay) * 100,
    )

    const stayTotalConsumption = getStayTotalConsumption(consumptionHistory)
    const stayTotalBaseline = getStayTotalBaseline(user.accommodation, user.totalNights)

    const historyWithSavings = consumptionHistory.map((day) => ({
      ...day,
      consumptionPts: dayConsumptionPoints(day),
      baselinePts: baseline.pointsPerDay,
      savingsPts: daySavings(day, user.accommodation),
      waterPts: litersToPoints(day.waterLiters),
      energyPts: kwhToPoints(day.energyKwh),
    }))

    return {
      baseline,
      today,
      closedDays,
      todayWaterPts,
      todayEnergyPts,
      todayTotalPts,
      todaySavings,
      waterBaselinePts,
      energyBaselinePts,
      waterPercentBelow,
      energyPercentBelow,
      bankPoints,
      stayTotalConsumption,
      stayTotalBaseline,
      historyWithSavings,
      consumptionPercent: Math.round((todayTotalPts / baseline.pointsPerDay) * 100),
    }
  }, [user, bankPoints])
}

export function computeAlertStatus(
  points: NonNullable<ReturnType<typeof usePoints>>,
  settings: ConsumptionAlertSettings,
) {
  if (!settings.enabled) {
    return { status: 'off' as const, message: '' }
  }

  const thresholdRatio = 1 - settings.targetPercent / 100

  if (settings.scope === 'daily') {
    const threshold = Math.round(points.baseline.pointsPerDay * thresholdRatio)
    const usage = points.todayTotalPts

    if (usage <= threshold) {
      return {
        status: 'ok' as const,
        message: `Meta diaria (${settings.targetPercent}% ahorro): vas bien`,
        threshold,
        usage,
      }
    }

    if (usage <= points.baseline.pointsPerDay) {
      return {
        status: 'warning' as const,
        message: `Te acercas al promedio esperado. Meta: ${settings.targetPercent}% bajo el promedio`,
        threshold,
        usage,
      }
    }

    return {
      status: 'over' as const,
      message: 'Hoy superaste el promedio. Sin castigo — solo no generas puntos extra',
      threshold,
      usage,
    }
  }

  const threshold = Math.round(points.stayTotalBaseline * thresholdRatio)
  const usage = points.stayTotalConsumption
  const percentBelow = Math.round(((threshold - usage) / points.stayTotalBaseline) * 100)

  if (usage <= threshold) {
    return {
      status: 'ok' as const,
      message: `Meta de estadía: vas ${Math.max(0, percentBelow)}% bajo tu objetivo`,
      threshold,
      usage,
    }
  }

  return {
    status: 'warning' as const,
    message: 'Revisa tu meta de estadía — aún puedes ajustar hábitos',
    threshold,
    usage,
  }
}

export function getDailyThreshold(
  pointsPerDay: number,
  targetPercent: number,
): number {
  return Math.round(pointsPerDay * (1 - targetPercent / 100))
}

export function getStayThreshold(
  stayBaseline: number,
  targetPercent: number,
): number {
  return Math.round(stayBaseline * (1 - targetPercent / 100))
}
