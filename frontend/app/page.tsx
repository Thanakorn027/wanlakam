import Link from 'next/link'
import styles from '@/styles/home.module.css'

export default function Home() {
  return (
    <main className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Worddee.ai</h1>
        <p className={styles.subtitle}>Improve Your English Through Daily Practice</p>
        
        <div className={styles.cardGrid}>
          <Link href="/word-of-the-day" className={styles.card}>
            <h2>📝 Word of the Day</h2>
            <p>Get a random word and practice creating sentences</p>
          </Link>
          
          <Link href="/dashboard" className={styles.card}>
            <h2>📊 Dashboard</h2>
            <p>View your progress and learning statistics</p>
          </Link>
        </div>
      </div>
    </main>
  )
}
