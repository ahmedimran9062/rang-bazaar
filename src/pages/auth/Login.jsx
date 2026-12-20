import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import { email, required } from "../../utils/validators";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import layout from "../../styles/layout.module.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { toast } = useFeedback();
  // if we were sent here from a protected page, go back there after logging in
  const from = location.state?.from?.pathname;

  const form = useForm({
    initial: { email: "", password: "" },
    validate: (v) => ({
      email: required(v.email, "Email") || email(v.email),
      password: required(v.password, "Password"),
    }),
    onSubmit: async (v) => {
      let userRole;
      try {
        userRole = await login(v.email.trim(), v.password);
      } catch {
        throw new Error("Invalid email or password");
      }
      toast.success("Welcome back!");
      const isStaff = userRole === "vendor" || userRole === "admin";
      navigate(from || (isStaff ? "/dashboard" : "/"), { replace: true });
    },
  });

  return (
    <form className={layout.stackLg} onSubmit={form.handleSubmit} noValidate>
      <h1>Log in</h1>
      <div className={layout.stack}>
        <FormField
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          {...form.field("email")}
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          {...form.field("password")}
        />
      </div>
      {form.submitError && (
        <p className={layout.formError} role="alert">
          {form.submitError}
        </p>
      )}
      <Button type="submit" big block loading={form.submitting}>
        {form.submitting ? "Logging in..." : "Log in"}
      </Button>
      <p className={layout.muted}>
        New here? <Link to="/signup">Create a buyer account</Link> or{" "}
        <Link to="/vendor-signup">sell on Rang Bazaar</Link>
      </p>
    </form>
  );
}
