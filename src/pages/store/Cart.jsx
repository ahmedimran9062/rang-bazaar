import Button from "../../components/Button/Button";
import ProductImage from "../../components/ProductImage/ProductImage";
import { formatPrice } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";
import styles from "./styles.module.css";
import { useStore } from "../../context/StoreContext";

export default function Cart() {
  const { products, cart, setCart } = useStore();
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
  function removeItem(productId) {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }

  return cartItems.length === 0 ? (
    <div className={styles.empty}>
      <h1>Your cart is empty</h1>
      <p>Looks like you haven't added anything yet.</p>
      <Button to="/" big>
        Start shopping
      </Button>
    </div>
  ) : (
    <div className={layout.stackLg}>
      <h1>Your cart</h1>
      <div className={layout.cols}>
        <div className={layout.panel}>
          {cartItems.map(({ product, qty }) => (
            <div key={product.id} className={layout.line}>
              <ProductImage icon={product.icon} tint={product.tint} size="md" />
              <div className={layout.stack}>
                <strong>{product.name}</strong>
                <span className={`${layout.muted} ${layout.small}`}>
                  {product.vendor}
                </span>
                <div className={layout.qty}>
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => updateQty(product.id, qty - 1)}
                  >
                    −
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      updateQty(product.id, Math.min(product.stock, qty + 1))
                    }
                  >
                    +
                  </button>
                </div>
              </div>
              <div className={layout.stackTwo}>
                <span className={layout.price}>
                  {formatPrice(product.price * qty)}
                </span>
                <Button
                  variant="outline"
                  onClick={() => removeItem(product.id)}
                >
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
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className={`${layout.summaryRow} ${layout.summaryTotal}`}>
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <Button to="/checkout" big block>
            Go to checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
