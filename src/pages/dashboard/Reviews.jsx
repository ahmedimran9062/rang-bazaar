import Button from "../../components/Button/Button";
import DataTable from "../../components/DataTable/DataTable";
import Stars from "../../components/Stars/Stars";
import { useStore } from "../../context/StoreContext";
import useFeedback from "../../hooks/useFeedback";
import layout from "../../styles/layout.module.css";

export default function Reviews() {
  const { reviews, deleteReview } = useStore();
  const { confirm, toast } = useFeedback();

  async function handleDelete(r) {
    const ok = await confirm({
      title: "Delete this review?",
      message: `The review of ${r.productName} by ${r.buyer} will be removed, and the product rating will update.`,
      confirmLabel: "Delete review",
    });
    if (!ok) return;
    deleteReview(r.id);
    toast.success("Review deleted");
  }

  const columns = [
    { header: "Product", key: "productName" },
    { header: "Buyer", key: "buyer" },
    { header: "Rating", render: (r) => <Stars value={r.rating} /> },
    { header: "Comment", key: "comment" },
    { header: "Date", key: "date" },
    {
      header: "Actions",
      render: (r) => (
        <Button size="sm" variant="danger" onClick={() => handleDelete(r)}>
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className={layout.stackLg}>
      <h1>Reviews and ratings</h1>
      <DataTable
        columns={columns}
        rows={reviews}
        pageSize={8}
        caption="Reviews"
        empty={{
          icon: "inbox",
          title: "No reviews yet",
          text: "Reviews show up here when buyers rate a product.",
        }}
      />
    </div>
  );
}
