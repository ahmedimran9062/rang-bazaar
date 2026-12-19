import { useParams } from "react-router-dom";
import Badge from "../Badge/Badge";
import ProductImage from "../ProductImage/ProductImage";
import { useStore } from "../../context/StoreContext";
import { formatPrice, statusVariant } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";

export default function OrderDetailsContent() {
  const { id } = useParams();
  const { orders, products } = useStore();
  const order = orders.find((o) => o.id === id);
  console.log(order);

  if (!order) return <p>Order not found.</p>;
  const subtotal = order.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shippingCost = order.total - subtotal;

  return (
    <div className={layout.cols}>
      <div className={layout.panel}>
        <div className={layout.rowBetween}>
          <h2>Order #{order.id}</h2>
          <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
        </div>
        <p className={layout.muted}>
          Placed on {order.date} by {order.customer}
        </p>
        {order.items.map((item) => {
          const prod = products.find((p) => p.id === item.productId);
          return (
            <div key={item.productId} className={layout.line}>
              <ProductImage icon={prod?.icon} tint={prod?.tint} size="md" />
              <div>
                <strong>{item.name}</strong>
                <div className={`${layout.muted} ${layout.small}`}>
                  {item.vendor} · Qty {item.qty}
                </div>
              </div>
              <span className={layout.price}>
                {formatPrice(item.price * item.qty)}
              </span>
            </div>
          );
        })}
      </div>

      <div className={layout.stack}>
        <div className={layout.panel}>
          <h3>Delivery address</h3>
          <p>
            {order.address.name}
            <br />
            {order.address.street}
            <br />
            {order.address.city} {order.address.postalCode}
            <br />
            {order.address.phone}
          </p>
        </div>
        <div className={`${layout.panel} ${layout.summary}`}>
          <h3>Summary</h3>
          <div className={layout.summaryRow}>
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className={layout.summaryRow}>
            <span>Shipping ({order.shipping})</span>
            <span>{formatPrice(shippingCost)}</span>
          </div>
          <div className={`${layout.summaryRow} ${layout.summaryTotal}`}>
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
          <div className={layout.summaryRow}>
            <span>Payment</span>
            <span>{order.payment}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
