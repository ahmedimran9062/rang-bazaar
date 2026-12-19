import { Link } from 'react-router-dom'
import styles from './Button.module.css'

// <Button>Save</Button>                 -> a normal button
// <Button to="/cart">Go to cart</Button> -> a link that looks like a button
// variant: 'primary' (default) | 'green' | 'outline' | 'danger'
export default function Button({ to, variant = 'primary', big, block, type = 'button', children, ...rest }) {
  const className = [styles.button, styles[variant], big && styles.big, block && styles.block]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={className} {...rest}>
      {children}
    </button>
  )
}
