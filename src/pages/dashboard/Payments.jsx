import Badge from "../../components/Badge/Badge";
import DataTable from "../../components/DataTable/DataTable";
import { useStore } from "../../context/StoreContext";
import { formatPrice, statusVariant } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";

export default function Payments() {
  const { orders } = useStore();

  const rows = orders.map((o) => ({
    id: `TX-${o.id.replace("ORD-", "")}`,
    order: o.id,
    buyer: o.customer,
    method: o.payment,
    amount: o.total,
    date: o.date,
    status:
      o.payment === "Card" || o.status === "Delivered" ? "Paid" : "Pending",
  }));

  const columns = [
    { header: "Transaction", key: "id" },
    { header: "Order", render: (p) => `#${p.order}` },
    { header: "Buyer", key: "buyer" },
    { header: "Method", key: "method" },
    { header: "Amount", render: (p) => formatPrice(p.amount) },
    { header: "Date", key: "date" },
    {
      header: "Status",
      render: (p) => (
        <Badge variant={statusVariant[p.status]}>{p.status}</Badge>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <h1>Payments and transactions</h1>
      {rows.length === 0 ? (
        <p className={layout.muted}>No payments yet.</p>
      ) : (
        <DataTable columns={columns} rows={rows} />
      )}
    </div>
  );
}
