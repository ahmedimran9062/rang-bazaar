import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import NotFound from "../system/NotFound";
import { useVendors } from "../../context/VendorsContext";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import { email, first, phone, required } from "../../utils/validators";
import layout from "../../styles/layout.module.css";

// Used for both "Edit buyer" (editing) and "Add buyer"
export default function BuyerForm({ editing }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { buyers, getBuyer, addBuyer, updateBuyer } = useVendors();
  const { toast } = useFeedback();
  const b = (editing && getBuyer(id)) || {};

  const form = useForm({
    initial: { name: b.name || "", email: b.email || "", phone: b.phone || "" },
    validate: (v) => ({
      name: required(v.name, "Full name"),
      email: editing
        ? ""
        : first(
            required(v.email, "Email"),
            email(v.email),
            buyers.some((x) => x.email?.toLowerCase() === v.email.trim().toLowerCase())
              ? "A buyer with this email already exists"
              : "",
          ),
      phone: first(required(v.phone, "Phone number"), phone(v.phone)),
    }),
    onSubmit: (v) => {
      if (editing) {
        updateBuyer(id, { name: v.name.trim(), phone: v.phone.trim() });
        toast.success(`${v.name.trim()} was updated`);
      } else {
        addBuyer({ name: v.name.trim(), email: v.email.trim(), phone: v.phone.trim() });
        toast.success(`${v.name.trim()} was added`);
      }
      navigate("/dashboard/buyers");
    },
  });

  if (editing && !getBuyer(id)) {
    return <NotFound what="buyer" backTo="/dashboard/buyers" backLabel="Back to buyers" />;
  }

  return (
    <div className={layout.stackLg}>
      <h1>{editing ? "Edit buyer" : "Add buyer"}</h1>
      <form
        onSubmit={form.handleSubmit}
        noValidate
        className={`${layout.panel} ${layout.narrow} ${layout.stackLg}`}
      >
        <div className={layout.formGrid}>
          <FormField label="Full name" required {...form.field("name")} />
          <FormField
            label="Email"
            type="email"
            required
            readOnly={editing}
            hint={editing ? "Email cannot be changed" : undefined}
            {...form.field("email")}
          />
          <FormField label="Phone" type="tel" required placeholder="0300 1234567" {...form.field("phone")} />
        </div>
        <div className={layout.actions}>
          <Button type="submit" loading={form.submitting}>
            Save buyer
          </Button>
          <Button to="/dashboard/buyers" variant="outline">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
