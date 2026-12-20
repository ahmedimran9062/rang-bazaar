import { createContext, useContext, useEffect, useState } from "react";
import {
  vendors as dummyVendors,
  shippingMethods as dummyMethods,
  categories as dummyCategories,
  buyers as dummyBuyers,
} from "../data/dummyData";

const VendorsContext = createContext(null);
const VENDORS_KEY = "vendors_list";
const SHIPPING_KEY = "shipping_list";

export function VendorsProvider({ children }) {
  const [vendors, setVendors] = useState(() => {
    const raw = localStorage.getItem(VENDORS_KEY);
    return raw ? JSON.parse(raw) : dummyVendors;
  });

  useEffect(() => {
    localStorage.setItem(VENDORS_KEY, JSON.stringify(vendors));
  }, [vendors]);

  function addVendor(data) {
    const newVendor = {
      id: Date.now(),
      products: 0,
      joined: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      ...data,
    };
    setVendors((prev) => [newVendor, ...prev]);
    return newVendor;
  }

  function updateVendor(id, updates) {
    setVendors((prev) =>
      prev.map((v) => (String(v.id) === String(id) ? { ...v, ...updates } : v)),
    );
  }

  function deleteVendor(id) {
    setVendors((prev) => prev.filter((v) => String(v.id) !== String(id)));
  }

  function getVendor(id) {
    return vendors.find((v) => String(v.id) === String(id));
  }

  const [methods, setMethods] = useState(() => {
    const raw = localStorage.getItem(SHIPPING_KEY);
    return raw ? JSON.parse(raw) : dummyMethods;
  });

  useEffect(() => {
    localStorage.setItem(SHIPPING_KEY, JSON.stringify(methods));
  }, [methods]);

  function addMethod(data) {
    setMethods((prev) => [...prev, { id: Date.now(), ...data }]);
  }

  function updateMethod(id, updates) {
    setMethods((prev) =>
      prev.map((m) => (String(m.id) === String(id) ? { ...m, ...updates } : m)),
    );
  }

  function deleteMethod(id) {
    setMethods((prev) => prev.filter((m) => String(m.id) !== String(id)));
  }
  const [categories, setCategories] = useState(() => {
    const raw = localStorage.getItem("categories_list");
    return raw ? JSON.parse(raw) : dummyCategories;
  });

  useEffect(() => {
    localStorage.setItem("categories_list", JSON.stringify(categories));
  }, [categories]);

  function addCategory(data) {
    setCategories((prev) => [...prev, { id: Date.now(), ...data }]);
  }

  function updateCategory(id, updates) {
    setCategories((prev) =>
      prev.map((c) => (String(c.id) === String(id) ? { ...c, ...updates } : c)),
    );
  }

  function deleteCategory(id) {
    setCategories((prev) => prev.filter((c) => String(c.id) !== String(id)));
  }

  const [buyers, setBuyers] = useState(() => {
    const raw = localStorage.getItem("buyers_list");
    return raw ? JSON.parse(raw) : dummyBuyers;
  });

  useEffect(() => {
    localStorage.setItem("buyers_list", JSON.stringify(buyers));
  }, [buyers]);

  function addBuyer(data) {
    setBuyers((prev) => {
      if (prev.some((b) => b.email === data.email)) return prev;
      const newBuyer = {
        id: Date.now(),
        joined: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        ...data,
      };
      return [newBuyer, ...prev];
    });
  }

  function updateBuyer(id, updates) {
    setBuyers((prev) =>
      prev.map((b) => (String(b.id) === String(id) ? { ...b, ...updates } : b)),
    );
  }

  function deleteBuyer(id) {
    setBuyers((prev) => prev.filter((b) => String(b.id) !== String(id)));
  }

  function getBuyer(id) {
    return buyers.find((b) => String(b.id) === String(id));
  }
  return (
    <VendorsContext.Provider
      value={{
        vendors,
        addVendor,
        updateVendor,
        deleteVendor,
        getVendor,
        methods,
        addMethod,
        updateMethod,
        deleteMethod,
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        buyers,
        addBuyer,
        updateBuyer,
        deleteBuyer,
        getBuyer,
      }}
    >
      {children}
    </VendorsContext.Provider>
  );
}

export function useVendors() {
  return useContext(VendorsContext);
}
