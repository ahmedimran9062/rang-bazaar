import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import Pagination from "../../components/Pagination/Pagination";
import layout from "../../styles/layout.module.css";
import { useStore } from "../../context/StoreContext";

import { useVendors } from "../../context/VendorsContext";

export default function Vendors() {
  const { vendors, deleteVendor } = useVendors();
  const { products } = useStore();
  const rows = vendors.map((v) => ({
    ...v,
    productCount: products.filter((p) => p.vendor === v.shop).length,
  }));
  const columns = [
    { header: "Shop", key: "shop" },
    { header: "Owner", key: "owner" },
    { header: "Email", key: "email" },
    { header: "Products", key: "productCount" },
    {
      header: "Actions",
      render: (v) => (
        <div className={layout.actions}>
          <Button to={`/dashboard/vendors/${v.id}`} variant="outline">
            View
          </Button>
          <Button to={`/dashboard/vendors/${v.id}/edit`} variant="green">
            Edit
          </Button>
          <Button onClick={() => deleteVendor(v.id)} variant="danger">
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <div className={layout.rowBetween}>
        <h1>Vendors</h1>
        <Button to="/dashboard/vendors/new">Add vendor</Button>
      </div>
      <DataTable columns={columns} rows={rows} />
    </div>
  );
}
