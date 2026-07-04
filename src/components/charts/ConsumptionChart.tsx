import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface ChartDay {
  label: string
  waterLiters: number
  energyKwh: number
  waterBaseline: number
  energyBaseline: number
  savingsPts: number
}

interface ConsumptionChartProps {
  data: ChartDay[]
}

export function WaterEnergyChart({ data }: ConsumptionChartProps) {
  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-stone-700">Agua (litros)</h3>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <ReferenceLine
            y={data[0]?.waterBaseline}
            stroke="#4a7c59"
            strokeDasharray="4 4"
            label={{ value: 'Promedio', fontSize: 10, fill: '#4a7c59' }}
          />
          <Bar dataKey="waterLiters" name="Consumo" fill="#5ba4c9" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function EnergyChart({ data }: ConsumptionChartProps) {
  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-stone-700">Energía (kWh)</h3>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <ReferenceLine
            y={data[0]?.energyBaseline}
            stroke="#4a7c59"
            strokeDasharray="4 4"
          />
          <Line
            type="monotone"
            dataKey="energyKwh"
            name="Consumo"
            stroke="#e8b84a"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SavingsChart({
  data,
}: {
  data: { label: string; savingsPts: number; baselinePts: number; consumptionPts: number }[]
}) {
  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-stone-700">Ahorro diario (pts)</h3>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Bar dataKey="savingsPts" name="Ahorro" fill="#4a7c59" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function buildChartData(
  history: {
    label: string
    waterLiters: number
    energyKwh: number
    savingsPts: number
    consumptionPts: number
    baselinePts: number
  }[],
  waterBaseline: number,
  energyBaseline: number,
): ChartDay[] {
  return history.map((d) => ({
    label: d.label,
    waterLiters: d.waterLiters,
    energyKwh: d.energyKwh,
    waterBaseline,
    energyBaseline,
    savingsPts: d.savingsPts,
  }))
}
