import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useVendors } from "../../context/VendorsContext";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import layout from "../../styles/layout.module.css";

export default function Signup() {
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [formError, setFormError] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const { signup } = useAuth();
  const { addBuyer } = useVendors();
  const navigate = useNavigate();
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setSignupData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    setFormError("");
  };
  function validate() {
    const next = {};
    const email = signupData.email.trim();
    const digits = signupData.phone.replace(/\D/g, "");

    if (!signupData.fullName.trim()) next.fullName = "Full name is required";
    if (!email.includes("@") || !email.includes("."))
      next.email = "Enter a valid email";
    if (digits.length < 10) next.phone = "Enter a valid phone number";
    if (signupData.password.length < 6)
      next.password = "Password must be at least 6 characters";
    if (signupData.confirmPassword !== signupData.password)
      next.confirmPassword = "Passwords do not match";

    setErrors(next);
    return Object.keys(next).length === 0;
  }
  const submitHandler = async (e) => {
    e.preventDefault();
    if (Object.keys(signupData).length === 0) {
      setFormError("Enter your details");
      return;
    }
    setFormError("");
    if (!validate()) return;
    setSubmitting(true);

    try {
      await signup(signupData.email, signupData.password, "user");
      addBuyer({
        name: signupData.fullName.trim(),
        email: signupData.email.trim(),
        phone: signupData.phone.trim(),
      });
      navigate("/");
    } catch (err) {
      const message =
        err.code === "auth/email-already-in-use"
          ? "That email is already registered"
          : "Could not create account";
      setFormError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={layout.stackLg} onSubmit={submitHandler}>
      <h1>Create buyer account</h1>
      <div className={layout.stack}>
        <FormField
          label="Full name"
          name="fullName"
          onChange={changeHandler}
          value={signupData.fullName}
        />
        <FormField
          label="Email"
          type="email"
          name="email"
          onChange={changeHandler}
          value={signupData.email}
        />
        <FormField
          label="Phone"
          type="tel"
          name="phone"
          onChange={changeHandler}
          value={signupData.phone}
        />
        <FormField
          label="Password"
          type="password"
          name="password"
          onChange={changeHandler}
          error={errors.password}
          value={signupData.password}
        />
        <FormField
          label="Confirm password"
          type="password"
          name="confirmPassword"
          onChange={changeHandler}
          value={signupData.confirmPassword}
          error={errors.confirmPassword}
        />
      </div>
      {formError && <p className={layout.formError}>{formError}</p>}
      <Button type="submit" big block disabled={submitting}>
        {submitting ? "Signing up..." : "Sign up"}
      </Button>
      <p className={layout.muted}>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </form>
  );
}
