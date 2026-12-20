import { useState } from "react";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import FormField from "../../components/FormField/FormField";
import { useVendors } from "../../context/VendorsContext";
import { formatPrice } from "../../data/dummyData";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import { first, maxLength, required } from "../../utils/validators";
import layout from "../../styles/layout.module.css";

const emptyForm = { name: "", charge: "", time: "" };

export default function Shipping() {
  const { methods, addMethod, updateMethod, deleteMethod } = useVendors();
  const { confirm, toast } = useFeedback();
  const [editingId, setEditingId] = useState(null);

  const form = useForm({
    initial: emptyForm,
    validate: (v) => {
      const charge = String(v.charge).trim();
      let chargeError = "";
      if (charge === "") chargeError = "Charge is required (use 0 for free)";
      else if (Number.isNaN(Number(charge)) || Number(charge) < 0)
        chargeError = "Charge must be 0 or more";
      return {
        name: first(
          required(v.name, "Method name"),
          maxLength(v.name, 40, "Method name"),
          methods.some(
            (m) =>
              m.name.toLowerCase() === v.name.trim().toLowerCase() &&
              String(m.id) !== String(editingId),
          )
            ? "A method with this name already exists"
            : "",
        ),
        charge: chargeError,
        time: required(v.time, "Delivery time"),
      };
    },
    onSubmit: (v) => {
      const data = {
        name: v.name.trim(),
        charge: Number(v.charge),
        time: v.time.trim(),
      };
      if (editingId) {
        updateMethod(editingId, data);
        toast.success("Shipping method updated");
      } else {
        addMethod(data);
        toast.success(`${data.name} was added`);
      }
      resetForm();
    },
  });

  function startEdit(m) {
    setEditingId(m.id);
    form.reset({ name: m.name, charge: String(m.charge), time: m.time });
  }

  function resetForm() {
    setEditingId(null);
    form.reset(emptyForm);
  }

  async function handleDelete(m) {
    if (methods.length === 1) {
      toast.error("Keep at least one shipping method, so buyers can check out.");
      return;
    }
    const ok = await confirm({
      title: `Delete ${m.name}?`,
      message: "Buyers will no longer see it at checkout. Past orders are not changed.",
      confirmLabel: "Delete method",
    });
    if (!ok) return;
    deleteMethod(m.id);
    if (String(m.id) === String(editingId)) resetForm();
    toast.success(`${m.name} was deleted`);
  }

  const columns = [
    { header: "Method", key: "name" },
    { header: "Delivery time", key: "time" },
    {
      header: "Charge",
      align: "right",
      render: (m) => (m.charge ? formatPrice(m.charge) : "Free"),
    },
    {
      header: "Actions",
      render: (m) => (
        <div className={layout.actions}>
          <Button size="sm" variant="green" onClick={() => startEdit(m)}>
            Edit
          </Button>
          <Button size="sm" variant="danger" onClick={() => handleDelete(m)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <h1>Shipping methods</h1>
      <div className={layout.cols}>
        <DataTable
          columns={columns}
          rows={methods}
          caption="Shipping methods"
          empty={{
            icon: "inbox",
            title: "No shipping methods",
            text: "Add one using the form. Buyers choose a method at checkout.",
          }}
        />
        <form
          onSubmit={form.handleSubmit}
          noValidate
          className={`${layout.panel} ${layout.stack}`}
        >
          <h2>{editingId ? "Edit shipping method" : "Add shipping method"}</h2>
          <FormField label="Name" {...form.field("name")} />
          <FormField label="Charge (Rs)" type="number" min="0" inputMode="numeric" {...form.field("charge")} />
          <FormField
            label="Delivery time"
            placeholder="e.g. 3 to 5 days"
            {...form.field("time")}
          />
          <Button type="submit" loading={form.submitting}>
            {editingId ? "Save changes" : "Add method"}
          </Button>
          {editingId && (
            <Button variant="outline" onClick={resetForm}>
              Cancel
            </Button>
          )}
        </form>
      </div>
    </div>
  );
}
