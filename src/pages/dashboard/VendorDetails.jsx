import { useParams } from "react-router-dom";
import NotFound from "../system/NotFound";
import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import { useVendors } from "../../context/VendorsContext";
import { useStore } from "../../context/StoreContext";
import { formatPrice } from "../../data/dummyData";
import layout from "../../styles/layout.module.css";

export default function VendorDetails() {
  const { id } = useParams();
  const { getVendor } = useVendors();
  const { products } = useStore();
  const v = getVendor(id);

  if (!v) return <NotFound what="vendor" backTo="/dashboard/vendors" backLabel="Back to vendors" />;

  const columns = [
    { header: "Product", key: "name" },
    { header: "Category", key: "category" },
    { header: "Price", align: "right", render: (p) => formatPrice(p.price) },
    { header: "Stock", key: "stock", align: "right" },
  ];

  return (
    <div className={layout.stackLg}>
      <div className={layout.rowBetween}>
        <h1>{v.shop}</h1>
        <Button to={`/dashboard/vendors/${v.id}/edit`} variant="green">
          Edit vendor
        </Button>
      </div>
      <section className={`${layout.panel} ${layout.formGrid}`}>
        <div>
          <div className={layout.muted}>Owner</div>
          {v.owner}
        </div>
        <div>
          <div className={layout.muted}>Email</div>
          {v.email}
        </div>
        <div>
          <div className={layout.muted}>Phone</div>
          {v.phone}
        </div>
        <div>
          <div className={layout.muted}>Joined</div>
          {v.joined}
        </div>
        <div className={layout.span2}>
          <div className={layout.muted}>Address</div>
          {v.address}
        </div>
      </section>
      <h2>Products</h2>
      <DataTable
        columns={columns}
        rows={products.filter((p) => p.vendor === v.shop)}
        caption={`${v.shop} products`}
        empty={{
          icon: "bag",
          title: "No products yet",
          text: `${v.shop} has not listed anything.`,
        }}
      />
    </div>
  );
}
