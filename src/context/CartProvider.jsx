import { useState } from "react";
import useAuth from "../hooks/useAuth";
import CartContext from "./CartContext";

const API_BASE = "https://localhost:7096/api/carts";

export function CartProvider({ children }) {
  const { authFetch, loggedUser } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchCart() {
    setLoading(true);
    authFetch(`${API_BASE}/${loggedUser.cartId}/items`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load cart");
        return res.json();
      })
      .then((data) => {
        setItems(Array.isArray(data) ? data : (data.items ?? []));
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(true);
      });
  }

  async function updateQuantity(itemId, action) {
    const endpoint = action === "plus" ? "plus" : "minus";
    const delta = action === "plus" ? 1 : -1;

    const res = await authFetch(`${API_BASE}/items/${itemId}/${endpoint}`, {
      method: "PATCH",
    });
    if (!res.ok) throw new Error("fetch failed");

    setItems((prev) =>
      prev
        .map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function addItem(productId) {
    authFetch(
      `https://localhost:7096/api/carts/${loggedUser?.cartId}/items/${productId}`,
      {
        method: "POST",
      },
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log(data);
        fetchCart();
      })
      .catch((err) => {
        console.log(err.message);
      });
  }

  function increaseQuantity(itemId) {
    return updateQuantity(itemId, "plus");
  }

  function decreaseQuantity(itemId) {
    return updateQuantity(itemId, "minus");
  }

  function removeItem(itemId) {
    authFetch(`${API_BASE}/items/${itemId}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) throw new Error("fetch failed");
      })
      .then(() => {
        setItems((prev) => prev.filter((item) => item.id !== itemId));
      })
      .catch((err) => {
        console.log(err);
      });
  }

  function applyPromocode(itemId, promocode) {
    authFetch(
      `https://localhost:7096/api/carts/items/${itemId}/apply-promocode?code=${encodeURIComponent(promocode)}`,
      {
        method: "PATCH",
      },
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
      })
      .then(() => {
        fetchCart();
      })
      .catch((err) => {
        console.log(err.message);
      });
  }

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.discountedPrice * item.quantity,
    0,
  );

  const value = {
    items,
    setItems,
    loading,
    fetchCart,
    addItem,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    applyPromocode,
    totalCount,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
