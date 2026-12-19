import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import Pagination from "../../components/Pagination/Pagination";
import ProductImage from "../../components/ProductImage/ProductImage";
import { useState } from "react";
import { formatPrice } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";
import { useVendors } from "../../context/VendorsContext";
import { useStore } from "../../context/StoreContext";

const PAGE_SIZE = 6;

export default function Products() {
  const { products, setProducts } = useStore();
  const { categories } = useVendors();
  function deleteProduct(id) {
    setProducts((prev) => prev.filter((p) => String(p.id) !== String(id)));
  }
  const columns = [
    {
      header: "Image",
      render: (p) => <ProductImage icon={p.icon} tint={p.tint} size="sm" />,
    },
    { header: "Name", key: "name" },
    { header: "Category", key: "category" },
    { header: "Vendor", key: "vendor" },
    { header: "Price", render: (p) => formatPrice(p.price) },
    { header: "Stock", key: "stock" },
    {
      header: "Actions",
      render: (p) => (
        <div className={layout.actions}>
          <Button to={`/dashboard/products/${p.id}/edit`} variant="green">
            Edit
          </Button>
          <Button onClick={() => deleteProduct(p.id)} variant="danger">
            Delete
          </Button>
        </div>
      ),
    },
  ];

  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageRows = products.slice(start, start + PAGE_SIZE);

  return (
    <div className={layout.stackLg}>
      <div className={layout.rowBetween}>
        <h1>Products</h1>
        <Button to="/dashboard/products/new">Add product</Button>
      </div>
      <div className={layout.toolbar}>
        <input
          className={layout.input}
          type="search"
          placeholder="Search products"
          aria-label="Search products"
        />
        <select className={layout.input} aria-label="Filter by category">
          <option>All categories</option>
          {categories.map((c) => (
            <option key={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <DataTable columns={columns} rows={pageRows} />
      <Pagination page={currentPage} pages={pages} onChange={setPage} />{" "}
    </div>
  );
}
