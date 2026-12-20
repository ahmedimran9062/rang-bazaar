import { useState } from "react";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import Icon from "../../components/Icon/Icon";
import ProductImage from "../../components/ProductImage/ProductImage";
import Badge from "../../components/Badge/Badge";
import { formatPrice } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";
import { useVendors } from "../../context/VendorsContext";
import { useStore } from "../../context/StoreContext";
import useFeedback from "../../hooks/useFeedback";
import useVendorShop from "../../hooks/useVendorShop";

const PAGE_SIZE = 6;

export default function Products() {
  const { products, setProducts } = useStore();
  const { categories } = useVendors();
  const { confirm, toast } = useFeedback();
  const myShop = useVendorShop();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  async function deleteProduct(p) {
    const ok = await confirm({
      title: `Delete ${p.name}?`,
      message: "It will disappear from the shop. This cannot be undone.",
      confirmLabel: "Delete product",
    });
    if (!ok) return;
    setProducts((prev) => prev.filter((x) => String(x.id) !== String(p.id)));
    toast.success(`${p.name} was deleted`);
  }

  const term = search.trim().toLowerCase();
  const rows = products.filter((p) => {
    if (myShop !== null && p.vendor !== myShop) return false;
    if (category && p.category !== category) return false;
    return (
      !term ||
      p.name.toLowerCase().includes(term) ||
      p.vendor.toLowerCase().includes(term)
    );
  });
  const filtering = Boolean(term || category);

  function clearFilters() {
    setSearch("");
    setCategory("");
  }

  const columns = [
    {
      header: "Image",
      render: (p) => (
        <ProductImage icon={p.icon} tint={p.tint} size="sm" image={p.image} alt={p.name} />
      ),
    },
    { header: "Name", key: "name" },
    { header: "Category", key: "category" },
    { header: "Vendor", key: "vendor" },
    { header: "Price", render: (p) => formatPrice(p.price), align: "right" },
    {
      header: "Stock",
      align: "right",
      render: (p) =>
        p.stock === 0 ? <Badge variant="bad">Out of stock</Badge> : p.stock,
    },
    {
      header: "Actions",
      render: (p) => (
        <div className={layout.actions}>
          <Button size="sm" to={`/dashboard/products/${p.id}/edit`} variant="green">
            Edit
          </Button>
          <Button size="sm" onClick={() => deleteProduct(p)} variant="danger">
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <div className={layout.rowBetween}>
        <h1>Products</h1>
        <Button to="/dashboard/products/new">
          <Icon name="plus" size={18} />
          Add product
        </Button>
      </div>
      <div className={layout.toolbar}>
        <div className={layout.searchWrap}>
          <Icon name="search" size={18} />
          <input
            className={layout.input}
            type="search"
            placeholder="Search products"
            aria-label="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className={layout.input}
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        {filtering && (
          <Button variant="ghost" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        pageSize={PAGE_SIZE}
        resetKey={`${term}|${category}`}
        caption="Products"
        empty={
          filtering
            ? {
                icon: "search",
                title: "No products match",
                text: "Try a different search or category.",
                action: { label: "Clear filters", onClick: clearFilters },
              }
            : {
                icon: "bag",
                title: "No products yet",
                text: "Add your first product to start selling.",
                action: { label: "Add product", to: "/dashboard/products/new" },
              }
        }
      />
    </div>
  );
}
