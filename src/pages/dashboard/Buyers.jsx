import { useState } from "react";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import Icon from "../../components/Icon/Icon";
import { useStore } from "../../context/StoreContext";
import { useVendors } from "../../context/VendorsContext";
import useFeedback from "../../hooks/useFeedback";
import layout from "../../styles/layout.module.css";

export default function Buyers() {
  const { buyers, deleteBuyer } = useVendors();
  const { orders } = useStore();
  const { confirm, toast } = useFeedback();
  const [search, setSearch] = useState("");

  const term = search.trim().toLowerCase();
  const rows = buyers
    .map((b) => ({
      ...b,
      orderCount: orders.filter(
        (o) => o.email?.toLowerCase() === b.email?.toLowerCase(),
      ).length,
    }))
    .filter(
      (b) =>
        !term ||
        [b.name, b.email, b.phone].some((t) => t?.toLowerCase().includes(term)),
    );

  async function handleDelete(b) {
    const ok = await confirm({
      title: `Delete ${b.name}?`,
      message: "This removes the buyer record. This cannot be undone.",
      confirmLabel: "Delete buyer",
    });
    if (!ok) return;
    deleteBuyer(b.id);
    toast.success(`${b.name} was deleted`);
  }

  const columns = [
    { header: "Name", key: "name" },
    { header: "Email", key: "email" },
    { header: "Phone", key: "phone" },
    { header: "Orders", key: "orderCount", align: "right" },
    {
      header: "Actions",
      render: (b) => (
        <div className={layout.actions}>
          <Button size="sm" to={`/dashboard/buyers/${b.id}/edit`} variant="green">
            Edit
          </Button>
          <Button size="sm" variant="danger" onClick={() => handleDelete(b)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <div className={layout.rowBetween}>
        <h1>Buyers</h1>
        <Button to="/dashboard/buyers/new">
          <Icon name="plus" size={18} />
          Add buyer
        </Button>
      </div>
      <div className={layout.toolbar}>
        <div className={layout.searchWrap}>
          <Icon name="search" size={18} />
          <input
            className={layout.input}
            type="search"
            placeholder="Search buyers"
            aria-label="Search buyers"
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
        caption="Buyers"
        empty={
          term
            ? {
                icon: "search",
                title: "No buyers match your search",
                action: { label: "Clear search", onClick: () => setSearch("") },
              }
            : {
                icon: "inbox",
                title: "No buyers yet",
                text: "Buyers appear here when they sign up, or you can add one yourself.",
                action: { label: "Add buyer", to: "/dashboard/buyers/new" },
              }
        }
      />
    </div>
  );
}
