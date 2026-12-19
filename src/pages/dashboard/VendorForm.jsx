import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import { useVendors } from "../../context/VendorsContext";
import layout from "../../styles/layout.module.css";

export default function VendorForm({ editing }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getVendor, addVendor, updateVendor } = useVendors();
  const v = editing ? getVendor(id) : {};

  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));

    if (editing) {
      updateVendor(id, data);
    } else {
      addVendor(data);
    }
    navigate("/dashboard/vendors");
  }

  return (
    <div className={layout.stackLg}>
      <h1>{editing ? "Edit vendor" : "Add vendor"}</h1>
      <form
        onSubmit={handleSubmit}
        className={`${layout.panel} ${layout.narrow} ${layout.stackLg}`}
      >
        <div className={layout.formGrid}>
          <FormField label="Shop name" name="shop" defaultValue={v.shop} />
          <FormField label="Owner name" name="owner" defaultValue={v.owner} />
          <FormField
            label="Email"
            name="email"
            type="email"
            defaultValue={v.email}
          />
          <FormField
            label="Phone"
            name="phone"
            type="tel"
            defaultValue={v.phone}
          />
          <FormField
            label="Address"
            name="address"
            as="textarea"
            rows="3"
            wide
            defaultValue={v.address}
          />
        </div>
        <div className={layout.actions}>
          <Button type="submit">Save vendor</Button>
          <Button to="/dashboard/vendors" variant="outline">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
