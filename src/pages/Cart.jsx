import "./cart.css";
import CartItem from "../components/cart-item";
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";

function Cart() {
  const { authFetch, loggedUser } = useAuth();
  const [items, setItems] = useState([]);
  useEffect(() => {
    console.log(loggedUser.cartId);
    authFetch(`https://localhost:7096/api/carts/${loggedUser.cartId}/items`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("fetch failed");
        }
        return res.json();
      })
      .then((data) => {
        console.log(data);
        setItems(data.items);
      });
  }, []);

  return (
    <main className="cart-page">
      <section className="cart-stats" aria-label="Cart summary">
        <div className="cart-summary-info">
          <div className="stat-box">
            <span className="stat-label">Items</span>
            <span className="stat-value">
              {items.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>

          <div className="stat-box">
            <span className="stat-label">Total Price</span>
            <span className="stat-value price">
              ${" "}
              {items.reduce((sum, item) => sum + item.price * item.quantity, 0)}
            </span>
          </div>
        </div>

        <button type="button" className="create-order-btn">
          Create Order
        </button>
      </section>

      <div className="cart-item-list">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}

export default Cart;
