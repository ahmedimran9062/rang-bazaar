import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useVendors } from "../../context/VendorsContext";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import layout from "../../styles/layout.module.css";

export default function VendorSignup() {
  const { signup } = useAuth();
  const { addVendor } = useVendors();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    shop: "",
    owner: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [firebaseError, setFirebaseError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    setFirebaseError("");
  }
  function validate() {
    const next = {};
    if (!form.shop.trim()) next.shop = "Shop name is required";
    if (!form.owner.trim()) next.owner = "Owner name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email";
    if (!/^[\d\s+-]{7,15}$/.test(form.phone.trim()))
      next.phone = "Enter a valid phone number";
    if (!form.address.trim()) next.address = "Shop address is required";
    if (form.password.length < 6)
      next.password = "Password must be at least 6 characters";
    if (form.confirmPassword !== form.password)
      next.confirmPassword = "Passwords do not match";
    setErrors(next);
    return Object.keys(next).length === 0;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setFirebaseError("");
    if (!validate()) return;

    try {
      setSubmitting(true);
      await signup(form.email, form.password, "vendor");
      addVendor({
        shop: form.shop.trim(),
        owner: form.owner.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      });
      navigate("/dashboard");
    } catch (err) {
      const message =
        err.code === "auth/email-already-in-use"
          ? "That email is already registered"
          : "Could not create account";
      setFirebaseError(message);
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <form className={layout.stackLg} onSubmit={handleSubmit}>
      <h1>Sell on Rang Bazaar</h1>
      <div className={layout.stack}>
        <FormField
          label="Shop name"
          name="shop"
          value={form.shop}
          onChange={handleChange}
          error={errors.shop}
        />
        <FormField
          label="Owner name"
          name="owner"
          value={form.owner}
          onChange={handleChange}
          error={errors.owner}
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormField
          label="Phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
        />
        <FormField
          label="Shop address"
          name="address"
          as="textarea"
          rows="3"
          value={form.address}
          onChange={handleChange}
          error={errors.address}
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <FormField
          label="Confirm password"
          name="confirmPassword"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
      </div>
      {firebaseError && <p className={layout.formError}>{firebaseError}</p>}

      <Button type="submit" big block disabled={submitting}>
        {submitting ? "Creating account..." : "Create vendor account"}
      </Button>
      <p className={layout.muted}>
        Already registered? <Link to="/login">Log in</Link>
      </p>
    </form>
  );
}
