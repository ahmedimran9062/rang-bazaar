import { useState } from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import Pagination from "../../components/Pagination/Pagination";
import EmptyState from "../../components/EmptyState/EmptyState";
import Button from "../../components/Button/Button";
import Icon from "../../components/Icon/Icon";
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

  function clearFilters() {
    setPage(1);
    setSearch("");
    setSelected([]);
  }

  const term = search.trim().toLowerCase();
  const filtering = Boolean(term || selected.length);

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
        <div className={layout.searchWrap} style={{ maxWidth: "none" }}>
          <Icon name="search" size={18} />
          <input
            className={layout.input}
            type="search"
            aria-label="Search products"
            placeholder="Search products"
            value={search}
            onChange={handleSearch}
          />
        </div>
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
        {filtering && (
          <Button variant="outline" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </aside>

      <section className={layout.stackLg}>
        <div className={layout.rowBetween}>
          <h1>All products</h1>
          <span className={layout.muted} aria-live="polite">
            {visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}
          </span>
        </div>

        {visibleProducts.length === 0 ? (
          filtering ? (
            <EmptyState
              icon="search"
              title="No products match"
              text="Try a different word, or remove a category filter."
              action={{ label: "Clear filters", onClick: clearFilters }}
            />
          ) : (
            <EmptyState
              icon="bag"
              title="The shop is empty for now"
              text="Vendors have not listed any products yet. Check back soon."
            />
          )
        ) : (
          <div className={layout.cardGrid} key={`${currentPage}|${term}|${selected.join(",")}`}>
            {pageProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}

        <Pagination page={currentPage} pages={pages} onChange={setPage} />
      </section>
    </div>
  );
}
