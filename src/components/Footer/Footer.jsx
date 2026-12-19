import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <div className={styles.brand}>Rang Bazaar</div>
          <p className={styles.tagline}>Many vendors, one market.</p>
        </div>
        <nav className={styles.links} aria-label="Footer">
          <Link to="/">Shop</Link>
          <Link to="/vendor-signup">Sell with us</Link>
          <Link to="/login">Log in</Link>
        </nav>
      </div>
    </footer>
  )
}
