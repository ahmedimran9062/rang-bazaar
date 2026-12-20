import CountUp from "../CountUp/CountUp";
import styles from "./StatCard.module.css";

// tint: 'amber' | 'pink' | 'green' | 'blue'
// value can be a number (it counts up) or text. format turns the number into text (for example "Rs 1,200").
export default function StatCard({ label, value, tint = "amber", format }) {
  return (
    <div className={`${styles.card} ${styles[tint]}`}>
      <span className={styles.label}>{label}</span>
      <span className={`${styles.value} tabular`}>
        {typeof value === "number" ? (
          <CountUp value={value} format={format} />
        ) : (
          value
        )}
      </span>
    </div>
  );
}
