import { useParams } from "react-router-dom";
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

  if (!v) return <p>Vendor not found.</p>;

  const columns = [
    { header: "Product", key: "name" },
    { header: "Category", key: "category" },
    { header: "Price", render: (p) => formatPrice(p.price) },
    { header: "Stock", key: "stock" },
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
      />
    </div>
  );
}
