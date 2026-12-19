# Rang Bazaar

> Many vendors, one colourful market.

A responsive multi-vendor E-Commerce Dashboard built with React. Buyers can browse products, save a wishlist, fill a cart, check out and review products. Vendors and the admin manage the marketplace from a dashboard. It is **frontend only**: there is no custom backend or API. Login uses Firebase Authentication and all other data is saved in the browser's LocalStorage.

**Live demo:** [https://rang-bazaar.vercel.app](https://rang-bazaar.vercel.app)

---

## Tech Stack

| Area           | Tool                                                  |
| -------------- | ----------------------------------------------------- |
| Framework      | React.js + Vite                                       |
| Language       | JavaScript (ES modules, JSX)                          |
| Styling        | CSS Modules, with shared CSS variables in `index.css` |
| Routing        | React Router                                          |
| Authentication | Firebase Authentication (email and password)          |
| Data storage   | LocalStorage                                          |

---

## Getting Started

The project folder is `rang-bazaar-react` and the work lives on the `rang-bazaar` branch.

```bash
git clone https://github.com/ahmedimran9062/rang-bazaar
cd rang-bazaar-react
git checkout rang-bazaar
npm install
npm run dev
```

Then open the address Vite prints (usually `http://localhost:5173`).

Other commands:

```bash
npm run build     # production build into /dist
npm run preview   # preview the production build locally
```

### Firebase setup

The Firebase settings are in `src/firebase.js`. To use your own project:

1. Create a project in the Firebase console and add a web app.
2. In **Authentication**, enable the **Email/Password** sign-in method.
3. Replace the `firebaseConfig` values in `src/firebase.js` with your own.

---

## Trying the App

There are no ready-made accounts. Create them from the signup pages:

| Role   | How to get one                                                                                     |
| ------ | -------------------------------------------------------------------------------------------------- |
| Buyer  | Go to `/signup`                                                                                    |
| Vendor | Go to `/vendor-signup`                                                                             |
| Admin  | Sign up at `/signup` using the email `admin@rangbazaar.com` (set in `src/context/AuthContext.jsx`) |

Role behaviour:

- **Buyer** can shop, use the cart, wishlist, checkout, orders and profile.
- **Vendor** can also open the dashboard, which shows a reduced menu (Overview, Products, Orders, Settings & Profile).
- **Admin** can open the full dashboard.

The app starts with sample data (24 products, 52 reviews, 11 orders, 7 vendors, 8 buyers) so every page has something to show. These sample vendors and buyers are records only, not login accounts.

---

## Features

### 1. Authentication

- Login, signup and logout using Firebase Authentication
- Protected routes: the cart, wishlist, checkout, orders, profile and dashboard need a logged-in user
- The dashboard is limited to admin and vendor accounts
- Guest-only routes (login, signup) send logged-in users away
- Role-aware top bar and a mobile menu

### 2. Vendor Management

- Separate vendor signup page
- Add, view, edit and delete vendors from the dashboard
- Vendor details page that lists the vendor's own products
- Vendors can edit their details under Settings & Profile

### 3. Buyer Management

- Buyer signup page (name and phone are saved with the account)
- View, edit and delete buyers from the dashboard, with a live order count for each buyer
- Buyers manage their own details, address and password under Profile
- Checkout pre-fills the buyer's saved details

### 4. Product Management

- Add, view, edit and delete products
- Shop page with search (by product or vendor name), category filters and pagination, all working together
- Product details page with description, stock, quantity picker, cart and wishlist buttons
- Categories come from the Categories module

### 5. Shipping Methods

- Add, edit and delete shipping methods with a charge and a delivery time
- Checkout uses this list, so dashboard changes show up in the shop straight away

### 6. Additional Modules

- **Dashboard overview:** stat cards (total sales, orders, buyers, vendors) and recent orders, calculated from real data
- **Categories:** add, rename and delete, with a live product count
- **Orders:** the admin sees all orders and can change their status (Pending, On the way, Delivered). Buyers see their own orders and an order details page
- **Cart and wishlist:** quantity control limited by stock, plus move-to-cart
- **Checkout:** address form with validation, shipping method, payment method and an order summary. Placing an order reduces product stock
- **Payments and transactions:** one transaction per order. Card payments count as Paid straight away. Cash on delivery and bank transfer become Paid once the order is Delivered
- **Reviews and ratings:** logged-in users can review a product. The product's average rating and review count update automatically, and the admin can delete reviews
- **Settings and profile:** edit details and change password

---

## Routes

| Path                                  | Access          | Page            |
| ------------------------------------- | --------------- | --------------- |
| `/`                                   | Everyone        | Shop            |
| `/products/:id`                       | Everyone        | Product details |
| `/login`, `/signup`, `/vendor-signup` | Logged-out only | Authentication  |
| `/cart`, `/wishlist`, `/checkout`     | Logged in       | Store           |
| `/orders`, `/orders/:id`, `/profile`  | Logged in       | Store           |
| `/dashboard` and its pages            | Admin or vendor | Dashboard       |

Dashboard pages: Overview, Vendors, Products, Categories, Buyers, Shipping, Orders, Payments, Reviews, Settings & Profile.

---

## Project Structure

```
src/
├── main.jsx                 app entry, wraps everything in the providers
├── App.jsx                  route map
├── firebase.js              Firebase setup
├── index.css                colour, spacing and font-size variables, small reset
├── context/
│   ├── AuthContext.jsx      Firebase login, role, logout, change password
│   ├── StoreContext.jsx     products, cart, wishlist, orders, reviews
│   └── VendorsContext.jsx   vendors, buyers, categories, shipping methods
├── components/              reusable pieces (Button, FormField, DataTable,
│                            Pagination, ProductCard, Sidebar, TopBar, ...)
├── layouts/
│   ├── StoreLayout          top bar and footer for the shop
│   ├── AuthLayout           login and signup split screen
│   └── DashboardLayout      sidebar and mobile bar for the dashboard
├── pages/
│   ├── auth/                Login, Signup, VendorSignup
│   ├── store/               Shop, ProductDetails, Cart, Wishlist,
│   │                        Checkout, MyOrders, OrderDetails, BuyerProfile
│   └── dashboard/           Overview, Vendors, Products, Categories, Buyers,
│                            Shipping, Orders, Payments, Reviews, Profile
├── data/dummyData.js        starting (seed) data
└── styles/layout.module.css shared layout classes
```

---

## How Data Is Stored

Every list (products, vendors, buyers, categories, shipping methods, orders, reviews, cart, wishlist) is saved in LocalStorage. The first time the app runs it copies the starting data from `src/data/dummyData.js`. After that it only reads and writes LocalStorage, so changes survive a refresh.

To reset everything to the starting data, run this in the browser console. It leaves the saved login roles alone:

```javascript
[
  "products_list",
  "vendors_list",
  "buyers_list",
  "categories_list",
  "shipping_list",
  "orders_list",
  "reviews_list",
  "cart_list",
  "wishlist_list",
].forEach((k) => localStorage.removeItem(k));
location.reload();
```

---

## Known Limitations

This is a learning project, so some parts are simplified on purpose:

- **LocalStorage is per browser.** Data is not shared between devices or users, and the cart and wishlist are shared by every account that uses the same browser.
- **Roles are not secure.** Roles are saved in LocalStorage and the admin is recognised by email, so a determined user could change their own role. Real role checks need a backend.
- **Vendor restrictions are partial.** Vendors see a smaller sidebar menu, but every dashboard page is still reachable by typing its address.
- **Payments are simulated.** There is no payment gateway. A payment is just the method chosen at checkout.
- **Product images are placeholders.** Products use coloured icons. The image upload box on the product form is design only.
- **Buyers have no Add button.** Buyers are created through the signup page.
- **Deleting a buyer or vendor only removes the saved record.** Their Firebase login still exists.
- **Products link to vendors and categories by name.** Renaming a shop or a category does not update existing products.
- **Dashboard tables other than the shop** may have search and filter boxes that are not wired up.
- **Reviews:** any logged-in user can review any product more than once.

---

## Author

Built as part of the Frontend Web Development course (Bano Qabil 5.0).
