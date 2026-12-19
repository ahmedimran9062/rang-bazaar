import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import { useStore } from "../../context/StoreContext";
import { formatPrice } from "../../data/dummyData";
import { useAuth } from "../../context/AuthContext";
import { useVendors } from "../../context/VendorsContext";
import layout from "../../styles/layout.module.css";

export default function Checkout() {
  const { user } = useAuth();
  const { methods, buyers } = useVendors();
  const buyer = buyers.find((b) => b.email === user?.email);

  const [form, setForm] = useState({
    fullName: buyer?.name || "",
    phone: buyer?.phone || "",
    address: "",
    city: "",
    postalCode: "",
  });
  const [errors, setErrors] = useState({});
  const { products, setProducts, cart, setCart, setOrders } = useStore();
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }
  const cartItems = cart
    .map((item) => {
      const product = products.find(
        (p) => String(p.id) === String(item.productId),
      );
      return product ? { product, qty: item.qty } : null;
    })
    .filter(Boolean);
  const [shippingId, setShippingId] = useState(methods[0].id);
  const selectedShipping =
    methods.find((m) => m.id === shippingId) || methods[0];
  const shippingCharge = selectedShipping.charge;
  const subtotal = cartItems.reduce(
    (sum, i) => sum + i.product.price * i.qty,
    0,
  );
  console.log("logged in as:", user?.email, "| buyers:", buyers);
  const navigate = useNavigate();
  function handleSubmit(e) {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required";
    }
    if (!form.phone.trim()) {
      nextErrors.phone = "Phone number is required";
    }
    if (!form.address.trim()) {
      nextErrors.address = "Address is required";
    }
    if (!form.city.trim()) {
      nextErrors.city = "City is required";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const data = new FormData(e.target);
    const payment = data.get("payment") || "Card";

    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-5)}`,
      customer: form.fullName || "Buyer",
      email: user.email,
      date: new Date().toLocaleDateString("en-PK", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      address: {
        name: form.fullName || "Buyer",
        phone: form.phone,
        street: form.address,
        city: form.city,
        postalCode: form.postalCode,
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
        const bought = cart.find(
          (item) => String(item.productId) === String(p.id),
        );
        if (!bought) return p;
        return { ...p, stock: Math.max(0, p.stock - bought.qty) };
      }),
    );

    setCart([]);
    navigate("/orders");
  }
  return (
    <form className={layout.stackLg} onSubmit={handleSubmit}>
      <h1>Checkout</h1>
      <div className={layout.cols}>
        <div className={layout.stackLg}>
          <section className={`${layout.panel} ${layout.stack}`}>
            <h2>Delivery address</h2>
            <div className={layout.formGrid}>
              <FormField
                label="Full name"
                name="fullName"
                placeholder="Ayesha Khan"
                value={form.fullName}
                onChange={handleChange}
                error={errors.fullName}
              />
              <FormField
                label="Phone"
                name="phone"
                type="tel"
                placeholder="0300 1234567"
                value={form.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <FormField
                label="Address"
                name="address"
                wide
                placeholder="House 12, Street 5, Gulberg"
                value={form.address}
                onChange={handleChange}
                error={errors.address}
              />
              <FormField
                label="City"
                name="city"
                placeholder="Lahore"
                value={form.city}
                onChange={handleChange}
                error={errors.city}
              />
              <FormField
                label="Postal code"
                name="postalCode"
                value={form.postalCode}
                onChange={handleChange}
              />
            </div>
          </section>

          <section className={`${layout.panel} ${layout.stack}`}>
            <h2>Shipping method</h2>
            {methods.map((m, i) => (
              <label key={m.id} className={layout.option}>
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingId === m.id}
                  onChange={() => setShippingId(m.id)}
                />
                <span className={layout.grow}>
                  <strong>{m.name}</strong>
                  <span className={`${layout.muted} ${layout.small}`}>
                    {" "}
                    · {m.time}
                  </span>
                </span>
                <span>{m.charge ? formatPrice(m.charge) : "Free"}</span>
              </label>
            ))}
          </section>

          <section className={`${layout.panel} ${layout.stack}`}>
            <h2>Payment</h2>
            {["Card", "Cash on delivery", "Bank transfer"].map((m, i) => (
              <label key={m} className={layout.option}>
                <input
                  type="radio"
                  value={m}
                  name="payment"
                  defaultChecked={i === 0}
                />
                {m}
              </label>
            ))}
          </section>
        </div>

        <div className={`${layout.panel} ${layout.summary}`}>
          <h2>Order summary</h2>
          {cartItems.map(({ product, qty }) => (
            <div key={product.id} className={layout.summaryRow}>
              <span>
                {product.name} × {qty}
              </span>
              <span>{formatPrice(product.price * qty)}</span>
            </div>
          ))}
          <div className={layout.summaryRow}>
            <span>Shipping</span>
            <span>{shippingCharge ? formatPrice(shippingCharge) : "Free"}</span>
          </div>
          <div className={`${layout.summaryRow} ${layout.summaryTotal}`}>
            <span>Total</span>
            <span>{formatPrice(subtotal + shippingCharge)}</span>
          </div>
          <Button type="submit" big block>
            Place order
          </Button>
        </div>
      </div>
    </form>
  );
}
