import ProductCard from "../../components/ProductCard/ProductCard";
import { useStore } from "../../context/StoreContext";
import layout from "../../styles/layout.module.css";
import styles from "./styles.module.css";
import Button from "../../components/Button/Button";

export default function Wishlist() {
  const { products, wishlist, cart, setCart } = useStore();
  const wishlistItems = products.filter((p) => wishlist.includes(p.id));
  function handleCartToggle(productId) {
    const inCart = cart.some((item) => item.productId === productId);
    if (inCart) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
    } else {
      setCart((prev) => [...prev, { productId, qty: 1 }]);
    }
  }
  return wishlistItems.length === 0 ? (
    <div className={styles.empty}>
      <h1>Your wishlist is empty</h1>
      <p>Looks like you haven't saved anything yet.</p>
      <Button to="/" big>
        Start shopping
      </Button>
    </div>
  ) : (
    <div className={layout.stackLg}>
      <div className={layout.cardGrid}>
        {wishlistItems.map((p) => {
          const inCart = cart.some((item) => item.productId === p.id);
          return (
            <ProductCard
              key={p.id}
              product={p}
              actionLabel={inCart ? "Remove from cart" : "Move to cart"}
              onAction={() => handleCartToggle(p.id)}
            />
          );
        })}
      </div>
    </div>
  );
}
