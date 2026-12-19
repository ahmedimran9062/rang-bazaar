import Badge from "../../components/Badge/Badge";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import StatCard from "../../components/StatCard/StatCard";
import { useStore } from "../../context/StoreContext";
import { useVendors } from "../../context/VendorsContext";
import { formatPrice, statusVariant } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";

export default function Overview() {
  const { orders } = useStore();
  const { vendors, buyers } = useVendors();

  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: "Total sales", value: formatPrice(totalSales), tint: "amber" },
    { label: "Orders", value: orders.length, tint: "pink" },
    { label: "Buyers", value: buyers.length, tint: "green" },
    { label: "Vendors", value: vendors.length, tint: "blue" },
  ];

  const recentOrders = orders.slice(0, 5);

  const columns = [
    { header: "Order", key: "id", render: (o) => `#${o.id}` },
    { header: "Buyer", key: "customer" },
    { header: "Date", key: "date" },
    { header: "Total", render: (o) => formatPrice(o.total) },
    {
      header: "Status",
      render: (o) => (
        <Badge variant={statusVariant[o.status]}>{o.status}</Badge>
      ),
    },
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
      <h1>Overview</h1>
      <div className={layout.statGrid}>
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>
      <h2>Recent orders</h2>
      {recentOrders.length === 0 ? (
        <p className={layout.muted}>No orders yet.</p>
      ) : (
        <DataTable columns={columns} rows={recentOrders} />
      )}
    </div>
  );
}
