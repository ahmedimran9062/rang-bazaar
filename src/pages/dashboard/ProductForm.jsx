import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import { useStore } from "../../context/StoreContext";
import { useVendors } from "../../context/VendorsContext";
import layout from "../../styles/layout.module.css";

export default function ProductForm({ editing }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProduct, addProduct, updateProduct } = useStore();
  const { vendors, categories } = useVendors();
  const p = editing ? getProduct(id) : {};

  if (editing && !p) return <p>Product not found.</p>;

  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    data.price = Number(data.price);
    data.stock = Number(data.stock);

    if (editing) {
      updateProduct(id, data);
    } else {
      addProduct(data);
    }
    navigate("/dashboard/products");
  }

  return (
    <div className={layout.stackLg}>
      <h1>{editing ? "Edit product" : "Add product"}</h1>
      <form
        onSubmit={handleSubmit}
        className={`${layout.panel} ${layout.narrow} ${layout.stackLg}`}
      >
        <div className={layout.formGrid}>
          <FormField
            label="Product name"
            name="name"
            wide
            defaultValue={p.name}
          />
          <FormField
            label="Category"
            name="category"
            as="select"
            options={categories.map((c) => c.name)}
            defaultValue={p.category}
          />
          <FormField
            label="Vendor"
            name="vendor"
            as="select"
            options={vendors.map((v) => v.shop)}
            defaultValue={p.vendor}
          />
          <FormField
            label="Price (Rs)"
            name="price"
            type="number"
            defaultValue={p.price}
          />
          <FormField
            label="Stock"
            name="stock"
            type="number"
            defaultValue={p.stock}
          />
          <FormField
            label="Description"
            name="description"
            as="textarea"
            rows="4"
            wide
            defaultValue={p.description}
          />
          <div className={layout.span2}>
            <div className={layout.drop}>
              <strong>Product image</strong>
              <span>Drag a picture here or click to choose one</span>
            </div>
          </div>
        </div>
        <div className={layout.actions}>
          <Button type="submit">Save product</Button>
          <Button to="/dashboard/products" variant="outline">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
