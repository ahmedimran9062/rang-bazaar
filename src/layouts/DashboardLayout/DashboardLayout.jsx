import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useAuth } from "../../context/AuthContext";
import Sidebar from "../../components/Sidebar/Sidebar";
import Icon from "../../components/Icon/Icon";
import PageTransition from "../../components/PageTransition/PageTransition";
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
  const location = useLocation();
  const [openAt, setOpenAt] = useState(null);
  // the phone menu closes by itself when the page changes
  const open = openAt === location.pathname;
  const setOpen = (next) => setOpenAt(next ? location.pathname : null);
  const close = () => setOpenAt(null);

  const { role } = useAuth();
  const visibleLinks =
    role === "vendor"
      ? links.filter((link) => vendorLabels.includes(link.label))
      : links;

  // no scrolling the page behind the open menu
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className={styles.shell}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className={`${styles.mobileBar} on-green`}>
        <button
          type="button"
          className={styles.menuBtn}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <Icon name="menu" size={24} />
        </button>
        <span className={styles.title}>
          {role === "vendor" ? "Vendor dashboard" : "Admin dashboard"}
        </span>
        <Link to="/" className={styles.storeLink}>
          Go to store
        </Link>
      </header>
      <Sidebar links={visibleLinks} open={open} onClose={close} />
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.overlay}
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </AnimatePresence>

      <main id="main" className={styles.main} tabIndex={-1}>
        <PageTransition />
      </main>
    </div>
  );
}
