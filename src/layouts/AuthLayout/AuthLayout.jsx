import { Link } from "react-router-dom";
import Scallop from "../../components/Scallop/Scallop";
import PageTransition from "../../components/PageTransition/PageTransition";
import styles from "./AuthLayout.module.css";
import Logo from "../../components/Logo/Logo";
// Login / signup pages: green brand panel on the left, the form on the right.
export default function AuthLayout() {
  return (
    <div className={styles.page}>
      <aside className={`${styles.brandPanel} on-green`}>
        <Scallop />
        <div className={styles.brandInner}>
          <Link to="/" className={styles.brand}>
            <Logo variant="auth" />
          </Link>
          <p className={styles.tagline}>Many vendors, one colourful market.</p>
        </div>
      </aside>
      <section className={styles.formPanel}>
        <div className={styles.formBox}>
          <PageTransition />
        </div>
      </section>
    </div>
  );
}
