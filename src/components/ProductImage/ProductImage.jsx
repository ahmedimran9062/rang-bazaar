import { icons } from './icons.jsx'
import styles from './ProductImage.module.css'

// Product picture. Shows the uploaded photo when there is one, otherwise a tinted box with a line icon.
// size: 'sm' (table thumbnail) | 'md' (cart line) | 'lg' (product page) | 'card' (fills a product card)
// tint: 'amber' | 'pink' | 'green' | 'blue' | 'purple' | 'orange'
export default function ProductImage({ icon, tint = 'amber', size = 'md', image, alt = '' }) {
  if (image) {
    return (
      <div className={`${styles.box} ${styles[size]} ${styles.photo}`}>
        <img src={image} alt={alt} loading="lazy" />
      </div>
    )
  }
  return (
    <div className={`${styles.box} ${styles[size]} ${styles[tint]}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {icons[icon]}
      </svg>
    </div>
  )
}
