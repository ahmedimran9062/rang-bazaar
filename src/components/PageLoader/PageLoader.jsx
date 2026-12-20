import Spinner from "../Spinner/Spinner";
import styles from "./PageLoader.module.css";

// Shown while a page's code is loading, and while Firebase checks if you are logged in.
// fullScreen is for the very first load, before any layout is on screen.
export default function PageLoader({ fullScreen }) {
  return (
    <div className={`${styles.loader} ${fullScreen ? styles.full : ""}`}>
      <Spinner size={32} label="Loading" />
    </div>
  );
}
