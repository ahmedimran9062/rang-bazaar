import { Outlet } from "react-router-dom";
import TopBar from "../../components/TopBar/TopBar";
import Scallop from "../../components/Scallop/Scallop";
import Footer from "../../components/Footer/Footer";
import layout from "../../styles/layout.module.css";

export default function StoreLayout({ guest }) {
  return (
    <div className={layout.page}>
      <TopBar  />
      <Scallop />
      <main className={layout.container}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
