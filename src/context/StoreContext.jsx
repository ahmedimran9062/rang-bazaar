import { createContext, useState, useContext, useEffect } from "react";
import {
  products as initialProducts,
  orders as dummyOrders,
  reviews as dummyReviews,
} from "../data/dummyData";
const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products_list");
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart_list");
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders_list");
    return saved ? JSON.parse(saved) : dummyOrders;
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist_list");
    return saved ? JSON.parse(saved) : [];
  });
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem("reviews_list");
    return saved ? JSON.parse(saved) : dummyReviews;
  });

  useEffect(() => {
    localStorage.setItem("reviews_list", JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem("products_list", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("cart_list", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("orders_list", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("wishlist_list", JSON.stringify(wishlist));
  }, [wishlist]);

  function getProduct(id) {
    return products.find((p) => String(p.id) === String(id));
  }

  function addProduct(data) {
    const newProduct = {
      id: Date.now(),
      rating: 0,
      reviews: 0,
      tint: "amber",
      icon: "book",
      ...data,
    };
    setProducts((prev) => [newProduct, ...prev]);
  }

  function updateProduct(id, updates) {
    setProducts((prev) =>
      prev.map((p) => (String(p.id) === String(id) ? { ...p, ...updates } : p)),
    );
  }
  function toggleWishlist(id) {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id],
    );
  }

  function isInWishlist(id) {
    return wishlist.includes(id);
  }
  function toggleCart(productId) {
    setCart((prev) =>
      prev.some((item) => item.productId === productId)
        ? prev.filter((item) => item.productId !== productId)
        : [...prev, { productId, qty: 1 }],
    );
  }

  function isInCart(productId) {
    return cart.some((item) => item.productId === productId);
  }
  function updateOrderStatus(id, status) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }
  function recalcRating(productId, list) {
    const mine = list.filter((r) => String(r.productId) === String(productId));
    const avg = mine.length
      ? Math.round(
          (mine.reduce((sum, r) => sum + r.rating, 0) / mine.length) * 10,
        ) / 10
      : 0;
    setProducts((prev) =>
      prev.map((p) =>
        String(p.id) === String(productId)
          ? { ...p, rating: avg, reviews: mine.length }
          : p,
      ),
    );
  }

  function addReview(data) {
    const newReview = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      ...data,
    };
    const next = [newReview, ...reviews];
    setReviews(next);
    recalcRating(data.productId, next);
  }

  function deleteReview(id) {
    const target = reviews.find((r) => r.id === id);
    const next = reviews.filter((r) => r.id !== id);
    setReviews(next);
    if (target) recalcRating(target.productId, next);
  }

  return (
    <StoreContext.Provider
      value={{
        products,
        setProducts,
        cart,
        setCart,
        setOrders,
        orders,
        wishlist,
        setWishlist,
        toggleWishlist,
        isInWishlist,
        toggleCart,
        isInCart,
        getProduct,
        addProduct,
        updateProduct,
        updateOrderStatus,
        reviews,
        addReview,
        deleteReview,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
export function useStore() {
  return useContext(StoreContext);
}
