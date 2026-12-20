import Button from "../../components/Button/Button";
import Badge from "../../components/Badge/Badge";
import DataTable from "../../components/DataTable/DataTable";
import { useAuth } from "../../context/AuthContext";
import { useStore } from "../../context/StoreContext";
import { formatPrice, statusVariant } from "../../data/dummyData";
import useFeedback from "../../hooks/useFeedback";
import useVendorShop from "../../hooks/useVendorShop";
import layout from "../../styles/layout.module.css";

const STATUSES = ["Pending", "On the way", "Delivered"];

export default function Orders() {
  const { orders, updateOrderStatus } = useStore();
  const { role } = useAuth();
  const { toast } = useFeedback();
  const myShop = useVendorShop();

  // a vendor only sees orders that include one of their products
  const rows =
    myShop === null
      ? orders
      : orders.filter((o) => o.items.some((i) => i.vendor === myShop));

  function changeStatus(order, status) {
    updateOrderStatus(order.id, status);
    toast.success(`Order #${order.id} marked ${status}`);
  }

  const columns = [
    { header: "Order", key: "id", render: (o) => `#${o.id}` },
    { header: "Buyer", key: "customer" },
    { header: "Date", key: "date" },
    {
      header: "Items",
      align: "right",
      render: (o) => o.items.reduce((sum, i) => sum + i.qty, 0),
    },
    { header: "Total", align: "right", render: (o) => formatPrice(o.total) },
    {
      header: "Status",
      render: (o) =>
        role === "admin" ? (
          <select
            className={`${layout.input} ${layout.inputSm}`}
            aria-label={`Status of order ${o.id}`}
            value={o.status}
            onChange={(e) => changeStatus(o, e.target.value)}
          >
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        ) : (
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
      <h1>Orders</h1>
      <DataTable
        columns={columns}
        rows={rows}
        pageSize={8}
        caption="Orders"
        empty={{
          icon: "bag",
          title: "No orders yet",
          text: "Orders appear here as soon as buyers check out.",
        }}
      />
    </div>
  );
}
