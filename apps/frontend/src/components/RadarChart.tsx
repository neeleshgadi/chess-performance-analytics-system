import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'

interface ChessDnaData {
  attack: number
  defense: number
  consistency: number
  stamina: number
  tactics: number
}

interface RadarChartProps {
  data: ChessDnaData
}

export function RadarChart({ data }: RadarChartProps) {
  if (!data) return null

  const chartData = [
    { subject: 'Attack', A: data.attack, fullMark: 100 },
    { subject: 'Defense', A: data.defense, fullMark: 100 },
    { subject: 'Consistency', A: data.consistency, fullMark: 100 },
    { subject: 'Stamina', A: data.stamina, fullMark: 100 },
    { subject: 'Tactics', A: data.tactics, fullMark: 100 },
  ]

  return (
    <div className="w-full h-full min-h-[250px] flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
          <PolarGrid stroke="rgba(255, 255, 255, 0.05)" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: 'rgba(255, 255, 255, 0.4)', fontSize: 9, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }} 
          />
          <Radar
            name="DNA"
            dataKey="A"
            stroke="#8b5cf6"
            fill="#8b5cf6"
            fillOpacity={0.4}
            animationDuration={1500}
            animationBegin={300}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  )
}
