import styles from './Badge.module.css'

// variant: 'pending' | 'good' | 'info' | 'bad'
export default function Badge({ variant = 'pending', children }) {
  return <span className={`${styles.badge} ${styles[variant]}`}>{children}</span>
}
