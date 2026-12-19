import { useState } from "react";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import FormField from "../../components/FormField/FormField";
import { useVendors } from "../../context/VendorsContext";
import { useStore } from "../../context/StoreContext";
import layout from "../../styles/layout.module.css";

export default function Categories() {
  const { categories, addCategory, updateCategory, deleteCategory } =
    useVendors();
  const { products } = useStore();
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  function startEdit(c) {
    setEditingId(c.id);
    setName(c.name);
  }

  function resetForm() {
    setEditingId(null);
    setName("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingId) {
      updateCategory(editingId, { name: name.trim() });
    } else {
      addCategory({ name: name.trim() });
    }
    resetForm();
  }

  function handleDelete(id) {
    deleteCategory(id);
    if (String(id) === String(editingId)) resetForm();
  }

  const rows = categories.map((c) => ({
    ...c,
    count: products.filter((p) => p.category === c.name).length,
  }));

  const columns = [
    { header: "Category", key: "name" },
    { header: "Products", key: "count" },
    {
      header: "Actions",
      render: (c) => (
        <div className={layout.actions}>
          <Button variant="green" onClick={() => startEdit(c)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => handleDelete(c.id)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <h1>Categories</h1>
      <div className={layout.cols}>
        <DataTable columns={columns} rows={rows} />
        <form
          onSubmit={handleSubmit}
          className={`${layout.panel} ${layout.stack}`}
        >
          <h2>{editingId ? "Edit category" : "Add category"}</h2>
          <FormField
            label="Category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Button type="submit">
            {editingId ? "Save changes" : "Add category"}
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
