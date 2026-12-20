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
    { label: "Total sales", value: totalSales, format: formatPrice, tint: "amber" },
    { label: "Orders", value: orders.length, tint: "pink" },
    { label: "Buyers", value: buyers.length, tint: "green" },
    { label: "Vendors", value: vendors.length, tint: "blue" },
  ];

  const recentOrders = orders.slice(0, 5);

  const columns = [
    { header: "Order", key: "id", render: (o) => `#${o.id}` },
    { header: "Buyer", key: "customer" },
    { header: "Date", key: "date" },
    { header: "Total", align: "right", render: (o) => formatPrice(o.total) },
    {
      header: "Status",
      render: (o) => (
        <Badge variant={statusVariant[o.status]}>{o.status}</Badge>
      ),
    },
    {
      header: "Actions",
      render: (o) => (
        <Button size="sm" to={`/dashboard/orders/${o.id}`} variant="outline">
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
      <div className={layout.rowBetween}>
        <h2>Recent orders</h2>
        {orders.length > 5 && (
          <Button size="sm" variant="outline" to="/dashboard/orders">
            View all orders
          </Button>
        )}
      </div>
      <DataTable
        columns={columns}
        rows={recentOrders}
        caption="Recent orders"
        empty={{
          icon: "bag",
          title: "No orders yet",
          text: "Your latest orders will show up here.",
        }}
      />
    </div>
  );
}
