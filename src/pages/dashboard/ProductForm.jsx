import { useNavigate, useParams } from "react-router-dom";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import ImageUpload from "../../components/ImageUpload/ImageUpload";
import NotFound from "../system/NotFound";
import { useStore } from "../../context/StoreContext";
import { useVendors } from "../../context/VendorsContext";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import useVendorShop from "../../hooks/useVendorShop";
import {
  first,
  maxLength,
  minLength,
  positiveNumber,
  required,
  wholeNumber,
} from "../../utils/validators";
import layout from "../../styles/layout.module.css";

export default function ProductForm({ editing }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProduct, addProduct, updateProduct } = useStore();
  const { vendors, categories } = useVendors();
  const { toast } = useFeedback();
  const myShop = useVendorShop();
  const found = editing ? getProduct(id) : null;
  // a vendor may only edit their own products
  const p = found && (myShop === null || found.vendor === myShop) ? found : {};
  const missing = editing && (!found || p !== found);

  const form = useForm({
    initial: {
      name: p.name || "",
      category: p.category || "",
      vendor: p.vendor || myShop || "",
      price: p.price !== undefined ? String(p.price) : "",
      stock: p.stock !== undefined ? String(p.stock) : "",
      description: p.description || "",
      image: p.image || "",
    },
    validate: (v) => ({
      name: first(
        required(v.name, "Product name"),
        maxLength(v.name, 60, "Product name"),
      ),
      category: required(v.category, "Category"),
      vendor: required(v.vendor, "Vendor"),
      price: positiveNumber(v.price, "Price"),
      stock: wholeNumber(v.stock, "Stock"),
      description: first(
        required(v.description, "Description"),
        minLength(v.description, 10, "Description"),
      ),
    }),
    onSubmit: (v) => {
      const data = {
        name: v.name.trim(),
        category: v.category,
        vendor: v.vendor,
        price: Number(v.price),
        stock: Number(v.stock),
        description: v.description.trim(),
        image: v.image,
      };
      try {
        if (editing) updateProduct(id, data);
        else addProduct(data);
      } catch {
        throw new Error(
          "Could not save. Browser storage may be full, try a smaller picture.",
        );
      }
      toast.success(
        editing ? `${data.name} was updated` : `${data.name} was added`,
      );
      navigate("/dashboard/products");
    },
  });

  if (missing) {
    return (
      <NotFound
        what="product"
        backTo="/dashboard/products"
        backLabel="Back to products"
      />
    );
  }

  return (
    <div className={layout.stackLg}>
      <h1>{editing ? "Edit product" : "Add product"}</h1>
      <form
        onSubmit={form.handleSubmit}
        noValidate
        className={`${layout.panel} ${layout.narrow} ${layout.stackLg}`}
      >
        <div className={layout.formGrid}>
          <FormField
            label="Product name"
            wide
            required
            {...form.field("name")}
          />
          <FormField
            label="Category"
            as="select"
            required
            placeholder="Choose a category"
            options={categories.map((c) => c.name)}
            {...form.field("category")}
          />
          <FormField
            label="Vendor"
            as="select"
            required
            placeholder="Choose a vendor"
            options={vendors.map((v) => v.shop)}
            disabled={Boolean(myShop)}
            {...form.field("vendor")}
          />
          <FormField
            label="Price (Rs)"
            type="number"
            min="1"
            inputMode="numeric"
            required
            {...form.field("price")}
          />
          <FormField
            label="Stock"
            type="number"
            min="0"
            inputMode="numeric"
            required
            {...form.field("stock")}
          />
          <FormField
            label="Description"
            as="textarea"
            rows="4"
            wide
            required
            {...form.field("description")}
          />
          <div className={layout.span2}>
            <ImageUpload
              value={form.values.image}
              onChange={(image) => form.setValue("image", image)}
            />
          </div>
        </div>
        {form.submitError && (
          <p className={layout.formError} role="alert">
            {form.submitError}
          </p>
        )}
        <div className={layout.actions}>
          <Button type="submit" loading={form.submitting}>
            Save product
          </Button>
          <Button to="/dashboard/products" variant="outline">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
