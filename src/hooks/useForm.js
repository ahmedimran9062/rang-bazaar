import { useState } from "react";

// Keeps form values, errors and the "submitting" flag in one place.
//
// const form = useForm({
//   initial: { email: "", password: "" },
//   validate: (values) => ({ email: email(values.email) }),   // return { field: "message" }
//   onSubmit: async (values) => { ... },                      // runs only when valid
// });
// <form onSubmit={form.handleSubmit}>
//   <FormField {...form.field("email")} label="Email" />
//   <Button type="submit" loading={form.submitting}>Save</Button>
//
// Errors appear when you leave a field or press submit, and update as you type after that.
export default function useForm({ initial, validate, onSubmit }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const run = (next) => {
    const result = validate ? validate(next) : {};
    return Object.fromEntries(Object.entries(result).filter(([, m]) => m));
  };

  function setValue(name, value) {
    setValues((prev) => {
      const next = { ...prev, [name]: value };
      if (touched[name] || errors[name]) {
        setErrors((old) => ({ ...old, [name]: run(next)[name] || "" }));
      }
      return next;
    });
    setSubmitError("");
  }

  function handleChange(e) {
    setValue(e.target.name, e.target.value);
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: run(values)[name] || "" }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    const found = run(values);
    setErrors(found);
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
    setSubmitError("");

    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      // move the keyboard to the first field that needs fixing
      const el = e.target.elements?.namedItem(firstBad);
      if (el && el.focus) el.focus();
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setSubmitError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // spread into <FormField {...form.field("name")} />
  function field(name) {
    return {
      name,
      value: values[name] ?? "",
      onChange: handleChange,
      onBlur: handleBlur,
      error: errors[name],
    };
  }

  function reset(next = initial) {
    setValues(next);
    setErrors({});
    setTouched({});
    setSubmitError("");
  }

  return {
    values,
    setValues,
    setValue,
    errors,
    setErrors,
    submitting,
    submitError,
    setSubmitError,
    handleSubmit,
    field,
    reset,
  };
}
