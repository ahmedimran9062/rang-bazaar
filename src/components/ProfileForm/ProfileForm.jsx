import { useState } from "react";
import Button from "../Button/Button";
import FormField from "../FormField/FormField";
import { useAuth } from "../../context/AuthContext";
import { useVendors } from "../../context/VendorsContext";
import layout from "../../styles/layout.module.css";

export default function ProfileForm({ title = "Profile" }) {
  const { user, role, changePassword } = useAuth();
  const { buyers, vendors, addBuyer, updateBuyer, addVendor, updateVendor } =
    useVendors();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const isVendor = role === "vendor";
  const isAdmin = role === "admin";
  const email = user.email;

  const sameEmail = (x) => x.email?.toLowerCase() === email.toLowerCase();
  const record = isVendor ? vendors.find(sameEmail) : buyers.find(sameEmail);
  const r = record || {};

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setMessage("");
    setError("");

    const { password, confirmPassword, ...fields } = Object.fromEntries(
      new FormData(form),
    );

    if (password) {
      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }
    }

    if (!isAdmin) {
      if (isVendor) {
        record
          ? updateVendor(record.id, fields)
          : addVendor({ ...fields, email });
      } else {
        record
          ? updateBuyer(record.id, fields)
          : addBuyer({ ...fields, email });
      }
    }

    if (password) {
      try {
        await changePassword(password);
      } catch (err) {
        setError(
          err.code === "auth/requires-recent-login"
            ? "For safety, log out and log in again, then change your password."
            : "Could not change your password.",
        );
        return;
      }
    }

    form.password.value = "";
    form.confirmPassword.value = "";
    setMessage("Changes saved");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`${layout.panel} ${layout.narrow} ${layout.stackLg}`}
    >
      <h2>{title}</h2>

      <div className={layout.formGrid}>
        <FormField label="Email" type="email" defaultValue={email} readOnly />

        {isVendor && (
          <>
            <FormField
              label="Shop name"
              name="shop"
              defaultValue={r.shop}
              readOnly={Boolean(record)}
            />
            <FormField label="Owner name" name="owner" defaultValue={r.owner} />
            <FormField
              label="Phone"
              name="phone"
              type="tel"
              defaultValue={r.phone}
            />
            <FormField
              label="Shop address"
              name="address"
              as="textarea"
              rows="3"
              wide
              defaultValue={r.address}
            />
          </>
        )}

        {!isVendor && !isAdmin && (
          <>
            <FormField label="Full name" name="name" defaultValue={r.name} />
            <FormField
              label="Phone"
              name="phone"
              type="tel"
              defaultValue={r.phone}
            />
            <FormField label="City" name="city" defaultValue={r.city} />
            <FormField
              label="Postal code"
              name="postalCode"
              defaultValue={r.postalCode}
            />
            <FormField
              label="Address"
              name="address"
              as="textarea"
              rows="3"
              wide
              defaultValue={r.address}
            />
          </>
        )}

        <FormField
          label="New password"
          name="password"
          type="password"
          placeholder="Leave empty to keep current"
        />
        <FormField
          label="Confirm password"
          name="confirmPassword"
          type="password"
        />
      </div>

      {error && <p className={layout.formError}>{error}</p>}
      {message && <p className={layout.muted}>{message}</p>}

      <div className={layout.actions}>
        <Button type="submit">Save changes</Button>
      </div>
    </form>
  );
}
