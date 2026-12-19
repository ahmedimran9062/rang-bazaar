import styles from './StatCard.module.css'

// tint: 'amber' | 'pink' | 'green' | 'blue'
export default function StatCard({ label, value, tint = 'amber' }) {
  return (
    <div className={`${styles.card} ${styles[tint]}`}>
      <span>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  )
}
