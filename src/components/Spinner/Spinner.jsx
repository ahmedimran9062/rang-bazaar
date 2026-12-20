import styles from "./Spinner.module.css";

// A small spinning ring. Takes the text colour of its parent.
// <Spinner /> inside a button, <Spinner size={32} label="Loading" /> on its own
export default function Spinner({ size = 18, label }) {
  return (
    <span
      className={styles.spinner}
      style={{ width: size, height: size }}
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
