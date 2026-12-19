import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./TopBar.module.css";

export default function TopBar() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) => (isActive ? styles.active : undefined);
  const isStaff = role === "admin" || role === "vendor";

  const logoutHandler = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className={styles.topbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          Rang Bazaar
        </Link>

        <button
          type="button"
          className={styles.menuBtn}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "✕" : "☰"}
        </button>

        <nav
          className={`${styles.nav} ${open ? styles.open : ""}`}
          aria-label="Main"
          onClick={() => setOpen(false)}
        >
          <NavLink to="/" end className={linkClass}>
            Shop
          </NavLink>

          {user && (
            <>
              <NavLink to="/wishlist" className={linkClass}>
                Wishlist
              </NavLink>
              <NavLink to="/cart" className={linkClass}>
                Cart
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
              className={`${linkClass} ${styles.signup}`}
            >
              {role === "admin" ? "Admin dashboard" : "Vendor dashboard"}
            </NavLink>
          )}

          {!user && (
            <>
              <NavLink to="/login" className={linkClass}>
                Log in
              </NavLink>
              <Link to="/signup" className={styles.signup}>
                Sign up
              </Link>
            </>
          )}

          {user && (
            <button
              type="button"
              className={styles.logout}
              onClick={logoutHandler}
            >
              Log out
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
