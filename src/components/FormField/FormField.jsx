import styles from "./FormField.module.css";

// A label + input in one piece.
// <FormField label="Email" type="email" placeholder="you@example.com" />
// <FormField label="City" as="select" options={['Lahore', 'Karachi']} />
// <FormField label="Address" as="textarea" wide />
// error="..." shows a red message under the field (for form validation later)
export default function FormField({
  label,
  as = "input",
  type = "text",
  options = [],
  error,
  wide,
  ...rest
}) {
  let control;
  if (as === "select") {
    control = (
      <select {...rest}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    );
  } else if (as === "textarea") {
    control = <textarea {...rest} />;
  } else {
    control = <input type={type} {...rest} />;
  }

  const className = [
    styles.field,
    error && styles.hasError,
    wide && styles.wide,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={className}>
      {label}
      {error && <span className={styles.error}>{error}</span>}

      {control}
    </label>
  );
}
