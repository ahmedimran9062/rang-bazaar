import { Link, Outlet } from "react-router-dom";
import Scallop from "../../components/Scallop/Scallop";
import styles from "./AuthLayout.module.css";

// Login / signup pages: green brand panel on the left, the form on the right.
export default function AuthLayout() {
  return (
    <div className={styles.page}>
      <aside className={styles.brandPanel}>
        <Scallop />
        <div className={styles.brandInner}>
          <Link to="/" className={styles.brand}>
            Rang Bazaar
          </Link>
          <p className={styles.tagline}>Many vendors, one colourful market.</p>
        </div>
      </aside>
      <section className={styles.formPanel}>
        <div className={styles.formBox}>
          <Outlet />
        </div>
      </section>
    </div>
  );
}
