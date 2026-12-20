import Badge from "../../components/Badge/Badge";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import { formatPrice, statusVariant } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";
import { useAuth } from "../../context/AuthContext";
import { useStore } from "../../context/StoreContext";

export default function MyOrders() {
  const { user } = useAuth();
  const { orders } = useStore();

  // only this buyer's orders
  const mine = orders.filter(
    (o) => o.email?.toLowerCase() === user?.email?.toLowerCase(),
  );

  const columns = [
    { header: "Order", key: "id", render: (o) => `#${o.id}` },
    { header: "Date", key: "date" },
    {
      header: "Items",
      align: "right",
      render: (o) => o.items.reduce((sum, i) => sum + i.qty, 0),
    },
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
        <Button size="sm" to={`/orders/${o.id}`} variant="outline">
          View
        </Button>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <h1>My orders</h1>
      <DataTable
        columns={columns}
        rows={mine}
        pageSize={8}
        caption="My orders"
        empty={{
          icon: "bag",
          title: "No orders yet",
          text: "When you place an order, you can follow it here.",
          action: { label: "Start shopping", to: "/" },
        }}
      />
    </div>
  );
}
