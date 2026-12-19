import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import Stars from "../../components/Stars/Stars";
import { useStore } from "../../context/StoreContext";
import layout from "../../styles/layout.module.css";

export default function Reviews() {
  const { reviews, deleteReview } = useStore();

  const columns = [
    { header: "Product", key: "productName" },
    { header: "Buyer", key: "buyer" },
    { header: "Rating", render: (r) => <Stars value={r.rating} /> },
    { header: "Comment", key: "comment" },
    { header: "Date", key: "date" },
    {
      header: "Actions",
      render: (r) => (
        <Button variant="danger" onClick={() => deleteReview(r.id)}>
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <h1>Reviews and ratings</h1>
      {reviews.length === 0 ? (
        <p className={layout.muted}>No reviews yet.</p>
      ) : (
        <DataTable columns={columns} rows={reviews} />
      )}
    </div>
  );
}
