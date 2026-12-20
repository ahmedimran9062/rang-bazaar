import Icon from "../Icon/Icon";
import Button from "../Button/Button";
import styles from "./EmptyState.module.css";

// Used when a list, table or page has nothing to show.
// <EmptyState icon="cart" title="Your cart is empty" text="..." action={{ label: "Start shopping", to: "/" }} />
// action can have `to` (link) or `onClick` (button). `compact` is for inside a table or panel.
export default function EmptyState({
  icon = "inbox",
  title,
  text,
  action,
  secondary,
  compact,
}) {
  return (
    <div className={`${styles.empty} ${compact ? styles.compact : ""}`}>
      <span className={styles.icon}>
        <Icon name={icon} size={compact ? 24 : 32} />
      </span>
      <h2 className={styles.title}>{title}</h2>
      {text && <p className={styles.text}>{text}</p>}
      {(action || secondary) && (
        <div className={styles.actions}>
          {action && (
            <Button to={action.to} onClick={action.onClick}>
              {action.label}
            </Button>
          )}
          {secondary && (
            <Button
              variant="outline"
              to={secondary.to}
              onClick={secondary.onClick}
            >
              {secondary.label}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
