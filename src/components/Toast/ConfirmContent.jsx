import Button from "../Button/Button";
import Icon from "../Icon/Icon";
import styles from "./Confirm.module.css";

// The inside of the "Are you sure?" dialog
export default function ConfirmContent({ options, onAnswer }) {
  const {
    title = "Are you sure?",
    message,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    danger = true,
  } = options;

  return (
    <div className={styles.body}>
      <span className={`${styles.icon} ${danger ? styles.danger : ""}`}>
        <Icon name={danger ? "trash" : "info"} size={22} />
      </span>
      <h2 id="confirm-title" className={styles.title}>
        {title}
      </h2>
      {message && <p className={styles.message}>{message}</p>}
      <div className={styles.actions}>
        <Button variant="outline" onClick={() => onAnswer(false)} data-autofocus>
          {cancelLabel}
        </Button>
        <Button
          variant={danger ? "primary" : "green"}
          onClick={() => onAnswer(true)}
        >
          {confirmLabel}
        </Button>
      </div>
    </div>
  );
}
