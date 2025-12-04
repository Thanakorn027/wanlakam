'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import styles from '@/styles/progress-chart.module.css'

interface ChartData {
  date: string
  score: number
}

interface ProgressChartProps {
  data: ChartData[]
}

export default function ProgressChart({ data }: ProgressChartProps) {
  if (!data || data.length === 0) {
    return <p className={styles.noData}>No data available yet. Start practicing to see your progress!</p>
  }

  return (
    <div className={styles.chartContainer}>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis domain={[0, 10]} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#4CAF50"
            activeDot={{ r: 8 }}
            name="Score"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
