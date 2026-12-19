import { Link } from "react-router-dom";
import Button from "../Button/Button";
import ProductImage from "../ProductImage/ProductImage";
import Stars from "../Stars/Stars";
import { useStore } from "../../context/StoreContext";
import { formatPrice } from "../../data/dummyData";
import styles from "./ProductCard.module.css";

// One product in the shop grid or the wishlist.
// actionLabel / actionTo -> the button at the bottom ("Add to cart", "Move to cart")
// liked -> shows the heart filled (used on the wishlist page)
export default function ProductCard({
  product,
  actionLabel = "Add to cart",
  onAction,
}) {
  const { toggleWishlist, isInWishlist, toggleCart, isInCart } = useStore();
  const liked = isInWishlist(product.id);
  const inCart = isInCart(product.id);
  return (
    <article className={styles.card}>
      <button
        type="button"
        onClick={() => toggleWishlist(product.id)}
        className={liked ? `${styles.heart} ${styles.liked}` : styles.heart}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
        </svg>
      </button>

      <ProductImage icon={product.icon} tint={product.tint} size="card" />

      <div className={styles.body}>
        <h2 className={styles.name}>
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h2>
        <span className={styles.vendor}>{product.vendor}</span>
        <span className={styles.rating}>
          <Stars value={product.rating} /> {product.rating}
          <span className={styles.vendor}>({product.reviews})</span>
        </span>
        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <Button onClick={() => toggleCart(product.id)}>
            {inCart ? "Remove from cart" : actionLabel}
          </Button>{" "}
        </div>
      </div>
    </article>
  );
}
