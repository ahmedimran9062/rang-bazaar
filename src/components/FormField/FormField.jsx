import { useId, useState } from "react";
import Icon from "../Icon/Icon";
import styles from "./FormField.module.css";

// A label + input in one piece. The error message shows under the field.
// <FormField label="Email" type="email" placeholder="you@example.com" error="Enter a valid email" />
// <FormField label="City" as="select" options={['Lahore', 'Karachi']} placeholder="Choose a city" />
// <FormField label="Address" as="textarea" wide />
// options can be strings or { value, label }. hint="..." adds small help text.
// Password fields get a show/hide button automatically.
export default function FormField({
  label,
  as = "input",
  type = "text",
  options = [],
  placeholder,
  error,
  hint,
  wide,
  required,
  ...rest
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const [shown, setShown] = useState(false);
  const message = typeof error === "string" ? error : "";
  const hasError = Boolean(error);

  const common = {
    id,
    "aria-invalid": hasError || undefined,
    "aria-describedby":
      [message && errorId, hint && hintId].filter(Boolean).join(" ") ||
      undefined,
    required,
    ...rest,
  };

  let control;
  if (as === "select") {
    control = (
      <select {...common}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => {
          const value = typeof option === "string" ? option : option.value;
          const text = typeof option === "string" ? option : option.label;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
    );
  } else if (as === "textarea") {
    control = <textarea placeholder={placeholder} {...common} />;
  } else if (type === "password") {
    control = (
      <div className={styles.passwordWrap}>
        <input
          type={shown ? "text" : "password"}
          placeholder={placeholder}
          {...common}
        />
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setShown((prev) => !prev)}
          aria-label={shown ? "Hide password" : "Show password"}
          aria-pressed={shown}
        >
          <Icon name={shown ? "eyeOff" : "eye"} size={20} />
        </button>
      </div>
    );
  } else {
    control = <input type={type} placeholder={placeholder} {...common} />;
  }

  const className = [
    styles.field,
    as === "select" && styles.select,
    hasError && styles.hasError,
    wide && styles.wide,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {control}
      {hint && !message && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
      {message && (
        <span id={errorId} className={styles.error} role="alert">
          <Icon name="alert" size={16} />
          {message}
        </span>
      )}
    </div>
  );
}
