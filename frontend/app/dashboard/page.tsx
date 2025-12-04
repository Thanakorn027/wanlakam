'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import ProgressChart from '@/components/ProgressChart'
import styles from '@/styles/dashboard.module.css'

interface SummaryData {
  total_sentences: number
  average_score: number
  level_distribution: Record<string, number>
  weekly_progress: Array<{ date: string; score: number }>
}

export default function DashboardPage() {
  const [summary, setSummary] = useState<SummaryData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSummary()
  }, [])

  const fetchSummary = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:8000/api/summary')
      setSummary(response.data)
    } catch (error) {
      console.error('Error fetching summary:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className={styles.container}><p>Loading dashboard...</p></div>
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>📊 Your Learning Dashboard</h1>
        <p>Track your progress and improve your English skills</p>
      </div>

      {summary && (
        <div className={styles.content}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3>Total Sentences</h3>
              <p className={styles.statValue}>{summary.total_sentences}</p>
            </div>
            <div className={styles.statCard}>
              <h3>Average Score</h3>
              <p className={styles.statValue}>{summary.average_score.toFixed(1)}/10</p>
            </div>
          </div>

          <div className={styles.chartSection}>
            <h2>Weekly Progress</h2>
            <ProgressChart data={summary.weekly_progress} />
          </div>

          <div className={styles.levelSection}>
            <h2>Proficiency Level Distribution</h2>
            <div className={styles.levelGrid}>
              {Object.entries(summary.level_distribution).map(([level, count]) => (
                <div key={level} className={styles.levelCard}>
                  <p className={styles.levelName}>{level}</p>
                  <p className={styles.levelCount}>{count} sentences</p>
                </div>
              ))}
            </div>
          </div>

          <button onClick={fetchSummary} className={styles.refreshButton}>
            Refresh Dashboard
          </button>
        </div>
      )}
    </div>
  )
}
