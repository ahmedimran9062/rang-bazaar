import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import EmptyState from "../../components/EmptyState/EmptyState";

// The "404" page. It is used for unknown addresses, and by pages whose item does not exist.
// <NotFound /> for a wrong address, <NotFound what="product" backTo="/" backLabel="Back to shop" /> for a missing item.
export default function NotFound({ what, backTo, backLabel }) {
  const { pathname } = useLocation();
  const { role } = useAuth();
  const inDashboard = pathname.startsWith("/dashboard");
  const isStaff = role === "admin" || role === "vendor";

  const fallbackTo = inDashboard && isStaff ? "/dashboard" : "/";
  const fallbackLabel = inDashboard && isStaff ? "Back to overview" : "Back to the shop";

  return (
    <EmptyState
      icon="compass"
      title={what ? `We could not find that ${what}` : "Page not found"}
      text={
        what
          ? `This ${what} may have been removed, or the link is wrong.`
          : "The page you are looking for does not exist or has moved. Check the address, or head back."
      }
      action={{ label: backLabel || fallbackLabel, to: backTo || fallbackTo }}
    />
  );
}
