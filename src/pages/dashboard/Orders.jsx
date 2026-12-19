import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import { useStore } from "../../context/StoreContext";
import { formatPrice } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";

export default function Orders() {
  const { orders, updateOrderStatus } = useStore();

  const columns = [
    { header: "Order", key: "id", render: (o) => `#${o.id}` },
    { header: "Buyer", key: "customer" },
    { header: "Date", key: "date" },
    {
      header: "Items",
      render: (o) => o.items.reduce((sum, i) => sum + i.qty, 0),
    },
    { header: "Total", render: (o) => formatPrice(o.total) },
    {
      header: "Status",
      render: (o) => (
        <select
          className={layout.input}
          value={o.status}
          onChange={(e) => updateOrderStatus(o.id, e.target.value)}
        >
          {["Pending", "On the way", "Delivered"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      ),
    },
    ,
    {
      header: "Actions",
      render: (o) => (
        <Button to={`/dashboard/orders/${o.id}`} variant="outline">
          View
        </Button>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <h1>Orders</h1>
      {orders.length === 0 ? (
        <p className={layout.muted}>No orders yet.</p>
      ) : (
        <DataTable columns={columns} rows={orders} />
      )}
    </div>
  );
}
