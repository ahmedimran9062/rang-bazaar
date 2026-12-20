import styles from './Stars.module.css'

// <Stars value={4.6} /> shows 5 stars, filled up to the rounded value
export default function Stars({ value }) {
  const filled = Math.round(value)
  return (
    <span className={styles.stars} role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} className={n <= filled ? styles.star : `${styles.star} ${styles.off}`} />
      ))}
    </span>
  )
}
