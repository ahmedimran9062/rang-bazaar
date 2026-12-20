import Icon from "../Icon/Icon";
import styles from "./QuantityStepper.module.css";

// The  –  3  +  control used in the cart and on the product page.
// min and max stop it: the buttons turn off at the limits.
export default function QuantityStepper({ value, onChange, min = 1, max, label = "Quantity" }) {
  const atMin = value <= min;
  const atMax = max !== undefined && value >= max;
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={atMin}
        onClick={() => onChange(value - 1)}
      >
        <Icon name="minus" size={18} />
      </button>
      <output aria-live="polite" className="tabular">
        {value}
      </output>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={atMax}
        onClick={() => onChange(value + 1)}
      >
        <Icon name="plus" size={18} />
      </button>
    </div>
  );
}
