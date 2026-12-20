import { Link, useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import Icon from "../Icon/Icon";
import ProductImage from "../ProductImage/ProductImage";
import Stars from "../Stars/Stars";
import Badge from "../Badge/Badge";
import { useStore } from "../../context/StoreContext";
import { useAuth } from "../../context/AuthContext";
import useFeedback from "../../hooks/useFeedback";
import { formatPrice } from "../../data/dummyData";
import styles from "./ProductCard.module.css";

// One product in the shop grid or the wishlist.
// actionLabel -> text of the main button ("Add to cart", "Move to cart")
// onAction    -> what the main button does; when missing it adds/removes the product from the cart
export default function ProductCard({
  product,
  actionLabel = "Add to cart",
  onAction,
  index = 0,
}) {
  const { toggleWishlist, isInWishlist, toggleCart, isInCart } = useStore();
  const { user } = useAuth();
  const { toast } = useFeedback();
  const navigate = useNavigate();
  const liked = isInWishlist(product.id);
  const inCart = isInCart(product.id);
  const soldOut = product.stock === 0;

  // cart and wishlist need an account; send guests to log in and say why
  function needLogin() {
    toast.info("Log in to save items and use your cart");
    navigate("/login", { state: { from: { pathname: "/" } } });
  }

  function handleWishlist() {
    if (!user) return needLogin();
    toggleWishlist(product.id);
    toast.success(liked ? "Removed from wishlist" : "Saved to wishlist");
  }

  function handleAction() {
    if (!user) return needLogin();
    if (onAction) return onAction();
    toggleCart(product.id);
    toast.success(inCart ? "Removed from cart" : "Added to cart");
  }

  return (
    <article className={styles.card} style={{ "--i": Math.min(index, 8) }}>
      <button
        type="button"
        onClick={handleWishlist}
        className={liked ? `${styles.heart} ${styles.liked}` : styles.heart}
        aria-pressed={liked}
        aria-label={liked ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      >
        <Icon name="heart" size={22} />
      </button>

      <Link
        to={`/products/${product.id}`}
        className={styles.media}
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProductImage
          icon={product.icon}
          tint={product.tint}
          size="card"
          image={product.image}
          alt={product.name}
        />
        {soldOut && <span className={styles.soldOut}>Sold out</span>}
      </Link>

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
          <span className={`${styles.price} tabular`}>{formatPrice(product.price)}</span>
          {soldOut ? (
            <Badge variant="bad">Out of stock</Badge>
          ) : (
            <Button
              variant={inCart && !onAction ? "outline" : "primary"}
              onClick={handleAction}
            >
              {inCart && !onAction ? "Remove from cart" : actionLabel}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
