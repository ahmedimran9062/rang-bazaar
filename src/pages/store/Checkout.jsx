import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import EmptyState from "../../components/EmptyState/EmptyState";
import FormField from "../../components/FormField/FormField";
import { useStore } from "../../context/StoreContext";
import { formatPrice } from "../../data/dummyData";
import { useAuth } from "../../context/AuthContext";
import { useVendors } from "../../context/VendorsContext";
import useForm from "../../hooks/useForm";
import useFeedback from "../../hooks/useFeedback";
import { first, phone, postalCode, required, minLength } from "../../utils/validators";
import layout from "../../styles/layout.module.css";

const PAYMENTS = ["Card", "Cash on delivery", "Bank transfer"];

export default function Checkout() {
  const { user } = useAuth();
  const { methods, buyers } = useVendors();
  const { products, setProducts, cart, setCart, setOrders } = useStore();
  const { toast } = useFeedback();
  const navigate = useNavigate();
  const buyer = buyers.find((b) => b.email === user?.email);

  const [shippingId, setShippingId] = useState(methods[0]?.id);
  const [payment, setPayment] = useState(PAYMENTS[0]);

  const cartItems = cart
    .map((item) => {
      const product = products.find((p) => String(p.id) === String(item.productId));
      return product ? { product, qty: item.qty } : null;
    })
    .filter(Boolean);

  const selectedShipping = methods.find((m) => m.id === shippingId) || methods[0];
  const shippingCharge = selectedShipping?.charge ?? 0;
  const subtotal = cartItems.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  const form = useForm({
    initial: {
      fullName: buyer?.name || "",
      phone: buyer?.phone || "",
      address: buyer?.address || "",
      city: buyer?.city || "",
      postalCode: buyer?.postalCode || "",
    },
    validate: (v) => ({
      fullName: required(v.fullName, "Full name"),
      phone: first(required(v.phone, "Phone number"), phone(v.phone)),
      address: first(required(v.address, "Address"), minLength(v.address, 8, "Address")),
      city: required(v.city, "City"),
      postalCode: postalCode(v.postalCode),
    }),
    onSubmit: async (v) => {
      // a stock check right before paying, in case someone else bought the last one
      const short = cartItems.find(({ product, qty }) => qty > product.stock);
      if (short) {
        throw new Error(
          `Only ${short.product.stock} of ${short.product.name} left. Please update your cart.`,
        );
      }

      // payments are simulated: a short pause stands in for the payment provider
      await new Promise((resolve) => setTimeout(resolve, 900));

      const newOrder = {
        id: `ORD-${Date.now().toString().slice(-5)}`,
        customer: v.fullName.trim(),
        email: user.email,
        date: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        address: {
          name: v.fullName.trim(),
          phone: v.phone.trim(),
          street: v.address.trim(),
          city: v.city.trim(),
          postalCode: v.postalCode.trim(),
        },
        items: cartItems.map(({ product, qty }) => ({
          productId: product.id,
          name: product.name,
          vendor: product.vendor,
          price: product.price,
          qty,
        })),
        shipping: selectedShipping.name,
        payment,
        total: subtotal + shippingCharge,
        status: "Pending",
      };

      setOrders((prev) => [newOrder, ...prev]);
      setProducts((prev) =>
        prev.map((p) => {
          const bought = cart.find((item) => String(item.productId) === String(p.id));
          if (!bought) return p;
          return { ...p, stock: Math.max(0, p.stock - bought.qty) };
        }),
      );
      setCart([]);
      toast.success(`Order #${newOrder.id} placed. Thank you!`);
      navigate(`/orders/${newOrder.id}`, { replace: true });
    },
  });

  if (cartItems.length === 0 && !form.submitting) {
    return (
      <div className={layout.stackLg}>
        <h1>Checkout</h1>
        <EmptyState
          icon="cart"
          title="Nothing to check out"
          text="Add something to your cart first, then come back here."
          action={{ label: "Start shopping", to: "/" }}
        />
      </div>
    );
  }

  if (!selectedShipping) {
    return (
      <div className={layout.stackLg}>
        <h1>Checkout</h1>
        <EmptyState
          icon="alert"
          title="Checkout is not available right now"
          text="There are no shipping methods set up yet. Please try again later."
        />
      </div>
    );
  }

  return (
    <form className={layout.stackLg} onSubmit={form.handleSubmit} noValidate>
      <h1>Checkout</h1>
      <div className={layout.cols}>
        <div className={layout.stackLg}>
          <section className={`${layout.panel} ${layout.stack}`}>
            <h2>Delivery address</h2>
            <div className={layout.formGrid}>
              <FormField label="Full name" placeholder="Ayesha Khan" autoComplete="name" required {...form.field("fullName")} />
              <FormField label="Phone" type="tel" placeholder="0300 1234567" autoComplete="tel" required {...form.field("phone")} />
              <FormField label="Address" wide placeholder="House 12, Street 5, Gulberg" autoComplete="street-address" required {...form.field("address")} />
              <FormField label="City" placeholder="Lahore" autoComplete="address-level2" required {...form.field("city")} />
              <FormField label="Postal code" inputMode="numeric" autoComplete="postal-code" {...form.field("postalCode")} />
            </div>
          </section>

          <fieldset className={`${layout.panel} ${layout.stack} ${layout.fieldset}`}>
            <legend className={layout.legend}>Shipping method</legend>
            {methods.map((m) => (
              <label key={m.id} className={layout.option}>
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingId === m.id}
                  onChange={() => setShippingId(m.id)}
                />
                <span className={layout.grow}>
                  <strong>{m.name}</strong>
                  <span className={`${layout.muted} ${layout.small}`}> · {m.time}</span>
                </span>
                <span className="tabular">{m.charge ? formatPrice(m.charge) : "Free"}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className={`${layout.panel} ${layout.stack} ${layout.fieldset}`}>
            <legend className={layout.legend}>Payment</legend>
            {PAYMENTS.map((m) => (
              <label key={m} className={layout.option}>
                <input
                  type="radio"
                  name="payment"
                  value={m}
                  checked={payment === m}
                  onChange={() => setPayment(m)}
                />
                {m}
              </label>
            ))}
          </fieldset>
        </div>

        <div className={`${layout.panel} ${layout.summary}`}>
          <h2>Order summary</h2>
          {cartItems.map(({ product, qty }) => (
            <div key={product.id} className={layout.summaryRow}>
              <span>
                {product.name} × {qty}
              </span>
              <span className="tabular">{formatPrice(product.price * qty)}</span>
            </div>
          ))}
          <div className={layout.summaryRow}>
            <span>Shipping</span>
            <span className="tabular">{shippingCharge ? formatPrice(shippingCharge) : "Free"}</span>
          </div>
          <div className={`${layout.summaryRow} ${layout.summaryTotal}`}>
            <span>Total</span>
            <span className="tabular">{formatPrice(subtotal + shippingCharge)}</span>
          </div>
          {form.submitError && (
            <p className={layout.formError} role="alert">
              {form.submitError} <Link to="/cart">Go to cart</Link>
            </p>
          )}
          <Button type="submit" big block loading={form.submitting}>
            {form.submitting ? "Placing order..." : "Place order"}
          </Button>
        </div>
      </div>
    </form>
  );
}
