import Badge from "../../components/Badge/Badge";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import { useState } from "react";
import { formatPrice, statusVariant } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";
import { useStore } from "../../context/StoreContext";

export default function MyOrders() {
  const { orders } = useStore();

  const columns = [
    { header: "Order", key: "id", render: (o) => `#${o.id}` },
    { header: "Date", key: "date" },
    {
      header: "Items",
      key: "items",
      render: (o) =>
        String(o.items.reduce((sum, i) => sum + i.qty, 0)).padStart(2, "0"),
    },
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
        <Button to={`/orders/${o.id}`} variant="outline">
          View
        </Button>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <h1>My orders</h1>
      <DataTable columns={columns} rows={orders} />
    </div>
  );
}
