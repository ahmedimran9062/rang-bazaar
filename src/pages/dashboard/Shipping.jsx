import { useState } from "react";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import FormField from "../../components/FormField/FormField";
import { useVendors } from "../../context/VendorsContext";
import { formatPrice } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";

const emptyForm = { name: "", charge: "", time: "" };

export default function Shipping() {
  const { methods, addMethod, updateMethod, deleteMethod } = useVendors();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function startEdit(m) {
    setEditingId(m.id);
    setForm({ name: m.name, charge: String(m.charge), time: m.time });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;

    const data = {
      name: form.name.trim(),
      charge: Number(form.charge) || 0,
      time: form.time.trim(),
    };

    if (editingId) {
      updateMethod(editingId, data);
    } else {
      addMethod(data);
    }
    resetForm();
  }

  function handleDelete(id) {
    deleteMethod(id);
    if (String(id) === String(editingId)) resetForm();
  }

  const columns = [
    { header: "Method", key: "name" },
    { header: "Delivery time", key: "time" },
    {
      header: "Charge",
      render: (m) => (m.charge ? formatPrice(m.charge) : "Free"),
    },
    {
      header: "Actions",
      render: (m) => (
        <div className={layout.actions}>
          <Button variant="green" onClick={() => startEdit(m)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => handleDelete(m.id)}>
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
        <DataTable columns={columns} rows={methods} />
        <form
          onSubmit={handleSubmit}
          className={`${layout.panel} ${layout.stack}`}
        >
          <h2>{editingId ? "Edit shipping method" : "Add shipping method"}</h2>
          <FormField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          <FormField
            label="Charge (Rs)"
            name="charge"
            type="number"
            value={form.charge}
            onChange={handleChange}
          />
          <FormField
            label="Delivery time"
            name="time"
            placeholder="e.g. 3 to 5 days"
            value={form.time}
            onChange={handleChange}
          />
          <Button type="submit">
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
