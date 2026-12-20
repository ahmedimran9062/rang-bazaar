import { useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import useFeedback from "../../hooks/useFeedback";
import Logo from "../Logo/Logo";
import Scallop from "../Scallop/Scallop";
import Icon from "../Icon/Icon";
import nav from "../../styles/nav.module.css";
import styles from "./Sidebar.module.css";

export default function Sidebar({ links, open, onClose }) {
  const { role, logout } = useAuth();
  const { toast } = useFeedback();
  const navigate = useNavigate();
  const linkClass = ({ isActive }) =>
    isActive ? `${nav.link} ${nav.active}` : nav.link;

  // Escape closes the menu on phones
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  async function handleLogout() {
    await logout();
    toast.info("You have been logged out");
    navigate("/");
  }

  return (
    <nav
      className={`${styles.sidebar} ${open ? styles.open : ""} on-green`}
      aria-label="Dashboard"
    >
      <Scallop />
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Logo variant="dashboard" />
        </div>
        <div className={styles.role}>
          {role === "vendor" ? "Vendor" : "Admin"}
        </div>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={linkClass}
            onClick={onClose}
          >
            {link.label}
          </NavLink>
        ))}
        <Link
          to="/"
          className={`${nav.link} ${nav.outlined} ${styles.storeLink}`}
          onClick={onClose}
        >
          <Icon name="store" size={18} />
          Go to store
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className={`${nav.logout} ${styles.logout}`}
        >
          <Icon name="logout" size={18} />
          Log out
        </button>
      </div>
    </nav>
  );
}
