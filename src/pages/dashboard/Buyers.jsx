import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import { useStore } from "../../context/StoreContext";
import { useVendors } from "../../context/VendorsContext";
import layout from "../../styles/layout.module.css";

export default function Buyers() {
  const { buyers, deleteBuyer } = useVendors();
  const { orders } = useStore();

  const rows = buyers.map((b) => ({
    ...b,
    orderCount: orders.filter(
      (o) => o.email?.toLowerCase() === b.email?.toLowerCase(),
    ).length,
  }));

  const columns = [
    { header: "Name", key: "name" },
    { header: "Email", key: "email" },
    { header: "Phone", key: "phone" },
    { header: "Orders", key: "orderCount" },
    {
      header: "Actions",
      render: (b) => (
        <div className={layout.actions}>
          <Button to={`/dashboard/buyers/${b.id}/edit`} variant="green">
            Edit
          </Button>
          <Button variant="danger" onClick={() => deleteBuyer(b.id)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <h1>Buyers</h1>
      {rows.length === 0 ? (
        <p className={layout.muted}>No buyers yet.</p>
      ) : (
        <DataTable columns={columns} rows={rows} />
      )}
    </div>
  );
}
