import { lazy } from "react";
import { Route, Routes } from "react-router-dom";

import StoreLayout from "./layouts/StoreLayout/StoreLayout";
import DashboardLayout from "./layouts/DashboardLayout/DashboardLayout";
import AuthLayout from "./layouts/AuthLayout/AuthLayout";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import GuestRoute from "./components/GuestRoute/GuestRoute";

// Every page loads on its own the first time it is opened (smaller first download).
// PageTransition shows a spinner while a page is loading.
const Login = lazy(() => import("./pages/auth/Login"));
const Signup = lazy(() => import("./pages/auth/Signup"));
const VendorSignup = lazy(() => import("./pages/auth/VendorSignup"));

const Shop = lazy(() => import("./pages/store/Shop"));
const ProductDetails = lazy(() => import("./pages/store/ProductDetails"));
const Cart = lazy(() => import("./pages/store/Cart"));
const Wishlist = lazy(() => import("./pages/store/Wishlist"));
const Checkout = lazy(() => import("./pages/store/Checkout"));
const MyOrders = lazy(() => import("./pages/store/MyOrders"));
const StoreOrderDetails = lazy(() => import("./pages/store/OrderDetails"));
const BuyerProfile = lazy(() => import("./pages/store/BuyerProfile"));

const Overview = lazy(() => import("./pages/dashboard/Overview"));
const Vendors = lazy(() => import("./pages/dashboard/Vendors"));
const VendorForm = lazy(() => import("./pages/dashboard/VendorForm"));
const VendorDetails = lazy(() => import("./pages/dashboard/VendorDetails"));
const Buyers = lazy(() => import("./pages/dashboard/Buyers"));
const BuyerForm = lazy(() => import("./pages/dashboard/BuyerForm"));
const Products = lazy(() => import("./pages/dashboard/Products"));
const ProductForm = lazy(() => import("./pages/dashboard/ProductForm"));
const Categories = lazy(() => import("./pages/dashboard/Categories"));
const Shipping = lazy(() => import("./pages/dashboard/Shipping"));
const Orders = lazy(() => import("./pages/dashboard/Orders"));
const DashboardOrderDetails = lazy(() => import("./pages/dashboard/OrderDetails"));
const Payments = lazy(() => import("./pages/dashboard/Payments"));
const Reviews = lazy(() => import("./pages/dashboard/Reviews"));
const Profile = lazy(() => import("./pages/dashboard/Profile"));
const NotFound = lazy(() => import("./pages/system/NotFound"));

export default function App() {
  return (
    <Routes>
      <Route element={<StoreLayout />}>
        <Route path="/" element={<Shop />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Route>

      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/vendor-signup" element={<VendorSignup />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<StoreLayout />}>
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/orders/:id" element={<StoreOrderDetails />} />
          <Route path="/profile" element={<BuyerProfile />} />
        </Route>
      </Route>

      {/* Dashboard: admins and vendors. Vendors only get the pages in their smaller menu. */}
      <Route element={<ProtectedRoute roles={["admin", "vendor"]} />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="products" element={<Products />} />
          <Route path="products/new" element={<ProductForm />} />
          <Route path="products/:id/edit" element={<ProductForm editing />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:id" element={<DashboardOrderDetails />} />
          <Route path="profile" element={<Profile />} />

          <Route element={<ProtectedRoute roles={["admin"]} />}>
            <Route path="vendors" element={<Vendors />} />
            <Route path="vendors/new" element={<VendorForm />} />
            <Route path="vendors/:id" element={<VendorDetails />} />
            <Route path="vendors/:id/edit" element={<VendorForm editing />} />
            <Route path="buyers" element={<Buyers />} />
            <Route path="buyers/new" element={<BuyerForm />} />
            <Route path="buyers/:id/edit" element={<BuyerForm editing />} />
            <Route path="categories" element={<Categories />} />
            <Route path="shipping" element={<Shipping />} />
            <Route path="payments" element={<Payments />} />
            <Route path="reviews" element={<Reviews />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>

      {/* anything else: a 404 page inside the normal store layout */}
      <Route element={<StoreLayout />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
