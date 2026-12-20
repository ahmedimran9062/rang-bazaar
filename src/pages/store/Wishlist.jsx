import ProductCard from "../../components/ProductCard/ProductCard";
import EmptyState from "../../components/EmptyState/EmptyState";
import { useStore } from "../../context/StoreContext";
import useFeedback from "../../hooks/useFeedback";
import layout from "../../styles/layout.module.css";

export default function Wishlist() {
  const { products, wishlist, setWishlist, cart, setCart } = useStore();
  const { toast } = useFeedback();
  const wishlistItems = products.filter((p) => wishlist.includes(p.id));

  // "Move to cart": put it in the cart and take it off the wishlist
  function moveToCart(product) {
    if (!cart.some((item) => item.productId === product.id)) {
      setCart((prev) => [...prev, { productId: product.id, qty: 1 }]);
    }
    setWishlist((prev) => prev.filter((id) => id !== product.id));
    toast.success(`${product.name} moved to your cart`);
  }

  return (
    <div className={layout.stackLg}>
      <div className={layout.rowBetween}>
        <h1>Your wishlist</h1>
        {wishlistItems.length > 0 && (
          <span className={layout.muted}>
            {wishlistItems.length} {wishlistItems.length === 1 ? "item" : "items"}
          </span>
        )}
      </div>
      {wishlistItems.length === 0 ? (
        <EmptyState
          icon="heart"
          title="Your wishlist is empty"
          text="Tap the heart on any product to save it here for later."
          action={{ label: "Start shopping", to: "/" }}
        />
      ) : (
        <div className={layout.cardGrid}>
          {wishlistItems.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              index={i}
              actionLabel="Move to cart"
              onAction={() => moveToCart(p)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
