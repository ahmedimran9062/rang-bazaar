import { useEffect, useId, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useAuth } from "../../context/AuthContext";
import { useStore } from "../../context/StoreContext";
import useFeedback from "../../hooks/useFeedback";
import Logo from "../Logo/Logo";
import Icon from "../Icon/Icon";
import nav from "../../styles/nav.module.css";
import styles from "./TopBar.module.css";

function useIsMobile() {
  const query = "(max-width: 768px)";
  const [mobile, setMobile] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return mobile;
}

export default function TopBar() {
  const { user, role, logout } = useAuth();
  const { cart, wishlist } = useStore();
  const { toast } = useFeedback();
  const navigate = useNavigate();
  const location = useLocation();
  const { pathname } = useLocation();
  const onShop = pathname === "/";
  const menuId = useId();
  const mobile = useIsMobile();
  const [openAt, setOpenAt] = useState(null);

  // the mobile menu belongs to the page it was opened on, so it closes by itself on every page change
  const open = openAt === location.pathname;
  const setOpen = (next) => setOpenAt(next ? location.pathname : null);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const isStaff = role === "admin" || role === "vendor";

  const linkClass = ({ isActive }) =>
    isActive ? `${nav.link} ${nav.active}` : nav.link;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpenAt(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function logoutHandler() {
    await logout();
    toast.info("You have been logged out");
    navigate("/");
  }

  const links = (
    <>
      <NavLink to="/" end className={linkClass}>
        Shop
      </NavLink>

      {user && (
        <>
          <NavLink to="/wishlist" className={linkClass}>
            Wishlist
            {wishlist.length > 0 && (
              <span className={nav.count} key={wishlist.length}>
                {wishlist.length}
              </span>
            )}
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart
            {cartCount > 0 && (
              <span className={nav.count} key={cartCount}>
                {cartCount}
              </span>
            )}
          </NavLink>
          <NavLink to="/orders" className={linkClass}>
            My orders
          </NavLink>
          <NavLink to="/profile" className={linkClass}>
            Profile
          </NavLink>
        </>
      )}

      {isStaff && (
        <NavLink
          to="/dashboard"
          className={({ isActive }) => `${linkClass({ isActive })} ${nav.cta}`}
        >
          {role === "admin" ? "Admin dashboard" : "Vendor dashboard"}
        </NavLink>
      )}

      {!user && (
        <>
          <NavLink to="/login" className={linkClass}>
            Log in
          </NavLink>
          <NavLink
            to="/signup"
            className={({ isActive }) =>
              `${linkClass({ isActive })} ${nav.cta}`
            }
          >
            Sign up
          </NavLink>
        </>
      )}

      {user && (
        <button type="button" className={nav.logout} onClick={logoutHandler}>
          <Icon name="logout" size={18} />
          Log out
        </button>
      )}
    </>
  );

  return (
    <header className={`${styles.topbar} on-green`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <Logo variant="main" />
        </Link>

        <button
          type="button"
          className={styles.menuBtn}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>

        {!mobile && (
          <nav id={menuId} className={styles.nav} aria-label="Main">
            {links}
          </nav>
        )}
      </div>

      <AnimatePresence initial={false}>
        {mobile && open && (
          <motion.nav
            id={menuId}
            key="mobile-menu"
            className={styles.mobileNav}
            aria-label="Main"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {links}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
