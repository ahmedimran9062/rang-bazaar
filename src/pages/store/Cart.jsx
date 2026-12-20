import Button from "../../components/Button/Button";
import EmptyState from "../../components/EmptyState/EmptyState";
import ProductImage from "../../components/ProductImage/ProductImage";
import QuantityStepper from "../../components/QuantityStepper/QuantityStepper";
import { formatPrice } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";
import { useStore } from "../../context/StoreContext";
import useFeedback from "../../hooks/useFeedback";

export default function Cart() {
  const { products, cart, setCart } = useStore();
  const { toast } = useFeedback();
  const cartItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { product, qty: item.qty } : null;
    })
    .filter(Boolean);
  const subtotal = cartItems.reduce(
    (sum, i) => sum + i.product.price * i.qty,
    0,
  );
  function updateQty(productId, nextQty) {
    const safeQty = Math.max(1, nextQty);

    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, qty: safeQty } : item,
      ),
    );
  }
  function removeItem(product) {
    setCart((prev) => prev.filter((item) => item.productId !== product.id));
    toast.info(`${product.name} removed from cart`);
  }

  if (cartItems.length === 0) {
    return (
      <div className={layout.stackLg}>
        <h1>Your cart</h1>
        <EmptyState
          icon="cart"
          title="Your cart is empty"
          text="Looks like you haven't added anything yet."
          action={{ label: "Start shopping", to: "/" }}
        />
      </div>
    );
  }

  return (
    <div className={layout.stackLg}>
      <h1>Your cart</h1>
      <div className={layout.cols}>
        <div className={layout.panel}>
          {cartItems.map(({ product, qty }) => (
            <div key={product.id} className={layout.line}>
              <ProductImage
                icon={product.icon}
                tint={product.tint}
                image={product.image}
                alt={product.name}
                size="md"
              />
              <div className={layout.stack}>
                <strong>{product.name}</strong>
                <span className={`${layout.muted} ${layout.small}`}>
                  {product.vendor}
                </span>
                <QuantityStepper
                  value={qty}
                  min={1}
                  max={product.stock}
                  label={`Quantity of ${product.name}`}
                  onChange={(next) => updateQty(product.id, next)}
                />
                {qty >= product.stock && (
                  <span className={`${layout.muted} ${layout.small}`}>
                    Only {product.stock} in stock
                  </span>
                )}
              </div>
              <div className={layout.stackTwo}>
                <span className={`${layout.price} tabular`}>
                  {formatPrice(product.price * qty)}
                </span>
                <Button size="sm" variant="outline" onClick={() => removeItem(product)}>
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className={`${layout.panel} ${layout.summary}`}>
          <h2>Summary</h2>
          <div className={layout.summaryRow}>
            <span>Subtotal</span>
            <span className="tabular">{formatPrice(subtotal)}</span>
          </div>
          <div className={`${layout.summaryRow} ${layout.summaryTotal}`}>
            <span>Total</span>
            <span className="tabular">{formatPrice(subtotal)}</span>
          </div>
          <p className={`${layout.muted} ${layout.small}`}>Shipping is added at checkout.</p>
          <Button to="/checkout" big block>
            Go to checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
