import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import NotFound from "../system/NotFound";
import { useVendors } from "../../context/VendorsContext";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import { email, first, minLength, phone, required } from "../../utils/validators";
import layout from "../../styles/layout.module.css";

export default function VendorForm({ editing }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { vendors, getVendor, addVendor, updateVendor } = useVendors();
  const { toast } = useFeedback();
  const v = (editing && getVendor(id)) || {};

  const form = useForm({
    initial: {
      shop: v.shop || "",
      owner: v.owner || "",
      email: v.email || "",
      phone: v.phone || "",
      address: v.address || "",
    },
    validate: (values) => ({
      shop: first(
        required(values.shop, "Shop name"),
        vendors.some(
          (x) =>
            x.shop.toLowerCase() === values.shop.trim().toLowerCase() &&
            String(x.id) !== String(id),
        )
          ? "A shop with this name already exists"
          : "",
      ),
      owner: required(values.owner, "Owner name"),
      email: first(
        required(values.email, "Email"),
        email(values.email),
        vendors.some(
          (x) =>
            x.email?.toLowerCase() === values.email.trim().toLowerCase() &&
            String(x.id) !== String(id),
        )
          ? "Another vendor already uses this email"
          : "",
      ),
      phone: first(required(values.phone, "Phone number"), phone(values.phone)),
      address: first(
        required(values.address, "Address"),
        minLength(values.address, 8, "Address"),
      ),
    }),
    onSubmit: (values) => {
      const data = Object.fromEntries(
        Object.entries(values).map(([k, val]) => [k, val.trim()]),
      );
      if (editing) {
        updateVendor(id, data);
        toast.success(`${data.shop} was updated`);
      } else {
        addVendor(data);
        toast.success(`${data.shop} was added`);
      }
      navigate("/dashboard/vendors");
    },
  });

  if (editing && !getVendor(id)) {
    return <NotFound what="vendor" backTo="/dashboard/vendors" backLabel="Back to vendors" />;
  }

  return (
    <div className={layout.stackLg}>
      <h1>{editing ? "Edit vendor" : "Add vendor"}</h1>
      <form
        onSubmit={form.handleSubmit}
        noValidate
        className={`${layout.panel} ${layout.narrow} ${layout.stackLg}`}
      >
        <div className={layout.formGrid}>
          <FormField label="Shop name" required {...form.field("shop")} />
          <FormField label="Owner name" required {...form.field("owner")} />
          <FormField label="Email" type="email" required {...form.field("email")} />
          <FormField label="Phone" type="tel" required placeholder="0300 1234567" {...form.field("phone")} />
          <FormField label="Address" as="textarea" rows="3" wide required {...form.field("address")} />
        </div>
        <div className={layout.actions}>
          <Button type="submit" loading={form.submitting}>
            Save vendor
          </Button>
          <Button to="/dashboard/vendors" variant="outline">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
