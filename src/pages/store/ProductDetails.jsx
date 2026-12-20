import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import NotFound from "../system/NotFound";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import Icon from "../../components/Icon/Icon";
import Badge from "../../components/Badge/Badge";
import ProductImage from "../../components/ProductImage/ProductImage";
import QuantityStepper from "../../components/QuantityStepper/QuantityStepper";
import Stars from "../../components/Stars/Stars";
import { formatPrice } from "../../data/dummyData";
import { useStore } from "../../context/StoreContext";
import { useAuth } from "../../context/AuthContext";
import { useVendors } from "../../context/VendorsContext";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import { first, minLength, required } from "../../utils/validators";
import layout from "../../styles/layout.module.css";

const RATINGS = [
  { value: "5", label: "5 stars" },
  { value: "4", label: "4 stars" },
  { value: "3", label: "3 stars" },
  { value: "2", label: "2 stars" },
  { value: "1", label: "1 star" },
];

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    products,
    cart,
    setCart,
    toggleWishlist,
    isInWishlist,
    isInCart,
    reviews,
    addReview,
  } = useStore();
  const { user } = useAuth();
  const { buyers } = useVendors();
  const { toast } = useFeedback();
  const [qty, setQty] = useState(1);

  const product = products.find((p) => String(p.id) === String(id));
  const buyer = buyers.find((b) => b.email === user?.email);

  const reviewForm = useForm({
    initial: { rating: "5", comment: "" },
    validate: (v) => ({
      rating: required(v.rating, "Rating"),
      comment: first(required(v.comment, "Your review"), minLength(v.comment, 5, "Your review")),
    }),
    onSubmit: (v) => {
      addReview({
        productId: product.id,
        productName: product.name,
        buyer: buyer?.name || user.email,
        rating: Number(v.rating),
        comment: v.comment.trim(),
      });
      reviewForm.reset({ rating: "5", comment: "" });
      toast.success("Thanks! Your review was added");
    },
  });

  if (!product) {
    return <NotFound what="product" backTo="/" backLabel="Back to the shop" />;
  }

  const productReviews = reviews.filter(
    (r) => String(r.productId) === String(product.id),
  );
  const liked = isInWishlist(product.id);
  const inCart = isInCart(product.id);
  const soldOut = product.stock === 0;
  const inCartQty = cart.find((item) => item.productId === product.id)?.qty ?? 0;

  function needLogin() {
    toast.info("Log in to save items and use your cart");
    navigate("/login", { state: { from: { pathname: `/products/${product.id}` } } });
  }

  function handleCartClick() {
    if (!user) return needLogin();
    if (inCart) {
      setCart((prev) => prev.filter((item) => item.productId !== product.id));
      toast.info("Removed from cart");
      return;
    }
    setCart((prev) => [...prev, { productId: product.id, qty: Math.min(product.stock, qty) }]);
    toast.success(qty > 1 ? `${qty} added to cart` : "Added to cart");
  }

  function handleWishlist() {
    if (!user) return needLogin();
    toggleWishlist(product.id);
    toast.success(liked ? "Removed from wishlist" : "Saved to wishlist");
  }

  return (
    <div className={layout.stackLg}>
      <Link to="/" className={layout.back}>
        <Icon name="arrowLeft" size={18} /> Back to shop
      </Link>

      <div className={layout.detail}>
        <ProductImage
          icon={product.icon}
          tint={product.tint}
          size="lg"
          image={product.image}
          alt={product.name}
        />
        <div className={layout.stack}>
          <span className={layout.muted}>{product.category}</span>
          <h1>{product.name}</h1>
          <div className={layout.row}>
            <Stars value={product.rating} /> {product.rating} ({product.reviews}{" "}
            {product.reviews === 1 ? "review" : "reviews"})
          </div>
          <div className={`${layout.price} tabular`}>{formatPrice(product.price)}</div>
          <p>{product.description}</p>
          <p className={layout.muted}>
            Sold by {product.vendor} ·{" "}
            {soldOut ? (
              <Badge variant="bad">Out of stock</Badge>
            ) : product.stock <= 5 ? (
              <strong>Only {product.stock} left</strong>
            ) : (
              `${product.stock} in stock`
            )}
          </p>
          <div className={layout.row}>
            {!inCart && !soldOut && (
              <QuantityStepper
                value={qty}
                min={1}
                max={product.stock}
                onChange={setQty}
              />
            )}
            {soldOut ? (
              <Button disabled>Out of stock</Button>
            ) : (
              <Button
                variant={inCart ? "outline" : "primary"}
                onClick={handleCartClick}
              >
                {inCart ? `Remove from cart (${inCartQty})` : "Add to cart"}
              </Button>
            )}
            <Button variant="outline" onClick={handleWishlist}>
              <Icon name="heart" size={18} />
              {liked ? "Remove from wishlist" : "Add to wishlist"}
            </Button>
          </div>
        </div>
      </div>

      <section className={`${layout.panel} ${layout.stack}`}>
        <h2>Reviews</h2>
        {productReviews.length === 0 && (
          <p className={layout.muted}>No reviews yet. Be the first to share what you think.</p>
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
          <form className={layout.stack} onSubmit={reviewForm.handleSubmit} noValidate>
            <h3>Write a review</h3>
            <FormField label="Rating" as="select" options={RATINGS} {...reviewForm.field("rating")} />
            <FormField label="Your review" as="textarea" rows="3" {...reviewForm.field("comment")} />
            <div className={layout.actions}>
              <Button type="submit" loading={reviewForm.submitting}>
                Submit review
              </Button>
            </div>
          </form>
        ) : (
          <p>
            <Link to="/login" state={{ from: { pathname: `/products/${product.id}` } }}>
              Log in
            </Link>{" "}
            to write a review.
          </p>
        )}
      </section>
    </div>
  );
}
