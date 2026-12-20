// Small validation helpers. Each one returns an error message, or "" when the value is fine.
// Used with the useForm hook: validate(values) returns an object like { email: "Enter a valid email" }.

export const required = (value, label = "This field") =>
  String(value ?? "").trim() ? "" : `${label} is required`;

export const email = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim())
    ? ""
    : "Enter a valid email address";

export const phone = (value) => {
  const text = String(value).trim();
  const digits = text.replace(/\D/g, "");
  if (!/^[\d\s+()-]+$/.test(text) || digits.length < 10 || digits.length > 14)
    return "Enter a valid phone number (10 to 14 digits)";
  return "";
};

export const minLength = (value, min, label = "This field") =>
  String(value).trim().length >= min
    ? ""
    : `${label} must be at least ${min} characters`;

export const maxLength = (value, max, label = "This field") =>
  String(value).trim().length <= max
    ? ""
    : `${label} must be ${max} characters or fewer`;

export const positiveNumber = (value, label = "This field") => {
  if (String(value).trim() === "") return `${label} is required`;
  const n = Number(value);
  if (Number.isNaN(n) || n <= 0) return `${label} must be more than 0`;
  return "";
};

export const wholeNumber = (value, label = "This field", { min = 0 } = {}) => {
  if (String(value).trim() === "") return `${label} is required`;
  const n = Number(value);
  if (!Number.isInteger(n) || n < min)
    return `${label} must be a whole number${min ? ` of ${min} or more` : ""}`;
  return "";
};

export const postalCode = (value) =>
  !String(value).trim() || /^\d{4,6}$/.test(String(value).trim())
    ? ""
    : "Postal code should be 4 to 6 digits";

export const password = (value) =>
  String(value).length >= 6 ? "" : "Password must be at least 6 characters";

// Runs a list of checks and returns the first message that fails
export const first = (...messages) => messages.find(Boolean) || "";

// Removes empty messages so `Object.keys(errors).length === 0` means "valid"
export const clean = (errors) =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
