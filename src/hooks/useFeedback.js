import { useContext } from "react";
import { FeedbackContext } from "../context/feedbackContext";

// const { toast, confirm } = useFeedback();
// toast.success("Vendor saved")  |  toast.error("...")  |  toast.info("...")
// if (await confirm({ title: "Delete vendor?", message: "...", confirmLabel: "Delete" })) { ... }
export default function useFeedback() {
  return useContext(FeedbackContext);
}
