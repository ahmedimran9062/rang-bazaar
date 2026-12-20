import { useAuth } from "../context/AuthContext";
import { useVendors } from "../context/VendorsContext";

// For a vendor account: the name of their shop (so we can show only their own products and orders).
// For an admin: null, which means "show everything".
export default function useVendorShop() {
  const { role, user } = useAuth();
  const { vendors } = useVendors();
  if (role !== "vendor") return null;
  const mine = vendors.find(
    (v) => v.email?.toLowerCase() === user?.email?.toLowerCase(),
  );
  return mine?.shop ?? "";
}
