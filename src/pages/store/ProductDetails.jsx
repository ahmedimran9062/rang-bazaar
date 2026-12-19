import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import ProductImage from "../../components/ProductImage/ProductImage";
import Stars from "../../components/Stars/Stars";
import { formatPrice } from "../../data/dummyData";
import { useStore } from "../../context/StoreContext";
import { useAuth } from "../../context/AuthContext";
import { useVendors } from "../../context/VendorsContext";
import layout from "../../styles/layout.module.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    products,
    setCart,
    toggleWishlist,
    isInWishlist,
    toggleCart,
    isInCart,
    reviews,
    addReview,
  } = useStore();
  const { user } = useAuth();
  const { buyers } = useVendors();
  const product =
    products.find((p) => String(p.id) === String(id)) || products[0];
  const buyer = buyers.find((b) => b.email === user?.email);
  const productReviews = reviews.filter(
    (r) => String(r.productId) === String(product.id),
  );

  function handleReview(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (!data.comment.trim()) return;
    addReview({
      productId: product.id,
      productName: product.name,
      buyer: buyer?.name || user.email,
      rating: parseInt(data.rating),
      comment: data.comment.trim(),
    });
    e.target.reset();
  }
  const [qty, setQty] = useState(1);

  const liked = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  function addToCartHandler() {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      const alreadyInCart = existing ? existing.qty : 0;
      const nextQty = Math.min(product.stock, alreadyInCart + qty);

      if (nextQty <= alreadyInCart) return prev;

      if (existing) {
        return prev.map((item) =>
          item.productId === product.id ? { ...item, qty: nextQty } : item,
        );
      }

      return [...prev, { productId: product.id, qty: nextQty }];
    });
  }
  function handleCartClick() {
    if (inCart) {
      setCart((prev) => prev.filter((item) => item.productId !== product.id));
    } else {
      addToCartHandler();
    }
  }
  return (
    <div className={layout.stackLg}>
      <div className={layout.detail}>
        <ProductImage icon={product.icon} tint={product.tint} size="lg" />
        <div className={layout.stack}>
          <span className={layout.muted}>{product.category}</span>
          <h1>{product.name}</h1>
          <div className={layout.row}>
            <Stars value={product.rating} /> {product.rating} ({product.reviews}{" "}
            reviews)
          </div>
          <div className={layout.price}>{formatPrice(product.price)}</div>
          <p>
            Over-ear wireless headphones with soft cushions, deep bass and a
            battery that lasts all week.
          </p>
          <p className={layout.muted}>
            Sold by {product.vendor} · {product.stock} in stock
          </p>
          <div className={layout.row}>
            <div className={layout.qty}>
              <button
                type="button"
                onClick={() =>
                  setQty((count) => (count > 1 ? count - 1 : count))
                }
              >
                −
              </button>
              <span>{qty}</span>
              <button
                type="button"
                onClick={() =>
                  setQty((count) => (count < product.stock ? count + 1 : count))
                }
              >
                +
              </button>
            </div>
            <Button onClick={handleCartClick}>
              {inCart ? "Remove from cart" : "Add to cart"}
            </Button>
            <Button
              variant="outline"
              big
              onClick={() => toggleWishlist(product.id)}
            >
              {liked ? "Remove from wishlist" : "Add to wishlist"}
            </Button>
          </div>
        </div>
      </div>

      <section className={`${layout.panel} ${layout.stack}`}>
        <h2>Reviews</h2>
        {productReviews.length === 0 && (
          <p className={layout.muted}>No reviews yet.</p>
        )}
        {productReviews.map((r) => (
          <div key={r.id} className={layout.review}>
            <div className={layout.row}>
              <strong>{r.buyer}</strong>
              <Stars value={r.rating} />
              <span className={`${layout.muted} ${layout.small}`}>
                {r.date}
              </span>
            </div>
            <p>{r.comment}</p>
          </div>
        ))}
        {user ? (
          <form className={layout.stack} onSubmit={handleReview}>
            <h3>Write a review</h3>
            <FormField
              label="Rating"
              name="rating"
              as="select"
              options={["5 stars", "4 stars", "3 stars", "2 stars", "1 star"]}
            />
            <FormField
              label="Your review"
              name="comment"
              as="textarea"
              rows="3"
            />
            <div className={layout.actions}>
              <Button type="submit">Submit review</Button>
            </div>
          </form>
        ) : (
          <p>
            <Link to="/login">Log in</Link> to write a review.
          </p>
        )}
      </section>
    </div>
  );
}
