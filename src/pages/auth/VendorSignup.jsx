import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useVendors } from "../../context/VendorsContext";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import { email, first, minLength, password, phone, required } from "../../utils/validators";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import layout from "../../styles/layout.module.css";

export default function VendorSignup() {
  const { signup } = useAuth();
  const { vendors, addVendor } = useVendors();
  const { toast } = useFeedback();
  const navigate = useNavigate();

  const form = useForm({
    initial: { shop: "", owner: "", email: "", phone: "", address: "", password: "", confirmPassword: "" },
    validate: (v) => ({
      shop: first(
        required(v.shop, "Shop name"),
        vendors.some((x) => x.shop.toLowerCase() === v.shop.trim().toLowerCase())
          ? "A shop with this name already exists"
          : "",
      ),
      owner: required(v.owner, "Owner name"),
      email: first(required(v.email, "Email"), email(v.email)),
      phone: first(required(v.phone, "Phone number"), phone(v.phone)),
      address: first(required(v.address, "Shop address"), minLength(v.address, 8, "Shop address")),
      password: first(required(v.password, "Password"), password(v.password)),
      confirmPassword: v.confirmPassword !== v.password ? "Passwords do not match" : "",
    }),
    onSubmit: async (v) => {
      try {
        await signup(v.email.trim(), v.password, "vendor");
      } catch (err) {
        throw new Error(
          err.code === "auth/email-already-in-use"
            ? "That email is already registered"
            : "Could not create account. Please try again.",
        );
      }
      addVendor({
        shop: v.shop.trim(),
        owner: v.owner.trim(),
        email: v.email.trim(),
        phone: v.phone.trim(),
        address: v.address.trim(),
      });
      toast.success("Your shop is ready. Welcome aboard!");
      navigate("/dashboard", { replace: true });
    },
  });

  return (
    <form className={layout.stackLg} onSubmit={form.handleSubmit} noValidate>
      <h1>Sell on Rang Bazaar</h1>
      <div className={layout.stack}>
        <FormField label="Shop name" {...form.field("shop")} />
        <FormField label="Owner name" autoComplete="name" {...form.field("owner")} />
        <FormField label="Email" type="email" autoComplete="email" {...form.field("email")} />
        <FormField label="Phone" type="tel" autoComplete="tel" placeholder="0300 1234567" {...form.field("phone")} />
        <FormField label="Shop address" as="textarea" rows="3" {...form.field("address")} />
        <FormField label="Password" type="password" autoComplete="new-password" hint="At least 6 characters" {...form.field("password")} />
        <FormField label="Confirm password" type="password" autoComplete="new-password" {...form.field("confirmPassword")} />
      </div>
      {form.submitError && (
        <p className={layout.formError} role="alert">
          {form.submitError}
        </p>
      )}
      <Button type="submit" big block loading={form.submitting}>
        {form.submitting ? "Creating account..." : "Create vendor account"}
      </Button>
      <p className={layout.muted}>
        Already registered? <Link to="/login">Log in</Link>
      </p>
    </form>
  );
}
