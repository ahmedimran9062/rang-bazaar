import { useState } from "react";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import FormField from "../../components/FormField/FormField";
import { useVendors } from "../../context/VendorsContext";
import { useStore } from "../../context/StoreContext";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import { first, minLength, maxLength, required } from "../../utils/validators";
import layout from "../../styles/layout.module.css";

export default function Categories() {
  const { categories, addCategory, updateCategory, deleteCategory } = useVendors();
  const { products } = useStore();
  const { confirm, toast } = useFeedback();
  const [editingId, setEditingId] = useState(null);

  const form = useForm({
    initial: { name: "" },
    validate: (v) => ({
      name: first(
        required(v.name, "Category name"),
        minLength(v.name, 2, "Category name"),
        maxLength(v.name, 30, "Category name"),
        categories.some(
          (c) =>
            c.name.toLowerCase() === v.name.trim().toLowerCase() &&
            String(c.id) !== String(editingId),
        )
          ? "That category already exists"
          : "",
      ),
    }),
    onSubmit: (v) => {
      const name = v.name.trim();
      if (editingId) {
        updateCategory(editingId, { name });
        toast.success("Category updated");
      } else {
        addCategory({ name });
        toast.success(`${name} was added`);
      }
      resetForm();
    },
  });

  function startEdit(c) {
    setEditingId(c.id);
    form.reset({ name: c.name });
  }

  function resetForm() {
    setEditingId(null);
    form.reset({ name: "" });
  }

  async function handleDelete(c) {
    const ok = await confirm({
      title: `Delete ${c.name}?`,
      message:
        c.count > 0
          ? `${c.count} products use this category. They will keep the name, but it will no longer show as a filter.`
          : "This cannot be undone.",
      confirmLabel: "Delete category",
    });
    if (!ok) return;
    deleteCategory(c.id);
    if (String(c.id) === String(editingId)) resetForm();
    toast.success(`${c.name} was deleted`);
  }

  const rows = categories.map((c) => ({
    ...c,
    count: products.filter((p) => p.category === c.name).length,
  }));

  const columns = [
    { header: "Category", key: "name" },
    { header: "Products", key: "count", align: "right" },
    {
      header: "Actions",
      render: (c) => (
        <div className={layout.actions}>
          <Button size="sm" variant="green" onClick={() => startEdit(c)}>
            Edit
          </Button>
          <Button size="sm" variant="danger" onClick={() => handleDelete(c)}>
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
        <DataTable
          columns={columns}
          rows={rows}
          caption="Categories"
          empty={{
            icon: "inbox",
            title: "No categories yet",
            text: "Add a category using the form. Products are grouped by category in the shop.",
          }}
        />
        <form
          onSubmit={form.handleSubmit}
          noValidate
          className={`${layout.panel} ${layout.stack}`}
        >
          <h2>{editingId ? "Edit category" : "Add category"}</h2>
          <FormField label="Category name" {...form.field("name")} />
          <Button type="submit" loading={form.submitting}>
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
