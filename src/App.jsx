import { Route, Routes } from "react-router-dom";

import StoreLayout from "./layouts/StoreLayout/StoreLayout";
import DashboardLayout from "./layouts/DashboardLayout/DashboardLayout";
import AuthLayout from "./layouts/AuthLayout/AuthLayout";

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import VendorSignup from "./pages/auth/VendorSignup";

import Shop from "./pages/store/Shop";
import ProductDetails from "./pages/store/ProductDetails";
import Cart from "./pages/store/Cart";
import Wishlist from "./pages/store/Wishlist";
import Checkout from "./pages/store/Checkout";
import MyOrders from "./pages/store/MyOrders";
import StoreOrderDetails from "./pages/store/OrderDetails";
import Buyers from "./pages/dashboard/Buyers";
import BuyerProfile from "./pages/store/BuyerProfile";

import Overview from "./pages/dashboard/Overview";
import Vendors from "./pages/dashboard/Vendors";
import VendorForm from "./pages/dashboard/VendorForm";
import VendorDetails from "./pages/dashboard/VendorDetails";
import BuyerForm from "./pages/dashboard/BuyerForm";
import Products from "./pages/dashboard/Products";
import ProductForm from "./pages/dashboard/ProductForm";
import Categories from "./pages/dashboard/Categories";
import Shipping from "./pages/dashboard/Shipping";
import Orders from "./pages/dashboard/Orders";
import DashboardOrderDetails from "./pages/dashboard/OrderDetails";
import Payments from "./pages/dashboard/Payments";
import Reviews from "./pages/dashboard/Reviews";
import Profile from "./pages/dashboard/Profile";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import GuestRoute from "./components/GuestRoute/GuestRoute";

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
      <Route element={<ProtectedRoute roles={["admin", "vendor"]} />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="vendors" element={<Vendors />} />
          <Route path="vendors/new" element={<VendorForm />} />
          <Route path="vendors/:id" element={<VendorDetails />} />
          <Route path="vendors/:id/edit" element={<VendorForm editing />} />
          <Route path="buyers" element={<Buyers />} />
          <Route path="buyers/new" element={<BuyerForm />} />
          <Route path="buyers/:id/edit" element={<BuyerForm editing />} />
          <Route path="products" element={<Products />} />
          <Route path="products/new" element={<ProductForm />} />
          <Route path="products/:id/edit" element={<ProductForm editing />} />
          <Route path="categories" element={<Categories />} />
          <Route path="shipping" element={<Shipping />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:id" element={<DashboardOrderDetails />} />
          <Route path="payments" element={<Payments />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
}
