import styles from "./Pagination.module.css";
import Icon from "../Icon/Icon";

export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;

  return (
    <nav className={styles.pager} aria-label="Pages">
      <button
        type="button"
        className={styles.step}
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        aria-label="Previous page"
      >
        <Icon name="arrowLeft" size={18} />
        <span className={styles.stepText}>Previous</span>
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          className={n === page ? styles.current : undefined}
          aria-current={n === page ? "page" : undefined}
          aria-label={`Page ${n}`}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
      <button
        type="button"
        className={`${styles.step} ${styles.next}`}
        disabled={page === pages}
        onClick={() => onChange(page + 1)}
        aria-label="Next page"
      >
        <span className={styles.stepText}>Next</span>
        <Icon name="arrowLeft" size={18} />
      </button>
    </nav>
  );
}
