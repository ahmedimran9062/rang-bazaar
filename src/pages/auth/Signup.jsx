import { Link, useNavigate } from "react-router-dom";
import { useVendors } from "../../context/VendorsContext";
import { useAuth } from "../../context/AuthContext";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import { email, first, password, phone, required } from "../../utils/validators";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import layout from "../../styles/layout.module.css";

export default function Signup() {
  const { signup } = useAuth();
  const { addBuyer } = useVendors();
  const { toast } = useFeedback();
  const navigate = useNavigate();

  const form = useForm({
    initial: { fullName: "", email: "", phone: "", password: "", confirmPassword: "" },
    validate: (v) => ({
      fullName: required(v.fullName, "Full name"),
      email: first(required(v.email, "Email"), email(v.email)),
      phone: first(required(v.phone, "Phone number"), phone(v.phone)),
      password: first(required(v.password, "Password"), password(v.password)),
      confirmPassword:
        v.confirmPassword !== v.password ? "Passwords do not match" : "",
    }),
    onSubmit: async (v) => {
      try {
        await signup(v.email.trim(), v.password, "user");
      } catch (err) {
        throw new Error(
          err.code === "auth/email-already-in-use"
            ? "That email is already registered"
            : "Could not create account. Please try again.",
        );
      }
      addBuyer({
        name: v.fullName.trim(),
        email: v.email.trim(),
        phone: v.phone.trim(),
      });
      toast.success("Account created. Welcome to Rang Bazaar!");
      navigate("/", { replace: true });
    },
  });

  return (
    <form className={layout.stackLg} onSubmit={form.handleSubmit} noValidate>
      <h1>Create buyer account</h1>
      <div className={layout.stack}>
        <FormField label="Full name" autoComplete="name" {...form.field("fullName")} />
        <FormField label="Email" type="email" autoComplete="email" {...form.field("email")} />
        <FormField label="Phone" type="tel" autoComplete="tel" placeholder="0300 1234567" {...form.field("phone")} />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          hint="At least 6 characters"
          {...form.field("password")}
        />
        <FormField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          {...form.field("confirmPassword")}
        />
      </div>
      {form.submitError && (
        <p className={layout.formError} role="alert">
          {form.submitError}
        </p>
      )}
      <Button type="submit" big block loading={form.submitting}>
        {form.submitting ? "Creating account..." : "Sign up"}
      </Button>
      <p className={layout.muted}>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </form>
  );
}
