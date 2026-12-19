import { icons } from './icons.jsx'
import styles from './ProductImage.module.css'

// Placeholder product picture: a tinted box with a line icon.
// size: 'sm' (table thumbnail) | 'md' (cart line) | 'lg' (product page) | 'card' (fills a product card)
// tint: 'amber' | 'pink' | 'green' | 'blue' | 'purple' | 'orange'
export default function ProductImage({ icon, tint = 'amber', size = 'md' }) {
  return (
    <div className={`${styles.box} ${styles[size]} ${styles[tint]}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {icons[icon]}
      </svg>
    </div>
  )
}
