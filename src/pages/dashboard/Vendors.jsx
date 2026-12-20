import { useState } from "react";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import Icon from "../../components/Icon/Icon";
import layout from "../../styles/layout.module.css";
import { useStore } from "../../context/StoreContext";
import { useVendors } from "../../context/VendorsContext";
import useFeedback from "../../hooks/useFeedback";

export default function Vendors() {
  const { vendors, deleteVendor } = useVendors();
  const { products } = useStore();
  const { confirm, toast } = useFeedback();
  const [search, setSearch] = useState("");

  const term = search.trim().toLowerCase();
  const rows = vendors
    .map((v) => ({
      ...v,
      productCount: products.filter((p) => p.vendor === v.shop).length,
    }))
    .filter(
      (v) =>
        !term ||
        [v.shop, v.owner, v.email].some((t) => t?.toLowerCase().includes(term)),
    );

  async function handleDelete(v) {
    const ok = await confirm({
      title: `Delete ${v.shop}?`,
      message:
        v.productCount > 0
          ? `This removes the vendor record. Its ${v.productCount} products stay in the shop.`
          : "This removes the vendor record. This cannot be undone.",
      confirmLabel: "Delete vendor",
    });
    if (!ok) return;
    deleteVendor(v.id);
    toast.success(`${v.shop} was deleted`);
  }

  const columns = [
    { header: "Shop", key: "shop" },
    { header: "Owner", key: "owner" },
    { header: "Email", key: "email" },
    { header: "Products", key: "productCount", align: "right" },
    {
      header: "Actions",
      render: (v) => (
        <div className={layout.actions}>
          <Button size="sm" to={`/dashboard/vendors/${v.id}`} variant="outline">
            View
          </Button>
          <Button size="sm" to={`/dashboard/vendors/${v.id}/edit`} variant="green">
            Edit
          </Button>
          <Button size="sm" onClick={() => handleDelete(v)} variant="danger">
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <div className={layout.rowBetween}>
        <h1>Vendors</h1>
        <Button to="/dashboard/vendors/new">
          <Icon name="plus" size={18} />
          Add vendor
        </Button>
      </div>
      <div className={layout.toolbar}>
        <div className={layout.searchWrap}>
          <Icon name="search" size={18} />
          <input
            className={layout.input}
            type="search"
            placeholder="Search vendors"
            aria-label="Search vendors"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        pageSize={8}
        resetKey={term}
        caption="Vendors"
        empty={
          term
            ? {
                icon: "search",
                title: "No vendors match your search",
                text: "Try a different shop, owner or email.",
                action: { label: "Clear search", onClick: () => setSearch("") },
              }
            : {
                icon: "store",
                title: "No vendors yet",
                text: "Add the first vendor, or share the vendor signup page.",
                action: { label: "Add vendor", to: "/dashboard/vendors/new" },
              }
        }
      />
    </div>
  );
}
