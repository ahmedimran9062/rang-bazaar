# Rang Bazaar (static UI)

React + Vite, JavaScript, CSS Modules. Dummy data only, no functionality yet.

    npm install
    npm run dev

## Folder structure

    src/
      main.jsx, App.jsx        entry + all routes
      index.css                global CSS variables + reset
      styles/layout.module.css shared page helpers
      data/dummyData.js        fake data (replaced by LocalStorage later)
      components/              reusable pieces, one folder each (.jsx + .module.css)
        Button, Badge, FormField, Stars, DataTable, Pagination, StatCard, Scallop,
        ProductImage, ProductCard, TopBar, Footer, Sidebar,
        OrderDetailsContent, ProfileForm
      layouts/
        StoreLayout        top bar + footer (no sidebar)
        DashboardLayout    sidebar + page
        AuthLayout         login/signup split screen
      pages/
        auth/       Login, Signup, VendorSignup
        store/      Shop, ProductDetails, Cart, Wishlist, Checkout, MyOrders, OrderDetails, BuyerProfile
        dashboard/  Overview, Vendors, VendorForm, VendorDetails, Buyers, BuyerForm,
                    Products, ProductForm, Categories, Shipping, Orders, OrderDetails,
                    Payments, Reviews, Profile
