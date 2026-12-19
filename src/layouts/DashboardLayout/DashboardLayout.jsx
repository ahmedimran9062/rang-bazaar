import { Outlet, Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./DashboardLayout.module.css";

const links = [
  { to: "/dashboard", label: "Overview", end: true },
  { to: "/dashboard/vendors", label: "Vendors" },
  { to: "/dashboard/products", label: "Products" },
  { to: "/dashboard/categories", label: "Categories" },
  { to: "/dashboard/buyers", label: "Buyers" },

  { to: "/dashboard/shipping", label: "Shipping" },
  { to: "/dashboard/orders", label: "Orders" },
  { to: "/dashboard/payments", label: "Payments" },
  { to: "/dashboard/reviews", label: "Reviews" },
  { to: "/dashboard/profile", label: "Settings & Profile" },
];

const vendorLabels = ["Overview", "Products", "Orders", "Settings & Profile"];

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);

  const { role } = useAuth();
  const visibleLinks =
    role === "vendor"
      ? links.filter((link) => vendorLabels.includes(link.label))
      : links;
  return (
    <div className={styles.shell}>
      <header className={styles.mobileBar}>
        <button
          type="button"
          className={styles.menuBtn}
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
        <span className={styles.title}>
          {role === "vendor" ? "Vendor dashboard" : "Admin dashboard"}
        </span>
        <Link to="/" className={styles.storeLink}>
          Go to store
        </Link>
      </header>
      <Sidebar
        links={visibleLinks}
        open={open}
        onClose={() => setOpen(false)}
      />
      {open && (
        <div className={styles.overlay} onClick={() => setOpen(false)} />
      )}

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
