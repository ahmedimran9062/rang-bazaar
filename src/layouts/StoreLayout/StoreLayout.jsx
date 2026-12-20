import TopBar from "../../components/TopBar/TopBar";
import Scallop from "../../components/Scallop/Scallop";
import Footer from "../../components/Footer/Footer";
import PageTransition from "../../components/PageTransition/PageTransition";
import layout from "../../styles/layout.module.css";

export default function StoreLayout() {
  return (
    <div className={layout.page}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <TopBar />
      <Scallop />
      <main id="main" className={layout.container} tabIndex={-1}>
        <PageTransition />
      </main>
      <Footer />
    </div>
  );
}
