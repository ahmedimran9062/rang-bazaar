import { Link } from "react-router-dom";
import Spinner from "../Spinner/Spinner";
import styles from "./Button.module.css";

// <Button>Save</Button>                  -> a normal button
// <Button to="/cart">Go to cart</Button>  -> a link that looks like a button
// variant: 'primary' (default) | 'green' | 'outline' | 'danger' | 'ghost'
// size:    'md' (default, 44px) | 'sm' (36px, used inside tables) | 'big' (48px)
// loading: shows a spinner, keeps the width and blocks extra clicks
// big and block still work as before: <Button big block>
export default function Button({
  to,
  variant = "primary",
  size,
  big,
  block,
  loading,
  type = "button",
  disabled,
  children,
  ...rest
}) {
  const finalSize = size || (big ? "big" : "md");
  const className = [
    styles.button,
    styles[variant],
    styles[finalSize],
    block && styles.block,
    loading && styles.loading,
  ]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      className={className}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <Spinner size={16} />}
      <span className={styles.label}>{children}</span>
    </button>
  );
}
