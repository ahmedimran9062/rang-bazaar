import Button from "../Button/Button";
import FormField from "../FormField/FormField";
import { useAuth } from "../../context/AuthContext";
import { useVendors } from "../../context/VendorsContext";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import { first, minLength, password as passwordRule, phone, postalCode, required } from "../../utils/validators";
import layout from "../../styles/layout.module.css";

export default function ProfileForm({ title = "Profile" }) {
  const { user, role, changePassword } = useAuth();
  const { buyers, vendors, addBuyer, updateBuyer, addVendor, updateVendor } = useVendors();
  const { toast } = useFeedback();

  const isVendor = role === "vendor";
  const isAdmin = role === "admin";
  const email = user.email;

  const sameEmail = (x) => x.email?.toLowerCase() === email.toLowerCase();
  const record = isVendor ? vendors.find(sameEmail) : buyers.find(sameEmail);
  const r = record || {};

  const form = useForm({
    initial: {
      shop: r.shop || "",
      owner: r.owner || "",
      name: r.name || "",
      phone: r.phone || "",
      city: r.city || "",
      postalCode: r.postalCode || "",
      address: r.address || "",
      password: "",
      confirmPassword: "",
    },
    validate: (v) => {
      const errors = {};
      if (isVendor) {
        errors.shop = required(v.shop, "Shop name");
        errors.owner = required(v.owner, "Owner name");
        errors.phone = first(required(v.phone, "Phone number"), phone(v.phone));
        errors.address = first(required(v.address, "Shop address"), minLength(v.address, 8, "Shop address"));
      } else if (!isAdmin) {
        errors.name = required(v.name, "Full name");
        errors.phone = first(required(v.phone, "Phone number"), phone(v.phone));
        errors.postalCode = postalCode(v.postalCode);
      }
      if (v.password) {
        errors.password = passwordRule(v.password);
        errors.confirmPassword = v.confirmPassword !== v.password ? "Passwords do not match" : "";
      }
      return errors;
    },
    onSubmit: async (v) => {
      if (!isAdmin) {
        const fields = isVendor
          ? { shop: v.shop, owner: v.owner, phone: v.phone, address: v.address }
          : { name: v.name, phone: v.phone, city: v.city, postalCode: v.postalCode, address: v.address };
        const trimmed = Object.fromEntries(Object.entries(fields).map(([k, val]) => [k, val.trim()]));
        if (isVendor) {
          if (record) updateVendor(record.id, trimmed);
          else addVendor({ ...trimmed, email });
        } else {
          if (record) updateBuyer(record.id, trimmed);
          else addBuyer({ ...trimmed, email });
        }
      }

      if (v.password) {
        try {
          await changePassword(v.password);
        } catch (err) {
          throw new Error(
            err.code === "auth/requires-recent-login"
              ? "For safety, log out and log in again, then change your password."
              : "Could not change your password.",
          );
        }
      }

      form.setValues((prev) => ({ ...prev, password: "", confirmPassword: "" }));
      toast.success("Changes saved");
    },
  });

  return (
    <form
      onSubmit={form.handleSubmit}
      noValidate
      className={`${layout.panel} ${layout.narrow} ${layout.stackLg}`}
    >
      <h2>{title}</h2>

      <div className={layout.formGrid}>
        <FormField label="Email" type="email" defaultValue={email} readOnly />

        {isVendor && (
          <>
            <FormField label="Shop name" required readOnly={Boolean(record)} {...form.field("shop")} />
            <FormField label="Owner name" required {...form.field("owner")} />
            <FormField label="Phone" type="tel" required {...form.field("phone")} />
            <FormField label="Shop address" as="textarea" rows="3" wide required {...form.field("address")} />
          </>
        )}

        {!isVendor && !isAdmin && (
          <>
            <FormField label="Full name" required {...form.field("name")} />
            <FormField label="Phone" type="tel" required {...form.field("phone")} />
            <FormField label="City" {...form.field("city")} />
            <FormField label="Postal code" inputMode="numeric" {...form.field("postalCode")} />
            <FormField label="Address" as="textarea" rows="3" wide {...form.field("address")} />
          </>
        )}

        <FormField
          label="New password"
          type="password"
          autoComplete="new-password"
          placeholder="Leave empty to keep current"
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

      <div className={layout.actions}>
        <Button type="submit" loading={form.submitting}>
          Save changes
        </Button>
      </div>
    </form>
  );
}
