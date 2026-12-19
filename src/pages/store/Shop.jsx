import { useState } from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import Pagination from "../../components/Pagination/Pagination";
import { useStore } from "../../context/StoreContext";
import { useVendors } from "../../context/VendorsContext";
import layout from "../../styles/layout.module.css";

const PAGE_SIZE = 9;

export default function Shop() {
  const { products } = useStore();
  const { categories } = useVendors();
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  function toggleCategory(name) {
    setPage(1);
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name],
    );
  }

  function handleSearch(e) {
    setPage(1);
    setSearch(e.target.value);
  }

  const term = search.trim().toLowerCase();

  const visibleProducts = products.filter((p) => {
    const matchesCategory =
      selected.length === 0 || selected.includes(p.category);
    const matchesSearch =
      term === "" ||
      p.name.toLowerCase().includes(term) ||
      p.vendor.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  const pages = Math.max(1, Math.ceil(visibleProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageProducts = visibleProducts.slice(start, start + PAGE_SIZE);

  return (
    <div className={layout.shop}>
      <aside className={`${layout.panel} ${layout.stack}`}>
        <h2>Search</h2>
        <input
          className={layout.input}
          style={{ width: "100%" }}
          type="search"
          aria-label="Search products"
          placeholder="Search products"
          value={search}
          onChange={handleSearch}
        />
        <h2>Categories</h2>
        <div className={layout.fieldset}>
          {categories.map((c) => (
            <label key={c.id} className={layout.check}>
              <input
                type="checkbox"
                checked={selected.includes(c.name)}
                onChange={() => toggleCategory(c.name)}
              />{" "}
              {c.name}
            </label>
          ))}
        </div>
      </aside>

      <section className={layout.stackLg}>
        <div className={layout.rowBetween}>
          <h1>All products</h1>
          <span className={layout.muted}>
            {visibleProducts.length} products
          </span>
        </div>

        {visibleProducts.length === 0 ? (
          <p className={layout.muted}>No products match your search.</p>
        ) : (
          <div className={layout.cardGrid}>
            {pageProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        <Pagination page={currentPage} pages={pages} onChange={setPage} />
      </section>
    </div>
  );
}
