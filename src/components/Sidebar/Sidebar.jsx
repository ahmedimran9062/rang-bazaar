import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Scallop from "../Scallop/Scallop";
import styles from "./Sidebar.module.css";

export default function Sidebar({ links, open, onClose }) {
  const { role, logout } = useAuth();
  const navigate = useNavigate();
  const linkClass = ({ isActive }) => (isActive ? styles.active : undefined);

  async function handleLogout() {
    await logout();
    navigate("/");
  }
  return (
    <nav className={`${styles.sidebar} ${open ? styles.open : ""}`}>
      <Scallop />
      <div className={styles.inner}>
        <div className={styles.brand}>Rang Bazaar</div>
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
        <Link to="/" className={styles.storeLink} onClick={onClose}>
          Go to store
        </Link>
        <button type="button" onClick={handleLogout} className={styles.logout}>
          Log out
        </button>
      </div>
    </nav>
  );
}
