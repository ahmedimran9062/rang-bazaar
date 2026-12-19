import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import { useVendors } from "../../context/VendorsContext";
import layout from "../../styles/layout.module.css";

export default function BuyerForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getBuyer, updateBuyer } = useVendors();
  const b = getBuyer(id);

  if (!b) return <p>Buyer not found.</p>;

  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    updateBuyer(id, { name: data.name, phone: data.phone });
    navigate("/dashboard/buyers");
  }

  return (
    <div className={layout.stackLg}>
      <h1>Edit buyer</h1>
      <form
        onSubmit={handleSubmit}
        className={`${layout.panel} ${layout.narrow} ${layout.stackLg}`}
      >
        <div className={layout.formGrid}>
          <FormField label="Full name" name="name" defaultValue={b.name} />
          <FormField
            label="Email"
            name="email"
            type="email"
            defaultValue={b.email}
            readOnly
          />
          <FormField
            label="Phone"
            name="phone"
            type="tel"
            defaultValue={b.phone}
          />
        </div>
        <div className={layout.actions}>
          <Button type="submit">Save buyer</Button>
          <Button to="/dashboard/buyers" variant="outline">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
