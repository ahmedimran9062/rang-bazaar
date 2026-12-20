import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./Footer.module.css";
import Logo from "../Logo/Logo";

export default function Footer() {
  const { user } = useAuth();
  return (
    <footer className={`${styles.footer} on-green`}>
      <div className={styles.inner}>
        <div>
          <div className={styles.brand}>
            <Logo variant="main" />
          </div>
          <p className={styles.tagline}>Many vendors, one colourful market.</p>
        </div>
        <nav className={styles.links} aria-label="Footer">
          <Link to="/">Shop</Link>
          {!user && <Link to="/vendor-signup">Sell with us</Link>}
          {!user && <Link to="/login">Log in</Link>}
          {user && <Link to="/orders">My orders</Link>}
        </nav>
      </div>
    </footer>
  );
}
